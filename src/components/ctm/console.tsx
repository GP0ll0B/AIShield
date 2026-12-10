import { useEffect } from "react";
import { Pause, Play, RotateCcw, ShieldAlert, ShieldCheck, Zap } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { IDENTIFIER_HEX, SIGNATURE, TICK_MS, type Sample } from "@/lib/ctm/engine";
import { useCtm } from "@/lib/ctm/store";
import { cn } from "@/lib/cn";

function format(value: number, digits = 4) {
  return value.toFixed(digits);
}

type ChartPoint = {
  step: number;
  convexity: number;
  dataConvexity: number;
  modelConvexity: number;
  anomaly: boolean;
  breach: "data" | "model" | null;
};

function toChartPoint(point: Sample): ChartPoint {
  const data = point.layers[0];
  const model = point.layers[1];
  let breach: ChartPoint["breach"] = null;
  if (point.anomaly) {
    breach =
      point.reason === "gradient"
        ? data.gradNorm >= model.gradNorm
          ? "data"
          : "model"
        : data.convexity <= model.convexity
          ? "data"
          : "model";
  }
  return {
    step: point.step,
    convexity: point.convexity,
    dataConvexity: data.convexity,
    modelConvexity: model.convexity,
    anomaly: point.anomaly,
    breach,
  };
}

function breachDot(which: "data" | "model") {
  return (props: { cx?: number; cy?: number; payload?: ChartPoint }) => {
    const { cx, cy, payload } = props;
    if (cx === undefined || cy === undefined || payload?.breach !== which) {
      return <g key={`${which}-${cx}-${cy}`} />;
    }
    return <circle key={`${which}-${payload.step}`} cx={cx} cy={cy} r={3.5} fill="var(--color-bad)" />;
  };
}

