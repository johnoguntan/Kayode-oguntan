import { Fragment } from "react";

export type FlowNode = { label: string; sub?: string; hub?: boolean };

/**
 * A left-to-right flow (top-to-bottom on phones): Burti's media gate, the AWS
 * network, the Azure hub. The hub is the one pink pill; everything else is an
 * outlined square. Built from real elements, so it scales and reads as text.
 */
export function FlowDiagram({ nodes, onDark = false, className = "" }: { nodes: FlowNode[]; onDark?: boolean; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Flow: ${nodes.map((n) => n.label).join(" → ")}`}
      className={`flex flex-col items-stretch gap-2 sm:flex-row sm:items-center ${className}`}
    >
      {nodes.map((n, i) => (
        <Fragment key={n.label}>
          <div
            aria-hidden
            className={`flex-1 px-4 py-4 text-center ${
              n.hub
                ? "rounded-full bg-pink text-ink"
                : onDark
                  ? "rounded-[6px] border border-night-line text-paper"
                  : "rounded-[6px] border border-line-strong bg-paper text-ink"
            }`}
          >
            <p className={`text-[0.95rem] ${n.hub ? "font-semibold" : "font-medium"}`}>{n.label}</p>
            {n.sub && (
              <p className={`mt-1 font-mono text-[0.7rem] ${n.hub ? "text-ink/70" : onDark ? "text-night-soft" : "text-ink-faint"}`}>{n.sub}</p>
            )}
          </div>
          {i < nodes.length - 1 && (
            <span aria-hidden className={`self-center font-mono text-sm ${onDark ? "text-night-soft" : "text-ink-faint"} rotate-90 sm:rotate-0`}>
              →
            </span>
          )}
        </Fragment>
      ))}
    </div>
  );
}
