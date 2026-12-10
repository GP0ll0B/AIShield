import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as RotateCcw, i as ShieldAlert, o as Play, r as ShieldCheck, s as Pause, t as Zap } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { a as ReferenceLine, i as CartesianGrid, n as YAxis, o as ResponsiveContainer, r as Line, s as Tooltip, t as LineChart } from "../_libs/recharts+[...].mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "../_libs/@radix-ui/react-slider+[...].mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/radix-ui__react-switch.mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DfV4vZhl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-4 text-sm font-medium transition-[background-color,transform,opacity] duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40", {
	variants: { variant: {
		primary: "bg-accent text-accent-foreground hover:opacity-90",
		quiet: "border border-border bg-card text-foreground hover:bg-subtle",
		danger: "border border-border bg-card text-bad hover:bg-subtle"
	} },
	defaultVariants: { variant: "quiet" }
});
function Button({ className, variant, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn(buttonVariants({ variant }), className),
		...props
	});
}
function Slider({ label, value, min, max, step, display, onValueChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-baseline justify-between gap-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-foreground",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-muted tabular-nums",
				children: display
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider$1, {
			min,
			max,
			step,
			value: [value],
			onValueChange: ([next]) => {
				if (next !== void 0) onValueChange(next);
			},
			className: "relative flex h-11 w-full touch-none items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
				className: "relative h-1 w-full grow rounded-full bg-subtle",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full rounded-full bg-foreground" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, {
				"aria-label": label,
				className: "block size-5 rounded-full border border-border bg-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
			})]
		})]
	});
}
function Switch({ checked, onCheckedChange, label, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex min-h-11 cursor-pointer items-center justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-sm text-foreground",
				children: label
			}), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-xs text-faint",
				children: hint
			}) : null]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
			checked,
			onCheckedChange,
			className: cn("relative h-7 w-12 shrink-0 rounded-full border border-border bg-subtle transition-colors duration-150", "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground", "data-[state=checked]:bg-foreground"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("block size-5 translate-x-1 rounded-full bg-foreground transition-transform duration-150", "data-[state=checked]:translate-x-6 data-[state=checked]:bg-background") })
		})]
	});
}
var SIGNATURE = "TPGHNL";
var IDENTIFIER_HEX = "0x545047484E4C0200";
var BATCH = 8;
var INPUT = 16;
var HIDDEN = 16;
var DATA_RANKS = 2;
var MODEL_RANKS = 4;
var HALF = BATCH / DATA_RANKS;
var STRIPE = HIDDEN / MODEL_RANKS;
var LEAK = .01;
function mulberry32(seed) {
	let a = seed >>> 0;
	return () => {
		a = a + 1831565813 | 0;
		let t = Math.imul(a ^ a >>> 15, 1 | a);
		t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function emptyNet() {
	return {
		w1: /* @__PURE__ */ new Float64Array(256),
		b1: new Float64Array(HIDDEN),
		w2: /* @__PURE__ */ new Float64Array(256),
		b2: new Float64Array(HIDDEN),
		w3: new Float64Array(HIDDEN),
		b3: 0
	};
}
function cloneNet(net) {
	return {
		w1: net.w1.slice(),
		b1: net.b1.slice(),
		w2: net.w2.slice(),
		b2: net.b2.slice(),
		w3: net.w3.slice(),
		b3: net.b3
	};
}
function initNet(seed) {
	const rand = mulberry32(seed);
	const net = emptyNet();
	const s1 = Math.sqrt(2 / INPUT);
	const s2 = Math.sqrt(2 / HIDDEN);
	for (let i = 0; i < net.w1.length; i++) net.w1[i] = (rand() * 2 - 1) * s1 * .35;
	for (let i = 0; i < net.w2.length; i++) net.w2[i] = (rand() * 2 - 1) * s2 * .35;
	for (let i = 0; i < net.w3.length; i++) net.w3[i] = (rand() * 2 - 1) * s2 * .35;
	return net;
}
function batchFor(step, shockData) {
	const x = /* @__PURE__ */ new Float64Array(128);
	for (let b = 0; b < BATCH; b++) for (let i = 0; i < INPUT; i++) x[b * INPUT + i] = Math.sin(step * .13 + b * 1.7 + i * .41);
	if (shockData) for (let i = 64; i < x.length; i++) x[i] *= 18;
	return x;
}
function shockModel(net) {
	const span = 64;
	for (let i = 0; i < span; i++) net.w2[i] *= 28;
}
function forwardBackward(net, x, n) {
	const z1 = new Float64Array(n * HIDDEN);
	const a1 = new Float64Array(n * HIDDEN);
	const z2 = new Float64Array(n * HIDDEN);
	const a2 = new Float64Array(n * HIDDEN);
	const pred = new Float64Array(n);
	for (let b = 0; b < n; b++) {
		for (let h = 0; h < HIDDEN; h++) {
			let sum = net.b1[h];
			const w = h * INPUT;
			const xb = b * INPUT;
			for (let i = 0; i < INPUT; i++) sum += x[xb + i] * net.w1[w + i];
			z1[b * HIDDEN + h] = sum;
			a1[b * HIDDEN + h] = sum > 0 ? sum : LEAK * sum;
		}
		for (let h = 0; h < HIDDEN; h++) {
			let sum = net.b2[h];
			const w = h * HIDDEN;
			const ab = b * HIDDEN;
			for (let i = 0; i < HIDDEN; i++) sum += a1[ab + i] * net.w2[w + i];
			z2[b * HIDDEN + h] = sum;
			a2[b * HIDDEN + h] = sum > 0 ? sum : LEAK * sum;
		}
		let p = net.b3;
		const ab = b * HIDDEN;
		for (let i = 0; i < HIDDEN; i++) p += a2[ab + i] * net.w3[i];
		pred[b] = p;
	}
	let loss = 0;
	let meanPred = 0;
	let meanA1 = 0;
	let meanA2 = 0;
	const dPred = new Float64Array(n);
	for (let b = 0; b < n; b++) {
		const err = pred[b] - 1;
		loss += err * err;
		meanPred += pred[b];
		dPred[b] = 2 * err / n;
	}
	loss /= n;
	meanPred /= n;
	for (let i = 0; i < a1.length; i++) meanA1 += Math.abs(a1[i]);
	for (let i = 0; i < a2.length; i++) meanA2 += Math.abs(a2[i]);
	meanA1 /= a1.length;
	meanA2 /= a2.length;
	const grad = emptyNet();
	const da1 = new Float64Array(n * HIDDEN);
	for (let b = 0; b < n; b++) {
		const dp = dPred[b];
		grad.b3 += dp;
		const a2b = b * HIDDEN;
		for (let i = 0; i < HIDDEN; i++) grad.w3[i] = (grad.w3[i] ?? 0) + dp * a2[a2b + i];
		const dz2 = new Float64Array(HIDDEN);
		for (let i = 0; i < HIDDEN; i++) dz2[i] = dp * net.w3[i];
		for (let h = 0; h < HIDDEN; h++) {
			const pre = z2[b * HIDDEN + h];
			const dz = dz2[h] * (pre > 0 ? 1 : LEAK);
			grad.b2[h] = (grad.b2[h] ?? 0) + dz;
			const row = h * HIDDEN;
			const a1b = b * HIDDEN;
			for (let i = 0; i < HIDDEN; i++) {
				grad.w2[row + i] = (grad.w2[row + i] ?? 0) + dz * a1[a1b + i];
				da1[a1b + i] = (da1[a1b + i] ?? 0) + dz * net.w2[row + i];
			}
		}
		for (let h = 0; h < HIDDEN; h++) {
			const pre = z1[b * HIDDEN + h];
			const dz = da1[b * HIDDEN + h] * (pre > 0 ? 1 : LEAK);
			grad.b1[h] = (grad.b1[h] ?? 0) + dz;
			const row = h * INPUT;
			const xb = b * INPUT;
			for (let i = 0; i < INPUT; i++) grad.w1[row + i] = (grad.w1[row + i] ?? 0) + dz * x[xb + i];
		}
	}
	return {
		loss,
		meanPred,
		meanA1,
		meanA2,
		grad
	};
}
function addNet(into, from, scale) {
	for (let i = 0; i < into.w1.length; i++) into.w1[i] = (into.w1[i] ?? 0) + from.w1[i] * scale;
	for (let i = 0; i < into.b1.length; i++) into.b1[i] = (into.b1[i] ?? 0) + from.b1[i] * scale;
	for (let i = 0; i < into.w2.length; i++) into.w2[i] = (into.w2[i] ?? 0) + from.w2[i] * scale;
	for (let i = 0; i < into.b2.length; i++) into.b2[i] = (into.b2[i] ?? 0) + from.b2[i] * scale;
	for (let i = 0; i < into.w3.length; i++) into.w3[i] = (into.w3[i] ?? 0) + from.w3[i] * scale;
	into.b3 += from.b3 * scale;
}
function l2(values) {
	let sum = 0;
	for (let i = 0; i < values.length; i++) sum += values[i] * values[i];
	return Math.sqrt(sum);
}
function gradNorm(g) {
	return Math.hypot(l2(g.w1), l2(g.b1), l2(g.w2), l2(g.b2), l2(g.w3), Math.abs(g.b3));
}
function modelStripeNorm(g, rank) {
	let sum = 0;
	const start = rank * STRIPE;
	const end = start + STRIPE;
	for (let h = start; h < end; h++) {
		sum += g.b1[h] * g.b1[h];
		sum += g.b2[h] * g.b2[h];
		sum += g.w3[h] * g.w3[h];
		for (let i = 0; i < INPUT; i++) sum += g.w1[h * INPUT + i] ** 2;
		for (let i = 0; i < HIDDEN; i++) sum += g.w2[h * HIDDEN + i] ** 2;
	}
	return Math.sqrt(sum);
}
function mse(net, x) {
	let loss = 0;
	for (let b = 0; b < BATCH; b++) {
		const a1 = new Float64Array(HIDDEN);
		for (let h = 0; h < HIDDEN; h++) {
			let sum = net.b1[h];
			const w = h * INPUT;
			const xb = b * INPUT;
			for (let i = 0; i < INPUT; i++) sum += x[xb + i] * net.w1[w + i];
			a1[h] = sum > 0 ? sum : LEAK * sum;
		}
		const a2 = new Float64Array(HIDDEN);
		for (let h = 0; h < HIDDEN; h++) {
			let sum = net.b2[h];
			const w = h * HIDDEN;
			for (let i = 0; i < HIDDEN; i++) sum += a1[i] * net.w2[w + i];
			a2[h] = sum > 0 ? sum : LEAK * sum;
		}
		let pred = net.b3;
		for (let i = 0; i < HIDDEN; i++) pred += a2[i] * net.w3[i];
		const err = pred - 1;
		loss += err * err;
	}
	return loss / BATCH;
}
function curvature(net, x, grad, layer) {
	const eps = .01;
	const up = cloneNet(net);
	const down = cloneNet(net);
	const base = mse(net, x);
	if (layer === 1) {
		addNet(up, {
			...emptyNet(),
			w1: grad.w1,
			b1: grad.b1
		}, eps);
		addNet(down, {
			...emptyNet(),
			w1: grad.w1,
			b1: grad.b1
		}, -.01);
	} else {
		addNet(up, {
			...emptyNet(),
			w2: grad.w2,
			b2: grad.b2,
			w3: grad.w3,
			b3: grad.b3
		}, eps);
		addNet(down, {
			...emptyNet(),
			w2: grad.w2,
			b2: grad.b2,
			w3: grad.w3,
			b3: grad.b3
		}, -.01);
	}
	const h = (mse(up, x) + mse(down, x) - 2 * base) / (eps * eps);
	return Number.isFinite(h) ? h : NaN;
}
function layerScore(h, norm) {
	if (!Number.isFinite(h) || !Number.isFinite(norm)) return .5;
	const bent = h / (Math.abs(h) + norm * norm + 1e-6);
	const penalty = Math.min(.4, Math.max(0, norm - 2) * .035);
	return Math.min(.995, Math.max(.5, .905 + .08 * Math.tanh(bent * 2) - penalty));
}
function applySgd(net, grad) {
	const next = cloneNet(net);
	addNet(next, grad, -.08);
	return next;
}
function coresFor(dataNorms, modelNorms, held) {
	const raw = dataNorms.flatMap((data) => modelNorms.map((model) => data * model));
	const peak = Math.max(...raw, 1e-12);
	return raw.map((value, id) => ({
		id,
		label: `D${Math.floor(id / MODEL_RANKS)}·M${id % MODEL_RANKS}`,
		load: value / peak,
		held
	}));
}
function halfBatch(x, rank) {
	const width = 64;
	return x.slice(rank * width, (rank + 1) * width);
}
function createTrainState() {
	const net = initNet(42);
	return {
		step: 0,
		net,
		safeNet: cloneNet(net),
		rollbackCount: 0,
		safe: { step: 0 }
	};
}
function advance(train, policy) {
	const roll = Math.random();
	const shockData = policy.force || policy.drills && roll < .05 && roll < .031;
	const shockWidth = policy.force || policy.drills && roll < .05 && roll >= .031;
	const candidate = cloneNet(train.net);
	if (shockWidth) shockModel(candidate);
	const x = batchFor(train.step + 1, shockData);
	const left = forwardBackward(candidate, halfBatch(x, 0), HALF);
	const right = forwardBackward(candidate, halfBatch(x, 1), HALF);
	const grad = emptyNet();
	addNet(grad, left.grad, .5);
	addNet(grad, right.grad, .5);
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
	const loss = .5 * (left.loss + right.loss);
	const meanActivation = .5 * (left.meanPred + right.meanPred);
	const convexityBreach = convexity < policy.minConvexity || Number.isNaN(convexity);
	const gradBreach = maxGradNorm > policy.maxGradNorm || Number.isNaN(maxGradNorm);
	const anomaly = convexityBreach || gradBreach;
	const dataIsWorse = dataConvexity <= modelConvexity;
	const dataGradWorse = dataGrad >= modelGrad;
	let alert = null;
	let reason = null;
	let next;
	if (anomaly) {
		reason = convexityBreach ? "convexity" : "gradient";
		const layerName = reason === "convexity" ? dataIsWorse ? "Data layer" : "Model layer" : dataGradWorse ? "Data layer" : "Model layer";
		alert = `ALERT: ${reason === "convexity" ? `${layerName} convexity drop (${convexity.toFixed(4)} < ${policy.minConvexity.toFixed(4)})` : `${layerName} gradient spike (${maxGradNorm.toFixed(4)} > ${policy.maxGradNorm.toFixed(4)})`}. Reverted to last verified safe checkpoint.`;
		next = {
			step: train.step + 1,
			net: cloneNet(train.safeNet),
			safeNet: train.safeNet,
			rollbackCount: train.rollbackCount + 1,
			safe: train.safe
		};
	} else {
		const committed = applySgd(candidate, grad);
		next = {
			step: train.step + 1,
			net: committed,
			safeNet: cloneNet(committed),
			rollbackCount: train.rollbackCount,
			safe: { step: train.step + 1 }
		};
	}
	const layers = [{
		id: "data",
		name: "Data layer",
		convexity: dataConvexity,
		gradNorm: dataGrad,
		meanActivation: .5 * (left.meanA1 + right.meanA1),
		detail: "Batch split across 2 ranks"
	}, {
		id: "model",
		name: "Model layer",
		convexity: modelConvexity,
		gradNorm: modelGrad,
		meanActivation: .5 * (left.meanA2 + right.meanA2),
		detail: "Hidden width striped across 4 ranks"
	}];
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
			layers
		}
	};
}
function observe(train) {
	return advance(train, {
		minConvexity: 0,
		maxGradNorm: 1e9,
		drills: false,
		force: false
	}).sample;
}
var HISTORY = 48;
function baselineSample(train) {
	const sample = observe(train);
	return {
		...sample,
		step: 0,
		anomaly: false,
		alert: null,
		reason: null,
		cores: sample.cores.map((core) => ({
			...core,
			held: false
		}))
	};
}
function seedHistory(sample) {
	return Array.from({ length: HISTORY }, () => sample);
}
var holdTimer;
function latchAlert(set) {
	if (holdTimer) clearTimeout(holdTimer);
	set({ alertHold: true });
	holdTimer = setTimeout(() => set({ alertHold: false }), 3200);
}
function pushLog(state, message, alert, step) {
	const entry = {
		id: state.logSeq + 1,
		step,
		message,
		alert
	};
	return {
		logSeq: entry.id,
		log: [entry, ...state.log].slice(0, 28)
	};
}
var train0 = createTrainState();
var sample0 = baselineSample(train0);
var useCtm = create((set, get) => ({
	train: train0,
	running: true,
	drills: true,
	minConvexity: .85,
	maxGradNorm: 5,
	forceNext: false,
	alertHold: false,
	latest: sample0,
	history: seedHistory(sample0),
	log: [{
		id: 1,
		step: 0,
		message: "Data and model layers online. Baseline checkpoint sealed.",
		alert: false
	}],
	logSeq: 1,
	tick: (force = false) => {
		const state = get();
		const policy = {
			minConvexity: state.minConvexity,
			maxGradNorm: state.maxGradNorm,
			drills: state.drills,
			force: force || state.forceNext
		};
		const { train, sample } = advance(state.train, policy);
		const history = [...state.history.slice(1), sample];
		let logPatch = {};
		if (sample.alert) {
			logPatch = pushLog({
				...state,
				logSeq: state.logSeq
			}, sample.alert, true, sample.step);
			latchAlert(set);
		} else if (sample.step % 40 === 0) logPatch = pushLog({
			...state,
			logSeq: state.logSeq
		}, `Manifold held. Checkpoint ${sample.step} sealed at ${sample.convexity.toFixed(4)}.`, false, sample.step);
		set({
			train,
			latest: sample,
			history,
			forceNext: false,
			...logPatch
		});
	},
	setRunning: (running) => {
		const state = get();
		set({
			running,
			...pushLog(state, running ? "Stream resumed." : "Stream paused.", false, state.latest.step)
		});
	},
	setDrills: (drills) => {
		const state = get();
		set({
			drills,
			...pushLog(state, drills ? "Safety drills armed (5% shock chance per step)." : "Safety drills disarmed.", false, state.latest.step)
		});
	},
	setMinConvexity: (minConvexity) => set({ minConvexity }),
	setMaxGradNorm: (maxGradNorm) => set({ maxGradNorm }),
	inject: () => {
		const state = get();
		const patch = pushLog(state, "Operator forced a manifold collapse.", true, state.latest.step);
		if (!state.running) {
			set(patch);
			get().tick(true);
			return;
		}
		set({
			forceNext: true,
			...patch
		});
	},
	reset: () => {
		if (holdTimer) clearTimeout(holdTimer);
		const train = createTrainState();
		const sample = baselineSample(train);
		set({
			train,
			latest: sample,
			history: seedHistory(sample),
			forceNext: false,
			alertHold: false,
			log: [{
				id: 1,
				step: 0,
				message: "Run reset. Baseline checkpoint sealed.",
				alert: false
			}],
			logSeq: 1
		});
	},
	clearAlert: () => set({ alertHold: false })
}));
function format(value, digits = 4) {
	return value.toFixed(digits);
}
function toChartPoint(point) {
	const data = point.layers[0];
	const model = point.layers[1];
	let breach = null;
	if (point.anomaly) breach = point.reason === "gradient" ? data.gradNorm >= model.gradNorm ? "data" : "model" : data.convexity <= model.convexity ? "data" : "model";
	return {
		step: point.step,
		convexity: point.convexity,
		dataConvexity: data.convexity,
		modelConvexity: model.convexity,
		anomaly: point.anomaly,
		breach
	};
}
function breachDot(which) {
	return (props) => {
		const { cx, cy, payload } = props;
		if (cx === void 0 || cy === void 0 || payload?.breach !== which) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {}, `${which}-${cx}-${cy}`);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx,
			cy,
			r: 3.5,
			fill: "var(--color-bad)"
		}, `${which}-${payload.step}`);
	};
}
function Spark({ values, hot }) {
	const min = Math.min(...values);
	const span = Math.max(...values) - min || 1;
	const d = values.map((value, index) => {
		const x = index / Math.max(values.length - 1, 1) * 100;
		const y = 26 - (value - min) / span * 22;
		return `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
	}).join(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 100 28",
		className: cn("mt-3 h-7 w-full", hot ? "text-bad" : "text-faint"),
		"aria-hidden": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d,
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.6",
			vectorEffect: "non-scaling-stroke"
		})
	});
}
function Console() {
	const running = useCtm((s) => s.running);
	const drills = useCtm((s) => s.drills);
	const minConvexity = useCtm((s) => s.minConvexity);
	const maxGradNorm = useCtm((s) => s.maxGradNorm);
	const alertHold = useCtm((s) => s.alertHold);
	const latest = useCtm((s) => s.latest);
	const history = useCtm((s) => s.history);
	const log = useCtm((s) => s.log);
	const train = useCtm((s) => s.train);
	const setRunning = useCtm((s) => s.setRunning);
	const setDrills = useCtm((s) => s.setDrills);
	const setMinConvexity = useCtm((s) => s.setMinConvexity);
	const setMaxGradNorm = useCtm((s) => s.setMaxGradNorm);
	const inject = useCtm((s) => s.inject);
	const reset = useCtm((s) => s.reset);
	(0, import_react.useEffect)(() => {
		if (!running) return;
		const id = window.setInterval(() => useCtm.getState().tick(), 280);
		return () => window.clearInterval(id);
	}, [running]);
	const chart = history.map(toChartPoint);
	const scores = chart.map((point) => point.convexity);
	const losses = history.map((point) => point.loss);
	const grads = history.map((point) => point.maxGradNorm);
	const tripped = alertHold || latest.anomaly;
	const floor = Math.min(.74, minConvexity - .04, ...chart.flatMap((point) => [
		point.convexity,
		point.dataConvexity,
		point.modelConvexity
	]));
	const safe = train.safe;
	const alertText = log.find((entry) => entry.alert)?.message ?? null;
	const cores = latest.cores.map((core) => ({
		...core,
		held: core.held || alertHold
	}));
	const [dataLayer, modelLayer] = latest.layers;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 sm:py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "rounded-2xl border border-border bg-card p-4 sm:p-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-xl font-medium tracking-tight text-foreground sm:text-2xl",
									children: "CTM v2.0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-sm border border-border px-2 py-1 text-xs text-muted",
									children: "Convexity guardrail"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 max-w-xl text-sm leading-relaxed text-muted",
								children: "The data layer and the model layer are scored on every step. The guardrail uses whichever is worse."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 break-all font-mono text-xs leading-relaxed text-faint",
								children: [
									SIGNATURE,
									" · ",
									IDENTIFIER_HEX,
									" · Adaptive Geodesic · step ",
									latest.step
								]
							}),
							tripped && alertText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 font-mono text-xs leading-relaxed text-bad",
								children: alertText
							}) : null
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: cn("inline-flex min-h-11 items-center gap-2 rounded-sm border px-3 text-xs font-medium", tripped ? "border-bad/40 bg-subtle text-bad" : "border-border bg-subtle text-ok"),
							children: [tripped ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4" }), tripped ? "Rollback executed" : "Manifold stable"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-flex min-h-11 items-center rounded-sm border border-border px-3 font-mono text-xs text-muted",
							children: running ? "Live" : "Paused"
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
				"aria-label": "Layers",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerCard, {
					layer: dataLayer,
					series: chart.map((point) => point.dataConvexity),
					hot: dataLayer.convexity < minConvexity || dataLayer.gradNorm > maxGradNorm,
					mark: "solid"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerCard, {
					layer: modelLayer,
					series: chart.map((point) => point.modelConvexity),
					hot: modelLayer.convexity < minConvexity || modelLayer.gradNorm > maxGradNorm,
					mark: "dashed"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-2 gap-3 lg:grid-cols-5",
				"aria-label": "Telemetry",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Convexity",
						value: format(latest.convexity),
						hint: "Worse of both layers",
						hot: latest.convexity < minConvexity,
						series: scores
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Training loss",
						value: format(latest.loss, 5),
						hint: "Unscaled MSE",
						series: losses
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Mean activation",
						value: format(latest.meanActivation),
						hint: "Bounded regime",
						series: history.map((p) => p.meanActivation)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Max gradient",
						value: format(latest.maxGradNorm),
						hint: `Limit ${format(maxGradNorm)}`,
						hot: latest.maxGradNorm > maxGradNorm,
						series: grads
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "col-span-2 rounded-xl border border-border bg-card p-4 lg:col-span-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xs text-muted",
								children: "Rollbacks"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("mt-2 font-mono text-2xl tabular-nums", train.rollbackCount > 0 ? "text-warn" : "text-foreground"),
								children: train.rollbackCount
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-xs text-faint",
								children: ["Safe checkpoint · step ", safe.step]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-1 gap-4 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-border bg-card p-4 sm:p-6 lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex flex-wrap items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-medium text-foreground",
							children: "Both layers"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex flex-wrap items-center gap-3 font-mono text-xs text-faint",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-px w-5 bg-foreground" }), "Data"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block w-5 border-t border-dashed border-muted" }), "Model"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["floor ", format(minConvexity)] })
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-64 w-full min-w-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
								data: chart,
								margin: {
									top: 8,
									right: 8,
									left: 0,
									bottom: 0
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										vertical: false,
										stroke: "var(--color-border)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										domain: [Number(floor.toFixed(2)), 1],
										width: 48,
										tick: {
											fill: "var(--color-faint)",
											fontSize: 11
										},
										axisLine: false,
										tickLine: false,
										tickFormatter: (value) => value.toFixed(2)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReferenceLine, {
										y: minConvexity,
										stroke: "var(--color-faint)",
										strokeDasharray: "4 4"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: ({ active, payload }) => {
										if (!active || !payload?.length) return null;
										const point = payload[0]?.payload;
										if (!point) return null;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-sm border border-border bg-card px-3 py-2 font-mono text-xs text-foreground",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["step ", point.step] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-muted",
													children: ["data ", format(point.dataConvexity)]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-muted",
													children: ["model ", format(point.modelConvexity)]
												}),
												point.anomaly ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-bad",
													children: [point.breach, " rollback"]
												}) : null
											]
										});
									} }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										type: "monotone",
										dataKey: "dataConvexity",
										stroke: "var(--color-foreground)",
										strokeWidth: 1.75,
										dot: breachDot("data"),
										isAnimationActive: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										type: "monotone",
										dataKey: "modelConvexity",
										stroke: "var(--color-muted)",
										strokeWidth: 1.75,
										strokeDasharray: "5 4",
										dot: breachDot("model"),
										isAnimationActive: false
									})
								]
							})
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "flex h-80 flex-col rounded-2xl border border-border bg-card p-4 sm:h-auto sm:min-h-80 sm:p-6 lg:h-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-medium text-foreground",
							children: "Audit log"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-faint",
							children: running ? "Recording" : "Held"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex max-h-72 flex-col gap-2 overflow-y-auto pr-1",
						"aria-live": "polite",
						children: log.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: cn("rounded-sm border px-3 py-2 font-mono text-xs leading-relaxed", entry.alert ? "border-bad/40 text-bad" : "border-border text-muted"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-faint",
								children: [
									"#",
									entry.step,
									" "
								]
							}), entry.message]
						}, entry.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-1 gap-4 lg:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-border bg-card p-4 sm:p-6 lg:col-span-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex flex-wrap items-baseline justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-medium text-foreground",
							children: "Mesh · data × model"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs text-faint",
							children: "2 data ranks × 4 model ranks"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-5 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
							[
								"M0",
								"M1",
								"M2",
								"M3"
							].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "pb-1 text-center font-mono text-xs text-faint",
								children: label
							}, label)),
							[0, 1].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MeshRow, {
								row,
								cores: cores.slice(row * 4, row * 4 + 4)
							}, row))
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-border bg-card p-4 sm:p-6 lg:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-medium text-foreground",
							children: "Policy"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs leading-relaxed text-faint",
							children: "A step is rejected when either layer falls through the floor or crosses the gradient limit."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
									label: "Convexity floor",
									min: .7,
									max: .97,
									step: .005,
									value: minConvexity,
									display: format(minConvexity),
									onValueChange: setMinConvexity
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
									label: "Gradient limit",
									min: 1,
									max: 12,
									step: .1,
									value: maxGradNorm,
									display: format(maxGradNorm),
									onValueChange: setMaxGradNorm
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									checked: drills,
									onCheckedChange: setDrills,
									label: "Safety drills",
									hint: "Shocks hit one layer, about 1 in 20 steps"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-col gap-2 sm:flex-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "primary",
									className: "flex-1",
									onClick: () => setRunning(!running),
									children: [running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" }), running ? "Pause" : "Resume"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "danger",
									className: "flex-1",
									onClick: inject,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-4" }), "Force collapse"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									className: "flex-1",
									onClick: reset,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" }), "Reset"]
								})
							]
						})
					]
				})]
			})
		]
	});
}
function LayerCard({ layer, series, hot, mark }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: cn("rounded-xl border bg-card p-4", hot ? "border-bad/50" : "border-border"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-medium text-foreground",
					children: layer.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-2 font-mono text-xs text-faint",
					children: [mark === "solid" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-px w-5 bg-foreground" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block w-5 border-t border-dashed border-muted" }), layer.detail]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-2 font-mono text-2xl tabular-nums", hot ? "text-bad" : "text-foreground"),
				children: format(layer.convexity)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spark, {
				values: series,
				hot
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 font-mono text-xs text-faint",
				children: [
					"grad ",
					format(layer.gradNorm),
					" · act ",
					format(layer.meanActivation)
				]
			})
		]
	});
}
function MeshRow({ row, cores }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "flex items-center font-mono text-xs text-faint",
		children: ["D", row]
	}), cores.map((core) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("rounded-md border px-2 py-3", core.held ? "border-bad/50 bg-subtle" : "border-border bg-background"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "font-mono text-sm tabular-nums text-foreground",
			children: [Math.round(core.load * 100), "%"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("mt-1 text-xs", core.held ? "text-bad" : "text-faint"),
			children: core.held ? "Held" : "Active"
		})]
	}, core.id))] });
}
function Metric({ label, value, hint, series, hot }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-xl border border-border bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xs text-muted",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-2 font-mono text-2xl tabular-nums", hot ? "text-bad" : "text-foreground"),
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spark, {
				values: series,
				hot
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs text-faint",
				children: hint
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Console, {});
}
//#endregion
export { Home as component };
