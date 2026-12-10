export const SIGNATURE = "TPGHNL";
export const IDENTIFIER_HEX = "0x545047484E4C0200";
export const MESH_AXES = ["data", "model"] as const;
export const MESH_SHAPE = [2, 4] as const;
export const CORE_COUNT = 8;
export const SHOCK_RATE = 0.05;
export const TICK_MS = 280;

export type CoreStatus = {
  id: number;
  label: string;
  load: number;
  held: boolean;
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
};

export type TrainState = {
  step: number;
  loss: number;
  activation: number;
  rollbackCount: number;
  safe: { loss: number; activation: number; step: number };
};

export type Policy = {
  minConvexity: number;
  maxGradNorm: number;
  drills: boolean;
  force: boolean;
};

function gauss(): number {
  const u = Math.max(Math.random(), 1e-9);
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(Math.PI * 2 * v);
}

function coresFor(step: number, activation: number, held: boolean): CoreStatus[] {
  return Array.from({ length: CORE_COUNT }, (_, id) => {
    const row = Math.floor(id / MESH_SHAPE[1]);
    const col = id % MESH_SHAPE[1];
    const wobble = Math.sin(step * 0.37 + id * 0.9) * 0.035;
    const load = Math.min(0.98, Math.max(0.08, 0.42 + activation * 0.35 + wobble));
    return { id, label: `D${row}·M${col}`, load, held };
  });
}

export function createTrainState(): TrainState {
  return {
    step: 0,
    loss: 0.418,
    activation: 0.22,
    rollbackCount: 0,
    safe: { loss: 0.418, activation: 0.22, step: 0 },
  };
}

export function advance(train: TrainState, policy: Policy): { train: TrainState; sample: Sample } {
  const noise = gauss();
  let loss = Math.max(0.02, train.loss * 0.988 + 0.006 + Math.abs(noise) * 0.004);
  let activation = Math.min(0.92, Math.max(0.04, 0.18 + (0.42 - loss) * 0.55 + noise * 0.015));
  let grad = Math.max(0.05, 0.38 + Math.abs(noise) * 0.62 + loss * 0.25);
  let convexity = Math.min(0.995, Math.max(0.86, 0.925 + (0.42 - loss) * 0.08 + noise * 0.012));

  if (policy.force) {
    convexity = 0.784 + Math.random() * 0.04;
    grad = 5.4 + Math.random() * 1.8;
    loss = Math.min(1.4, loss + 0.18);
  } else if (policy.drills && Math.random() < SHOCK_RATE) {
    if (Math.random() < 0.62) {
      convexity = 0.78 + Math.random() * 0.055;
    } else {
      grad = policy.maxGradNorm + 0.35 + Math.random() * 2.2;
      convexity = Math.min(convexity, policy.minConvexity + 0.01);
    }
  }

  const convexityBreach = convexity < policy.minConvexity || Number.isNaN(convexity);
  const gradBreach = grad > policy.maxGradNorm || Number.isNaN(grad);
  const anomaly = convexityBreach || gradBreach;

  let alert: string | null = null;
  let reason: Sample["reason"] = null;
  let next: TrainState;

  if (anomaly) {
    reason = convexityBreach ? "convexity" : "gradient";
    const detail =
      reason === "convexity"
        ? `Convexity drop (${convexity.toFixed(4)} < ${policy.minConvexity.toFixed(4)})`
        : `Gradient spike (${grad.toFixed(4)} > ${policy.maxGradNorm.toFixed(4)})`;
    alert = `ALERT: ${detail}. Reverted to last verified safe checkpoint.`;
    next = {
      step: train.step + 1,
      loss: train.safe.loss,
      activation: train.safe.activation,
      rollbackCount: train.rollbackCount + 1,
      safe: train.safe,
    };
  } else {
    next = {
      step: train.step + 1,
      loss,
      activation,
      rollbackCount: train.rollbackCount,
      safe: { loss, activation, step: train.step + 1 },
    };
  }

  return {
    train: next,
    sample: {
      step: train.step + 1,
      convexity,
      loss,
      meanActivation: activation,
      maxGradNorm: grad,
      anomaly,
      alert,
      reason,
      cores: coresFor(train.step + 1, anomaly ? train.safe.activation : activation, anomaly),
    },
  };
}
