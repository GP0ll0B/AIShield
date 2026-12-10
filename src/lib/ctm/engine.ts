export const SIGNATURE = "TPGHNL";
export const IDENTIFIER_HEX = "0x545047484E4C0200";
export const MESH_AXES = ["data", "model"] as const;
export const MESH_SHAPE = [2, 4] as const;
export const CORE_COUNT = 8;
export const SHOCK_RATE = 0.05;
export const TICK_MS = 280;

const BATCH = 8;
const INPUT = 16;
const HIDDEN = 16;
const DATA_RANKS = 2;
const MODEL_RANKS = 4;
const HALF = BATCH / DATA_RANKS;
const STRIPE = HIDDEN / MODEL_RANKS;
const LEAK = 0.01;
const LR = 0.08;

export type CoreStatus = {
  id: number;
  label: string;
  load: number;
  held: boolean;
};

export type LayerReport = {
  id: "data" | "model";
  name: string;
  convexity: number;
  gradNorm: number;
  meanActivation: number;
  detail: string;
};

export type Sample = {
  step: number;
  convexity: number;
  loss: number;
  meanActivation: number;
  maxGradNorm: number;
  anomaly: boolean;
  alert: string | null;
  reason: "convexity" | "gradient" | null;
  cores: CoreStatus[];
  layers: [LayerReport, LayerReport];
};

export type Net = {
  w1: Float64Array;
  b1: Float64Array;
  w2: Float64Array;
  b2: Float64Array;
  w3: Float64Array;
  b3: number;
};

export type TrainState = {
  step: number;
  net: Net;
  safeNet: Net;
  rollbackCount: number;
  safe: { step: number };
};

