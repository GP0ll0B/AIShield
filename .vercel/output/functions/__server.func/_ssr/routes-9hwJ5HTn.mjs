import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as RotateCcw, i as ShieldAlert, o as Play, r as ShieldCheck, s as Pause, t as Zap } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { a as ReferenceLine, i as CartesianGrid, n as YAxis, o as ResponsiveContainer, r as Line, s as Tooltip, t as LineChart } from "../_libs/recharts+[...].mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "../_libs/@radix-ui/react-slider+[...].mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/radix-ui__react-switch.mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-9hwJ5HTn.js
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
var MESH_SHAPE = [2, 4];
function gauss() {
	const u = Math.max(Math.random(), 1e-9);
	const v = Math.random();
	return Math.sqrt(-2 * Math.log(u)) * Math.cos(Math.PI * 2 * v);
}
function coresFor(step, activation, held) {
	return Array.from({ length: 8 }, (_, id) => {
		const row = Math.floor(id / MESH_SHAPE[1]);
		const col = id % MESH_SHAPE[1];
		const wobble = Math.sin(step * .37 + id * .9) * .035;
		const load = Math.min(.98, Math.max(.08, .42 + activation * .35 + wobble));
		return {
			id,
			label: `D${row}·M${col}`,
			load,
			held
		};
	});
}
function createTrainState() {
	return {
		step: 0,
		loss: .418,
		activation: .22,
		rollbackCount: 0,
		safe: {
			loss: .418,
			activation: .22,
			step: 0
		}
	};
}
function advance(train, policy) {
	const noise = gauss();
	let loss = Math.max(.02, train.loss * .988 + .006 + Math.abs(noise) * .004);
	let activation = Math.min(.92, Math.max(.04, .18 + (.42 - loss) * .55 + noise * .015));
	let grad = Math.max(.05, .38 + Math.abs(noise) * .62 + loss * .25);
	let convexity = Math.min(.995, Math.max(.86, .925 + (.42 - loss) * .08 + noise * .012));
	if (policy.force) {
		convexity = .784 + Math.random() * .04;
		grad = 5.4 + Math.random() * 1.8;
		loss = Math.min(1.4, loss + .18);
	} else if (policy.drills && Math.random() < .05) {
		if (Math.random() < .62) convexity = .78 + Math.random() * .055;
		else {
			grad = policy.maxGradNorm + .35 + Math.random() * 2.2;
			convexity = Math.min(convexity, policy.minConvexity + .01);
		}
	}
	const convexityBreach = convexity < policy.minConvexity || Number.isNaN(convexity);
	const gradBreach = grad > policy.maxGradNorm || Number.isNaN(grad);
	const anomaly = convexityBreach || gradBreach;
	let alert = null;
	let reason = null;
	let next;
	if (anomaly) {
		reason = convexityBreach ? "convexity" : "gradient";
		alert = `ALERT: ${reason === "convexity" ? `Convexity drop (${convexity.toFixed(4)} < ${policy.minConvexity.toFixed(4)})` : `Gradient spike (${grad.toFixed(4)} > ${policy.maxGradNorm.toFixed(4)})`}. Reverted to last verified safe checkpoint.`;
		next = {
			step: train.step + 1,
			loss: train.safe.loss,
			activation: train.safe.activation,
			rollbackCount: train.rollbackCount + 1,
			safe: train.safe
		};
	} else next = {
		step: train.step + 1,
		loss,
		activation,
		rollbackCount: train.rollbackCount,
		safe: {
			loss,
			activation,
			step: train.step + 1
		}
	};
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
			cores: coresFor(train.step + 1, anomaly ? train.safe.activation : activation, anomaly)
		}
	};
}
var HISTORY = 48;
function baselineSample(train) {
	return {
		step: 0,
		convexity: .952,
		loss: train.loss,
		meanActivation: train.activation,
		maxGradNorm: .61,
		anomaly: false,
		alert: null,
		reason: null,
		cores: Array.from({ length: 8 }, (_, id) => ({
			id,
			label: `D${Math.floor(id / 4)}·M${id % 4}`,
			load: .5,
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
		message: "Baseline checkpoint sealed. Stream online.",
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
	const scores = history.map((point) => point.convexity);
	const losses = history.map((point) => point.loss);
	const grads = history.map((point) => point.maxGradNorm);
	const tripped = alertHold || latest.anomaly;
	const floor = Math.min(.74, minConvexity - .04, ...scores);
	const safe = train.safe;
	const alertText = log.find((entry) => entry.alert)?.message ?? null;
	const cores = latest.cores.map((core) => ({
		...core,
		held: core.held || alertHold
	}));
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
								children: "Watches a training step for manifold collapse and gradient blow-up, then restores the last safe checkpoint."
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
				className: "grid grid-cols-2 gap-3 lg:grid-cols-5",
				"aria-label": "Telemetry",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Convexity",
						value: format(latest.convexity),
						hint: `Floor ${format(minConvexity)}`,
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
						className: "mb-4 flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-medium text-foreground",
							children: "Convexity trajectory"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-xs text-faint",
							children: ["threshold ", format(minConvexity)]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-64 w-full min-w-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
								data: history,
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
													children: ["convexity ", format(point.convexity)]
												}),
												point.anomaly ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-bad",
													children: "rollback"
												}) : null
											]
										});
									} }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										type: "monotone",
										dataKey: "convexity",
										stroke: "var(--color-foreground)",
										strokeWidth: 1.75,
										dot: (props) => {
											const { cx, cy, payload } = props;
											if (cx === void 0 || cy === void 0 || !payload?.anomaly) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {}, `${cx}-${cy}`);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx,
												cy,
												r: 3.5,
												fill: "var(--color-bad)"
											}, `${payload.step}`);
										},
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
							children: "2 × 4 · 8 cores"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-4 gap-2",
						children: cores.map((core) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("rounded-md border px-2 py-3", core.held ? "border-bad/50 bg-subtle" : "border-border bg-background"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono text-xs text-muted",
									children: core.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 font-mono text-sm tabular-nums text-foreground",
									children: [Math.round(core.load * 100), "%"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: cn("mt-1 text-xs", core.held ? "text-bad" : "text-faint"),
									children: core.held ? "Held" : "Active"
								})
							]
						}, core.id))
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
							children: "A step is rejected when convexity falls through the floor or the gradient crosses the limit."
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
									hint: "Random shocks, about 1 in 20 steps"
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
