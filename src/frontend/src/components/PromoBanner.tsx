import { X } from "lucide-react";

interface PromoBannerProps {
  onClose: () => void;
}

export function PromoBanner({ onClose }: PromoBannerProps) {
  return (
    <div
      data-ocid="offers.section"
      className="relative flex items-center justify-center px-4 py-2.5 text-center"
      style={{ background: "oklch(0.72 0.13 75)" }}
    >
      <p className="font-body text-sm font-semibold text-[oklch(0.145_0.04_42)] leading-tight">
        International Tea Day Sale — Celebrate with us, 15th–25th May.{" "}
        <span className="font-bold">Enjoy our biggest sale of the year!</span>
      </p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close banner"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[oklch(0.145_0.04_42)] hover:opacity-70 transition-opacity"
      >
        <X size={16} strokeWidth={2.5} />
      </button>
    </div>
  );
}
