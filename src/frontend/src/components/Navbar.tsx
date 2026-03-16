import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Our Teas", href: "#teas" },
  { label: "About", href: "#about" },
  { label: "Contact Us", href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky z-50 w-full backdrop-blur-sm shadow-tea"
      style={{
        top: 0,
        background: "oklch(0.98 0.008 78 / 0.97)",
        borderBottom: "1px solid oklch(0.84 0.022 74 / 0.6)",
      }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Brand */}
        <a
          href="#hero"
          className="font-display text-2xl italic font-semibold tea-gold tracking-wide"
        >
          Sethi Chai
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                data-ocid="nav.link"
                className="font-body text-sm font-semibold tracking-widest uppercase text-foreground/70 hover:text-tea-gold transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2 text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t px-6 pb-4"
          style={{
            background: "oklch(0.97 0.012 78)",
            borderColor: "oklch(0.84 0.022 74 / 0.5)",
          }}
        >
          <ul className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  data-ocid="nav.link"
                  onClick={() => setMenuOpen(false)}
                  className="font-body text-sm font-semibold tracking-widest uppercase text-foreground/70 hover:text-tea-gold transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
