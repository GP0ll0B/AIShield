import * as SliderPrimitive from "@radix-ui/react-slider";

type SliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onValueChange: (value: number) => void;
};

export function Slider({ label, value, min, max, step, display, onValueChange }: SliderProps) {
  return (
    <label className="block space-y-3">
      <span className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-foreground">{label}</span>
        <span className="font-mono text-muted tabular-nums">{display}</span>
      </span>
      <SliderPrimitive.Root
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={([next]) => {
          if (next !== undefined) onValueChange(next);
        }}
        className="relative flex h-11 w-full touch-none items-center"
      >
        <SliderPrimitive.Track className="relative h-1 w-full grow rounded-full bg-subtle">
          <SliderPrimitive.Range className="absolute h-full rounded-full bg-foreground" />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb
          aria-label={label}
          className="block size-5 rounded-full border border-border bg-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        />
      </SliderPrimitive.Root>
    </label>
  );
}