function Spark({ values, hot }: { values: number[]; hot?: boolean }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const d = values
    .map((value, index) => {
      const x = (index / Math.max(values.length - 1, 1)) * 100;
      const y = 26 - ((value - min) / span) * 22;
      return `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
  return (
    <svg viewBox="0 0 100 28" className={cn("mt-3 h-7 w-full", hot ? "text-bad" : "text-faint")} aria-hidden>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Console() {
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

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => useCtm.getState().tick(), TICK_MS);
    return () => window.clearInterval(id);
  }, [running]);

  const chart = history.map(toChartPoint);
  const scores = chart.map((point) => point.convexity);
  const losses = history.map((point) => point.loss);
  const grads = history.map((point) => point.maxGradNorm);
  const tripped = alertHold || latest.anomaly;
  const floor = Math.min(
    0.74,
    minConvexity - 0.04,
    ...chart.flatMap((point) => [point.convexity, point.dataConvexity, point.modelConvexity]),
  );
  const safe = train.safe;
  const alertText = log.find((entry) => entry.alert)?.message ?? null;
  const cores = latest.cores.map((core) => ({ ...core, held: core.held || alertHold }));
  const [dataLayer, modelLayer] = latest.layers;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 sm:py-6">
      <header className="rounded-2xl border border-border bg-card p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">CTM v2.0</h1>
              <span className="rounded-sm border border-border px-2 py-1 text-xs text-muted">Convexity guardrail</span>
            </div>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              The data layer and the model layer are scored on every step. The guardrail uses whichever is worse.
            </p>
            <p className="mt-3 break-all font-mono text-xs leading-relaxed text-faint">
              {SIGNATURE} · {IDENTIFIER_HEX} · Adaptive Geodesic · step {latest.step}
            </p>
            {tripped && alertText ? (
              <p className="mt-3 font-mono text-xs leading-relaxed text-bad">{alertText}</p>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-sm border px-3 text-xs font-medium",
                tripped ? "border-bad/40 bg-subtle text-bad" : "border-border bg-subtle text-ok",
              )}
            >
              {tripped ? <ShieldAlert className="size-4" /> : <ShieldCheck className="size-4" />}
              {tripped ? "Rollback executed" : "Manifold stable"}
            </span>
            <span className="inline-flex min-h-11 items-center rounded-sm border border-border px-3 font-mono text-xs text-muted">
              {running ? "Live" : "Paused"}
            </span>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Layers">
        <LayerCard
          layer={dataLayer}
          series={chart.map((point) => point.dataConvexity)}
          hot={dataLayer.convexity < minConvexity || dataLayer.gradNorm > maxGradNorm}
          mark="solid"
        />
        <LayerCard
          layer={modelLayer}
          series={chart.map((point) => point.modelConvexity)}
          hot={modelLayer.convexity < minConvexity || modelLayer.gradNorm > maxGradNorm}
          mark="dashed"
        />
      </section>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-5" aria-label="Telemetry">
        <Metric
          label="Convexity"
          value={format(latest.convexity)}
          hint="Worse of both layers"
          hot={latest.convexity < minConvexity}
          series={scores}
        />
        <Metric label="Training loss" value={format(latest.loss, 5)} hint="Unscaled MSE" series={losses} />
        <Metric label="Mean activation" value={format(latest.meanActivation)} hint="Bounded regime" series={history.map((p) => p.meanActivation)} />
        <Metric
          label="Max gradient"
          value={format(latest.maxGradNorm)}
          hint={`Limit ${format(maxGradNorm)}`}
          hot={latest.maxGradNorm > maxGradNorm}
          series={grads}
        />
        <article className="col-span-2 rounded-xl border border-border bg-card p-4 lg:col-span-1">
          <h2 className="text-xs text-muted">Rollbacks</h2>
          <p className={cn("mt-2 font-mono text-2xl tabular-nums", train.rollbackCount > 0 ? "text-warn" : "text-foreground")}>
            {train.rollbackCount}
          </p>
          <p className="mt-3 text-xs text-faint">Safe checkpoint · step {safe.step}</p>
        </article>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <article className="rounded-2xl border border-border bg-card p-4 sm:p-6 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-sm font-medium text-foreground">Both layers</h2>
            <p className="flex flex-wrap items-center gap-3 font-mono text-xs text-faint">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-px w-5 bg-foreground" />
                Data
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block w-5 border-t border-dashed border-muted" />
                Model
              </span>
              <span>floor {format(minConvexity)}</span>
            </p>
          </div>
          <div className="h-64 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chart} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="var(--color-border)" />
                <YAxis
                  domain={[Number(floor.toFixed(2)), 1]}
                  width={48}
                  tick={{ fill: "var(--color-faint)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value: number) => value.toFixed(2)}
                />
                <ReferenceLine y={minConvexity} stroke="var(--color-faint)" strokeDasharray="4 4" />
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const point = payload[0]?.payload as ChartPoint | undefined;
                    if (!point) return null;
                    return (
                      <div className="rounded-sm border border-border bg-card px-3 py-2 font-mono text-xs text-foreground">
                        <div>step {point.step}</div>
                        <div className="text-muted">data {format(point.dataConvexity)}</div>
                        <div className="text-muted">model {format(point.modelConvexity)}</div>
                        {point.anomaly ? <div className="text-bad">{point.breach} rollback</div> : null}
                      </div>
                    );
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="dataConvexity"
                  stroke="var(--color-foreground)"
                  strokeWidth={1.75}
                  dot={breachDot("data")}
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="modelConvexity"
                  stroke="var(--color-muted)"
                  strokeWidth={1.75}
                  strokeDasharray="5 4"
                  dot={breachDot("model")}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="flex h-80 flex-col rounded-2xl border border-border bg-card p-4 sm:h-auto sm:min-h-80 sm:p-6 lg:h-auto">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-medium text-foreground">Audit log</h2>
            <span className="text-xs text-faint">{running ? "Recording" : "Held"}</span>
          </div>
          <div className="flex max-h-72 flex-col gap-2 overflow-y-auto pr-1" aria-live="polite">
            {log.map((entry) => (
              <p
                key={entry.id}
                className={cn(
                  "rounded-sm border px-3 py-2 font-mono text-xs leading-relaxed",
                  entry.alert ? "border-bad/40 text-bad" : "border-border text-muted",
                )}
              >
                <span className="text-faint">#{entry.step} </span>
                {entry.message}
              </p>
            ))}
          </div>
        </article>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <article className="rounded-2xl border border-border bg-card p-4 sm:p-6 lg:col-span-3">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-sm font-medium text-foreground">Mesh · data × model</h2>
            <p className="font-mono text-xs text-faint">2 data ranks × 4 model ranks</p>
          </div>
          <div className="grid grid-cols-5 gap-2">
            <span />
            {["M0", "M1", "M2", "M3"].map((label) => (
              <span key={label} className="pb-1 text-center font-mono text-xs text-faint">
                {label}
              </span>
            ))}
            {[0, 1].map((row) => (
              <MeshRow key={row} row={row} cores={cores.slice(row * 4, row * 4 + 4)} />
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-border bg-card p-4 sm:p-6 lg:col-span-2">
          <h2 className="text-sm font-medium text-foreground">Policy</h2>
          <p className="mt-1 text-xs leading-relaxed text-faint">
            A step is rejected when either layer falls through the floor or crosses the gradient limit.
          </p>
          <div className="mt-4 space-y-1">
            <Slider
              label="Convexity floor"
              min={0.7}
              max={0.97}
              step={0.005}
              value={minConvexity}
              display={format(minConvexity)}
              onValueChange={setMinConvexity}
            />
            <Slider
              label="Gradient limit"
              min={1}
              max={12}
              step={0.1}
              value={maxGradNorm}
              display={format(maxGradNorm)}
              onValueChange={setMaxGradNorm}
            />
            <Switch checked={drills} onCheckedChange={setDrills} label="Safety drills" hint="Shocks hit one layer, about 1 in 20 steps" />
          </div>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button variant="primary" className="flex-1" onClick={() => setRunning(!running)}>
              {running ? <Pause className="size-4" /> : <Play className="size-4" />}
              {running ? "Pause" : "Resume"}
            </Button>
            <Button variant="danger" className="flex-1" onClick={inject}>
              <Zap className="size-4" />
              Force collapse
            </Button>
            <Button className="flex-1" onClick={reset}>
              <RotateCcw className="size-4" />
              Reset
            </Button>
          </div>
        </article>
      </section>
    </main>
  );
}

function LayerCard({
  layer,
  series,
  hot,
  mark,
}: {
  layer: Sample["layers"][number];
  series: number[];
  hot: boolean;
  mark: "solid" | "dashed";
}) {
  return (
    <article className={cn("rounded-xl border bg-card p-4", hot ? "border-bad/50" : "border-border")}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium text-foreground">{layer.name}</h2>
        <span className="inline-flex items-center gap-2 font-mono text-xs text-faint">
          {mark === "solid" ? (
            <span className="inline-block h-px w-5 bg-foreground" />
          ) : (
            <span className="inline-block w-5 border-t border-dashed border-muted" />
          )}
          {layer.detail}
        </span>
      </div>
      <p className={cn("mt-2 font-mono text-2xl tabular-nums", hot ? "text-bad" : "text-foreground")}>
        {format(layer.convexity)}
      </p>
      <Spark values={series} hot={hot} />
      <p className="mt-2 font-mono text-xs text-faint">
        grad {format(layer.gradNorm)} · act {format(layer.meanActivation)}
      </p>
    </article>
  );
}

function MeshRow({
  row,
  cores,
}: {
  row: number;
  cores: { id: number; load: number; held: boolean }[];
}) {
  return (
    <>
      <span className="flex items-center font-mono text-xs text-faint">D{row}</span>
      {cores.map((core) => (
        <div
          key={core.id}
          className={cn(
            "rounded-md border px-2 py-3",
            core.held ? "border-bad/50 bg-subtle" : "border-border bg-background",
          )}
        >
          <div className="font-mono text-sm tabular-nums text-foreground">{Math.round(core.load * 100)}%</div>
          <div className={cn("mt-1 text-xs", core.held ? "text-bad" : "text-faint")}>{core.held ? "Held" : "Active"}</div>
        </div>
      ))}
    </>
  );
}

function Metric({
  label,
  value,
  hint,
  series,
  hot,
}: {
  label: string;
  value: string;
  hint: string;
  series: number[];
  hot?: boolean;
}) {
  return (
    <article className="rounded-xl border border-border bg-card p-4">
      <h2 className="text-xs text-muted">{label}</h2>
      <p className={cn("mt-2 font-mono text-2xl tabular-nums", hot ? "text-bad" : "text-foreground")}>{value}</p>
      <Spark values={series} hot={hot} />
      <p className="mt-2 text-xs text-faint">{hint}</p>
    </article>
  );
}
