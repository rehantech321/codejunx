import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export type StepState = "done" | "active" | "upcoming" | "skipped";

export interface StepDef {
  label: string;
  state: StepState;
  clickable?: boolean;
}

export function StepIndicator({
  steps,
  onStepClick,
}: {
  steps: StepDef[];
  onStepClick?: (index: number) => void;
}) {
  return (
    <ol className="flex items-start">
      {steps.map((step, i) => {
        const circleClasses = cn(
          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors",
          step.state === "done" && "border-teal bg-teal text-navy-dark",
          step.state === "active" && "border-teal bg-teal/15 text-teal ring-2 ring-teal/30",
          step.state === "upcoming" && "border-white/15 bg-navy-dark text-muted",
          step.state === "skipped" && "border-white/10 bg-navy-dark/60 text-muted/50",
          step.clickable && "cursor-pointer hover:brightness-110"
        );
        const circleContent =
          step.state === "done" ? (
            <Check className="h-3.5 w-3.5" />
          ) : step.state === "skipped" ? (
            <Minus className="h-3.5 w-3.5" />
          ) : (
            i + 1
          );

        return (
          <li key={step.label} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              {step.clickable ? (
                <button
                  type="button"
                  onClick={() => onStepClick?.(i + 1)}
                  aria-label={`Go to step ${i + 1}: ${step.label}`}
                  className={circleClasses}
                >
                  {circleContent}
                </button>
              ) : (
                <div className={circleClasses}>{circleContent}</div>
              )}
              <span
                className={cn(
                  "max-w-[5.5rem] text-center text-[10px] font-medium leading-tight",
                  step.state === "active" ? "text-white" : "text-muted-light",
                  step.state === "skipped" && "text-muted/50"
                )}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={cn(
                  "mx-1.5 mb-4 h-px flex-1",
                  step.state === "done" ? "bg-teal" : "bg-white/10"
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