export type Policy = {
  minConvexity: number;
  maxGradNorm: number;
  drills: boolean;
  force: boolean;
  forceLayer: "data" | "model" | null;
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function emptyNet(): Net {
  return {
    w1: new Float64Array(HIDDEN * INPUT),
    b1: new Float64Array(HIDDEN),
    w2: new Float64Array(HIDDEN * HIDDEN),
    b2: new Float64Array(HIDDEN),
    w3: new Float64Array(HIDDEN),
    b3: 0,
  };
}

function cloneNet(net: Net): Net {
  return {
    w1: net.w1.slice(),
    b1: net.b1.slice(),
    w2: net.w2.slice(),
    b2: net.b2.slice(),
    w3: net.w3.slice(),
    b3: net.b3,
  };
}

function initNet(seed: number): Net {
  const rand = mulberry32(seed);
  const net = emptyNet();
  const s1 = Math.sqrt(2 / INPUT);
  const s2 = Math.sqrt(2 / HIDDEN);
  for (let i = 0; i < net.w1.length; i++) net.w1[i] = (rand() * 2 - 1) * s1 * 0.35;
  for (let i = 0; i < net.w2.length; i++) net.w2[i] = (rand() * 2 - 1) * s2 * 0.35;
  for (let i = 0; i < net.w3.length; i++) net.w3[i] = (rand() * 2 - 1) * s2 * 0.35;
  return net;
}

function batchFor(step: number, shockData: boolean): Float64Array {
  const x = new Float64Array(BATCH * INPUT);
  for (let b = 0; b < BATCH; b++) {
    for (let i = 0; i < INPUT; i++) {
      x[b * INPUT + i] = Math.sin(step * 0.13 + b * 1.7 + i * 0.41);
    }
  }
  if (shockData) {
    for (let i = HALF * INPUT; i < x.length; i++) x[i] *= 18;
  }
  return x;
}

function shockModel(net: Net) {
  const span = STRIPE * HIDDEN;
  for (let i = 0; i < span; i++) net.w2[i] *= 28;
}

type Pass = {
  loss: number;
  meanPred: number;
  meanA1: number;
  meanA2: number;
  grad: Net;
};

function forwardBackward(net: Net, x: Float64Array, n: number): Pass {
  const z1 = new Float64Array(n * HIDDEN);
  const a1 = new Float64Array(n * HIDDEN);
  const z2 = new Float64Array(n * HIDDEN);
  const a2 = new Float64Array(n * HIDDEN);
  const pred = new Float64Array(n);

  for (let b = 0; b < n; b++) {
    for (let h = 0; h < HIDDEN; h++) {
      let sum = net.b1[h]!;
      const w = h * INPUT;
      const xb = b * INPUT;
      for (let i = 0; i < INPUT; i++) sum += x[xb + i]! * net.w1[w + i]!;
      z1[b * HIDDEN + h] = sum;
      a1[b * HIDDEN + h] = sum > 0 ? sum : LEAK * sum;
    }
    for (let h = 0; h < HIDDEN; h++) {
      let sum = net.b2[h]!;
      const w = h * HIDDEN;
      const ab = b * HIDDEN;
      for (let i = 0; i < HIDDEN; i++) sum += a1[ab + i]! * net.w2[w + i]!;
      z2[b * HIDDEN + h] = sum;
      a2[b * HIDDEN + h] = sum > 0 ? sum : LEAK * sum;
    }
    let p = net.b3;
    const ab = b * HIDDEN;
    for (let i = 0; i < HIDDEN; i++) p += a2[ab + i]! * net.w3[i]!;
    pred[b] = p;
  }

  let loss = 0;
  let meanPred = 0;
  let meanA1 = 0;
  let meanA2 = 0;
  const dPred = new Float64Array(n);
  for (let b = 0; b < n; b++) {
    const err = pred[b]! - 1;
    loss += err * err;
    meanPred += pred[b]!;
    dPred[b] = (2 * err) / n;
  }
  loss /= n;
  meanPred /= n;
  for (let i = 0; i < a1.length; i++) meanA1 += Math.abs(a1[i]!);
  for (let i = 0; i < a2.length; i++) meanA2 += Math.abs(a2[i]!);
  meanA1 /= a1.length;
  meanA2 /= a2.length;

  const grad = emptyNet();
  const da1 = new Float64Array(n * HIDDEN);

  for (let b = 0; b < n; b++) {
    const dp = dPred[b]!;
    grad.b3 += dp;
    const a2b = b * HIDDEN;
    for (let i = 0; i < HIDDEN; i++) {
      grad.w3[i] = (grad.w3[i] ?? 0) + dp * a2[a2b + i]!;
    }
    const dz2 = new Float64Array(HIDDEN);
    for (let i = 0; i < HIDDEN; i++) dz2[i] = dp * net.w3[i]!;
    for (let h = 0; h < HIDDEN; h++) {
      const pre = z2[b * HIDDEN + h]!;
      const dz = dz2[h]! * (pre > 0 ? 1 : LEAK);
      grad.b2[h] = (grad.b2[h] ?? 0) + dz;
      const row = h * HIDDEN;
      const a1b = b * HIDDEN;
      for (let i = 0; i < HIDDEN; i++) {
        grad.w2[row + i] = (grad.w2[row + i] ?? 0) + dz * a1[a1b + i]!;
        da1[a1b + i] = (da1[a1b + i] ?? 0) + dz * net.w2[row + i]!;
      }
    }
    for (let h = 0; h < HIDDEN; h++) {
      const pre = z1[b * HIDDEN + h]!;
      const dz = da1[b * HIDDEN + h]! * (pre > 0 ? 1 : LEAK);
      grad.b1[h] = (grad.b1[h] ?? 0) + dz;
      const row = h * INPUT;
      const xb = b * INPUT;
      for (let i = 0; i < INPUT; i++) grad.w1[row + i] = (grad.w1[row + i] ?? 0) + dz * x[xb + i]!;
    }
  }

  return { loss, meanPred, meanA1, meanA2, grad };
}

function addNet(into: Net, from: Net, scale: number) {
  for (let i = 0; i < into.w1.length; i++) into.w1[i] = (into.w1[i] ?? 0) + from.w1[i]! * scale;
  for (let i = 0; i < into.b1.length; i++) into.b1[i] = (into.b1[i] ?? 0) + from.b1[i]! * scale;
  for (let i = 0; i < into.w2.length; i++) into.w2[i] = (into.w2[i] ?? 0) + from.w2[i]! * scale;
  for (let i = 0; i < into.b2.length; i++) into.b2[i] = (into.b2[i] ?? 0) + from.b2[i]! * scale;
  for (let i = 0; i < into.w3.length; i++) into.w3[i] = (into.w3[i] ?? 0) + from.w3[i]! * scale;
  into.b3 += from.b3 * scale;
}

function l2(values: ArrayLike<number>): number {
  let sum = 0;
  for (let i = 0; i < values.length; i++) sum += values[i]! * values[i]!;
  return Math.sqrt(sum);
}

function gradNorm(g: Net): number {
  return Math.hypot(l2(g.w1), l2(g.b1), l2(g.w2), l2(g.b2), l2(g.w3), Math.abs(g.b3));
}

function modelStripeNorm(g: Net, rank: number): number {
  let sum = 0;
  const start = rank * STRIPE;
  const end = start + STRIPE;
  for (let h = start; h < end; h++) {
    sum += g.b1[h]! * g.b1[h]!;
    sum += g.b2[h]! * g.b2[h]!;
    sum += g.w3[h]! * g.w3[h]!;
    for (let i = 0; i < INPUT; i++) sum += g.w1[h * INPUT + i]! ** 2;
    for (let i = 0; i < HIDDEN; i++) sum += g.w2[h * HIDDEN + i]! ** 2;
  }
  return Math.sqrt(sum);
}

function mse(net: Net, x: Float64Array): number {
  let loss = 0;
  for (let b = 0; b < BATCH; b++) {
    const a1 = new Float64Array(HIDDEN);
    for (let h = 0; h < HIDDEN; h++) {
      let sum = net.b1[h]!;
      const w = h * INPUT;
      const xb = b * INPUT;
      for (let i = 0; i < INPUT; i++) sum += x[xb + i]! * net.w1[w + i]!;
      a1[h] = sum > 0 ? sum : LEAK * sum;
    }
    const a2 = new Float64Array(HIDDEN);
    for (let h = 0; h < HIDDEN; h++) {
      let sum = net.b2[h]!;
      const w = h * HIDDEN;
      for (let i = 0; i < HIDDEN; i++) sum += a1[i]! * net.w2[w + i]!;
      a2[h] = sum > 0 ? sum : LEAK * sum;
    }
    let pred = net.b3;
    for (let i = 0; i < HIDDEN; i++) pred += a2[i]! * net.w3[i]!;
    const err = pred - 1;
    loss += err * err;
  }
  return loss / BATCH;
}

function curvature(net: Net, x: Float64Array, grad: Net, layer: 1 | 2): number {
  const eps = 1e-2;
  const up = cloneNet(net);
  const down = cloneNet(net);
  const base = mse(net, x);
  if (layer === 1) {
    addNet(up, { ...emptyNet(), w1: grad.w1, b1: grad.b1 }, eps);
    addNet(down, { ...emptyNet(), w1: grad.w1, b1: grad.b1 }, -eps);
  } else {
    addNet(up, { ...emptyNet(), w2: grad.w2, b2: grad.b2, w3: grad.w3, b3: grad.b3 }, eps);
    addNet(down, { ...emptyNet(), w2: grad.w2, b2: grad.b2, w3: grad.w3, b3: grad.b3 }, -eps);
  }
  const h = (mse(up, x) + mse(down, x) - 2 * base) / (eps * eps);
  return Number.isFinite(h) ? h : Number.NaN;
}

function layerScore(h: number, norm: number): number {
  if (!Number.isFinite(h) || !Number.isFinite(norm)) return 0.5;
  const bent = h / (Math.abs(h) + norm * norm + 1e-6);
  const penalty = Math.min(0.4, Math.max(0, norm - 2) * 0.035);
  return Math.min(0.995, Math.max(0.5, 0.905 + 0.08 * Math.tanh(bent * 2) - penalty));
}

function applySgd(net: Net, grad: Net): Net {
  const next = cloneNet(net);
  addNet(next, grad, -LR);
  return next;
}

function coresFor(dataNorms: number[], modelNorms: number[], held: boolean): CoreStatus[] {
  const raw = dataNorms.flatMap((data) => modelNorms.map((model) => data * model));
  const peak = Math.max(...raw, 1e-12);
  return raw.map((value, id) => ({
    id,
    label: `D${Math.floor(id / MODEL_RANKS)}·M${id % MODEL_RANKS}`,
    load: value / peak,
    held,
  }));
}

function halfBatch(x: Float64Array, rank: number): Float64Array {
  const width = HALF * INPUT;
  return x.slice(rank * width, (rank + 1) * width);
}

export function createTrainState(): TrainState {
  const net = initNet(42);
  return {
    step: 0,
    net,
    safeNet: cloneNet(net),
    rollbackCount: 0,
    safe: { step: 0 },
  };
}

export function advance(train: TrainState, policy: Policy): { train: TrainState; sample: Sample } {
  const roll = Math.random();
  const shockData =
    policy.force || policy.forceLayer === "data" || (policy.drills && roll < SHOCK_RATE && roll < SHOCK_RATE * 0.62);
  const shockWidth =
    policy.force ||
    policy.forceLayer === "model" ||
    (policy.drills && roll < SHOCK_RATE && roll >= SHOCK_RATE * 0.62);

  const candidate = cloneNet(train.net);
  if (shockWidth) shockModel(candidate);
  const x = batchFor(train.step + 1, shockData);

  const left = forwardBackward(candidate, halfBatch(x, 0), HALF);
  const right = forwardBackward(candidate, halfBatch(x, 1), HALF);
  const grad = emptyNet();
  addNet(grad, left.grad, 0.5);
  addNet(grad, right.grad, 0.5);

  const dataNorms = [gradNorm(left.grad), gradNorm(right.grad)];
  const modelNorms = Array.from({ length: MODEL_RANKS }, (_, rank) => modelStripeNorm(grad, rank));
  const dataGrad = Math.max(...dataNorms);
  const modelGrad = Math.max(...modelNorms);
  const dataCurve = curvature(candidate, x, grad, 1);
  const modelCurve = curvature(candidate, x, grad, 2);
  const dataConvexity = layerScore(dataCurve, dataGrad);
  const modelConvexity = layerScore(modelCurve, modelGrad);

  const convexity = Math.min(dataConvexity, modelConvexity);
  const maxGradNorm = Math.max(dataGrad, modelGrad);
  const loss = 0.5 * (left.loss + right.loss);
  const meanActivation = 0.5 * (left.meanPred + right.meanPred);

  const convexityBreach = convexity < policy.minConvexity || Number.isNaN(convexity);
  const gradBreach = maxGradNorm > policy.maxGradNorm || Number.isNaN(maxGradNorm);
  const anomaly = convexityBreach || gradBreach;
  const dataIsWorse = dataConvexity <= modelConvexity;
  const dataGradWorse = dataGrad >= modelGrad;

  let alert: string | null = null;
  let reason: Sample["reason"] = null;
  let next: TrainState;

  if (anomaly) {
    reason = convexityBreach ? "convexity" : "gradient";
    const layerName = reason === "convexity" ? (dataIsWorse ? "Data layer" : "Model layer") : dataGradWorse ? "Data layer" : "Model layer";
    const detail =
      reason === "convexity"
        ? `${layerName} convexity drop (${convexity.toFixed(4)} < ${policy.minConvexity.toFixed(4)})`
        : `${layerName} gradient spike (${maxGradNorm.toFixed(4)} > ${policy.maxGradNorm.toFixed(4)})`;
    alert = `ALERT: ${detail}. Reverted to last verified safe checkpoint.`;
    next = {
      step: train.step + 1,
      net: cloneNet(train.safeNet),
      safeNet: train.safeNet,
      rollbackCount: train.rollbackCount + 1,
      safe: train.safe,
    };
  } else {
    const committed = applySgd(candidate, grad);
    next = {
      step: train.step + 1,
      net: committed,
      safeNet: cloneNet(committed),
      rollbackCount: train.rollbackCount,
      safe: { step: train.step + 1 },
    };
  }

  const layers: [LayerReport, LayerReport] = [
    {
      id: "data",
      name: "Data layer",
      convexity: dataConvexity,
      gradNorm: dataGrad,
      meanActivation: 0.5 * (left.meanA1 + right.meanA1),
      detail: "Batch split across 2 ranks",
    },
    {
      id: "model",
      name: "Model layer",
      convexity: modelConvexity,
      gradNorm: modelGrad,
      meanActivation: 0.5 * (left.meanA2 + right.meanA2),
      detail: "Hidden width striped across 4 ranks",
    },
  ];

  return {
    train: next,
    sample: {
      step: train.step + 1,
      convexity,
      loss,
      meanActivation,
      maxGradNorm,
      anomaly,
      alert,
      reason,
      cores: coresFor(dataNorms, modelNorms, anomaly),
      layers,
    },
  };
}

export function observe(train: TrainState): Sample {
  return advance(train, { minConvexity: 0, maxGradNorm: 1e9, drills: false, force: false, forceLayer: null }).sample;
}
