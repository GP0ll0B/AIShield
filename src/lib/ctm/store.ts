import { create } from "zustand";
import {
  advance,
  createTrainState,
  observe,
  type CoreStatus,
  type Policy,
  type Sample,
  type TrainState,
} from "@/lib/ctm/engine";

export type LogEntry = {
  id: number;
  step: number;
  message: string;
  alert: boolean;
};

const HISTORY = 48;

type ConsoleState = {
  train: TrainState;
  running: boolean;
  drills: boolean;
  minConvexity: number;
  maxGradNorm: number;
  forceNext: boolean;
  forceLayer: "data" | "model" | null;
  alertHold: boolean;
  latest: Sample;
  history: Sample[];
  log: LogEntry[];
  logSeq: number;
  tick: (force?: boolean) => void;
  setRunning: (running: boolean) => void;
  setDrills: (drills: boolean) => void;
  setMinConvexity: (value: number) => void;
  setMaxGradNorm: (value: number) => void;
  inject: (layer: "data" | "model") => void;
  reset: () => void;
  clearAlert: () => void;
};

function baselineSample(train: TrainState): Sample {
  const sample = observe(train);
  return {
    ...sample,
    step: 0,
    anomaly: false,
    alert: null,
    reason: null,
    cores: sample.cores.map((core) => ({ ...core, held: false })),
  };
}

function seedHistory(sample: Sample): Sample[] {
  return Array.from({ length: HISTORY }, () => sample);
}

let holdTimer: ReturnType<typeof setTimeout> | undefined;

function latchAlert(set: (partial: Partial<ConsoleState>) => void) {
  if (holdTimer) clearTimeout(holdTimer);
  set({ alertHold: true });
  holdTimer = setTimeout(() => set({ alertHold: false }), 3200);
}

function pushLog(state: ConsoleState, message: string, alert: boolean, step: number): Pick<ConsoleState, "log" | "logSeq"> {
  const entry: LogEntry = { id: state.logSeq + 1, step, message, alert };
  return { logSeq: entry.id, log: [entry, ...state.log].slice(0, 28) };
}

const train0 = createTrainState();
const sample0 = baselineSample(train0);

export const useCtm = create<ConsoleState>((set, get) => ({
  train: train0,
  running: true,
  drills: true,
  minConvexity: 0.85,
  maxGradNorm: 5,
  forceNext: false,
  alertHold: false,
  latest: sample0,
  history: seedHistory(sample0),
  log: [{ id: 1, step: 0, message: "Data and model layers online. Baseline checkpoint sealed.", alert: false }],
  logSeq: 1,

  tick: (layer?: "data" | "model") => {
    const state = get();
    const policy: Policy = {
      minConvexity: state.minConvexity,
      maxGradNorm: state.maxGradNorm,
      drills: state.drills,
      force: false,
      forceLayer: layer ?? state.forceLayer,
    };
    const { train, sample } = advance(state.train, policy);
    const history = [...state.history.slice(1), sample];
    let logPatch: Partial<ConsoleState> = {};
    if (sample.alert) {
      logPatch = pushLog({ ...state, logSeq: state.logSeq }, sample.alert, true, sample.step);
      latchAlert(set);
    } else if (sample.step % 40 === 0) {
      logPatch = pushLog(
        { ...state, logSeq: state.logSeq },
        `Manifold held. Checkpoint ${sample.step} sealed at ${sample.convexity.toFixed(4)}.`,
        false,
        sample.step,
      );
    }
    set({
      train,
      latest: sample,
      history,
      forceNext: false,
      ...logPatch,
    });
  },

  setRunning: (running) => {
    const state = get();
    const patch = pushLog(
      state,
      running ? "Stream resumed." : "Stream paused.",
      false,
      state.latest.step,
    );
    set({ running, ...patch });
  },

  setDrills: (drills) => {
    const state = get();
    const patch = pushLog(
      state,
      drills ? "Safety drills armed (5% shock chance per step)." : "Safety drills disarmed.",
      false,
      state.latest.step,
    );
    set({ drills, ...patch });
  },

  setMinConvexity: (minConvexity) => set({ minConvexity }),
  setMaxGradNorm: (maxGradNorm) => set({ maxGradNorm }),

  inject: (layer) => {
    const state = get();
    const patch = pushLog(
      state,
      layer === "data" ? "Operator shocked the data layer." : "Operator shocked the model layer.",
      true,
      state.latest.step,
    );
    if (!state.running) {
      set(patch);
      get().tick(layer);
      return;
    }
    set({ forceLayer: layer, ...patch });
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
      forceLayer: null,
      alertHold: false,
      log: [{ id: 1, step: 0, message: "Run reset. Baseline checkpoint sealed.", alert: false }],
      logSeq: 1,
    });
  },

  clearAlert: () => set({ alertHold: false }),
}));

export type { CoreStatus };
