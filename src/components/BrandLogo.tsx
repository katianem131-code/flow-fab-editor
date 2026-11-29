import logo from "@/assets/modelflow-logo.png";
import { cn } from "@/lib/utils";

/** Shared brand artwork; preserve one source across navigation and access pages. */
export function BrandLogo({ className }: { className?: string }) {
  return (
    <img
      src={logo}
      alt="ModelFlow"
      width={960}
      height={178}
      className={cn("h-auto w-44 shrink-0 object-contain", className)}
      decoding="async"
    />
  );
}
