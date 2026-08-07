import { cn } from "@/lib/utils";

/**
 * Signature motif — a scalloped edge like the paper doily lining a tray
 * of mithai. Marks the seam between a maroon "brand" band and a paper
 * "content" band. `color` is the band the scallops are cut from.
 */
interface ScallopDividerProps {
  color?: "maroon" | "paper";
}

export function ScallopDivider({ color = "maroon" }: ScallopDividerProps) {
  return (
    <div
      role="presentation"
      aria-hidden="true"
      className={cn("scallop-top h-3 w-full", color === "maroon" ? "text-maroon" : "text-paper")}
    />
  );
}
