import { Heart, Instagram } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="border-t px-6 py-10"
      style={{
        background: "oklch(0.93 0.018 74)",
        borderColor: "oklch(0.84 0.022 74 / 0.5)",
      }}
    >
      <div className="mx-auto max-w-7xl flex flex-col items-center gap-4 text-center">
        {/* Brand */}
        <span className="font-display text-xl italic font-semibold tea-gold">
          Sethi Chai
        </span>

        <div
          className="h-px w-12"
          style={{ background: "oklch(0.54 0.13 72 / 0.4)" }}
        />

        {/* Instagram */}
        <a
          href="https://www.instagram.com/sethi.chai"
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="footer.instagram.link"
          className="flex items-center gap-2 text-sm font-semibold transition-colors"
          style={{ color: "oklch(0.54 0.13 72)" }}
        >
          <Instagram size={16} />
          @sethi.chai
        </a>

        <p className="font-body text-sm text-foreground/60">
          © {year} Sethi Chai. All rights reserved. Est. 1984.
        </p>

        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-body flex items-center gap-1.5 text-xs text-foreground/40 hover:text-foreground/60 transition-colors"
        >
          Built with{" "}
          <Heart size={11} className="tea-gold" fill="currentColor" /> using
          caffeine.ai
        </a>
      </div>
    </footer>
  );
}
