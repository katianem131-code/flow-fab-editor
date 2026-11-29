import logo from "@/assets/modelflow-logo.png";
import { cn } from "@/lib/utils";

/** Shared brand artwork; preserve one source across navigation and access pages. */
export function BrandLogo({ className }: { className?: string }) {
  return (
    <img
      src={logo}
      alt="ModelFlow"
      width={1485}
      height={251}
      className={cn("h-auto w-44 shrink-0 object-contain", className)}
      decoding="async"
    />
  );
}
