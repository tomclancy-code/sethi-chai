import { motion } from "motion/react";

const paragraphs = [
  "It was our grandfather who first walked through the gates of a Darjeeling tea estate, enchanted by the delicate first flush leaves. He carried that passion back home and opened our tea shop — a modest shop with an immodest dream: to bring the finest teas of India to every household.",
  "For over 40 years, every single leaf that enters our store has been selected by hand. That tradition will never change.",
];

export function AboutSection() {
  return (
    <section
      id="about"
      data-ocid="about.section"
      className="section-warm py-24 px-6"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          {/* Badge */}
          <span
            className="inline-block mb-6 px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.25em] border"
            style={{
              color: "oklch(0.54 0.13 72)",
              borderColor: "oklch(0.54 0.13 72 / 0.4)",
            }}
          >
            Our Story
          </span>

          <h2 className="font-display mb-10 text-3xl font-semibold italic leading-relaxed text-foreground md:text-4xl">
            From the mist-covered gardens of Darjeeling to the verdant valleys
            of Assam — every leaf we carry tells a story of heritage, care, and
            the perfect cup.
          </h2>

          <div
            className="mx-auto mb-12 h-px w-16"
            style={{ background: "oklch(0.54 0.13 72)" }}
          />
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {paragraphs.map((text, i) => (
            <motion.p
              key={text.slice(0, 20)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="font-body text-base font-light leading-relaxed text-foreground/70"
            >
              {text}
            </motion.p>
          ))}
        </div>

        {/* Est badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex justify-center"
        >
          <div
            className="flex flex-col items-center justify-center w-28 h-28 border-2"
            style={{ borderColor: "oklch(0.54 0.13 72 / 0.5)" }}
          >
            <span className="font-body text-[10px] uppercase tracking-[0.2em] tea-gold">
              Est.
            </span>
            <span className="font-display text-3xl font-bold tea-gold">
              1984
            </span>
            <span className="font-body text-[10px] uppercase tracking-[0.15em] text-foreground/50">
              Jaipur
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
