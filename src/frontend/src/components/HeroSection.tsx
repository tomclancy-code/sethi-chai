import { motion } from "motion/react";

export function HeroSection() {
  return (
    <section
      className="relative flex items-center justify-center min-h-[90vh] overflow-hidden"
      style={{ minHeight: "calc(90vh)" }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-tea-shop.dim_1200x600.jpg')",
        }}
      />
      {/* Lighter warm overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.92 0.025 72 / 0.72) 0%, oklch(0.88 0.03 70 / 0.82) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Ornamental line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto mb-8 h-px w-24"
          style={{ background: "oklch(0.54 0.13 72)" }}
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="font-body mb-4 text-xs font-semibold uppercase tracking-[0.3em] tea-gold"
        >
          Est. 1984 · Jaipur, India
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="font-display mb-6 text-5xl font-bold leading-tight md:text-7xl"
          style={{ color: "oklch(0.16 0.04 42)" }}
        >
          Find Your
          <span
            className="block italic"
            style={{ color: "oklch(0.48 0.14 68)" }}
          >
            Perfect Cup
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="font-body mx-auto mb-10 max-w-xl text-lg font-light leading-relaxed"
          style={{ color: "oklch(0.25 0.04 42 / 0.85)" }}
        >
          Purveyors of India's finest teas since 1984. Three generations of
          passion, one enduring promise: the perfect cup.
        </motion.p>

        <motion.a
          href="#teas"
          data-ocid="hero.primary_button"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-block px-10 py-4 font-body text-sm font-semibold uppercase tracking-widest shadow-tea-lg transition-all duration-200"
          style={{
            background: "oklch(0.54 0.13 72)",
            color: "oklch(0.98 0.006 78)",
          }}
        >
          Explore Our Teas
        </motion.a>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
          className="mx-auto mt-8 h-px w-24"
          style={{ background: "oklch(0.54 0.13 72 / 0.5)" }}
        />
      </div>
    </section>
  );
}
