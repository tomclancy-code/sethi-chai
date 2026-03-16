import { Phone, Store } from "lucide-react";
import { motion } from "motion/react";

export function OrderSection() {
  return (
    <section
      id="order"
      data-ocid="order.section"
      className="section-dark py-24 px-6"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="font-body mb-4 text-xs font-semibold uppercase tracking-[0.3em] tea-gold">
            Get Your Tea
          </p>
          <h2 className="font-display mb-6 text-4xl font-bold text-foreground md:text-5xl">
            How to Order
          </h2>
          <div
            className="mx-auto mb-6 h-px w-16"
            style={{ background: "oklch(0.54 0.13 72)" }}
          />
          <p className="font-body mx-auto max-w-xl text-base font-light leading-relaxed text-foreground/65">
            Ready to bring the finest teas home? Choose the way that works best
            for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Amazon card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0 }}
            className="flex flex-col items-center border p-8 text-center transition-all duration-300 hover:shadow-tea-lg"
            style={{
              background: "oklch(0.99 0.006 78)",
              borderColor: "oklch(0.84 0.022 74 / 0.6)",
            }}
          >
            <div className="mb-6 flex h-16 items-center justify-center">
              <img
                src="/assets/generated/amazon-logo-transparent.dim_200x60.png"
                alt="Amazon"
                className="h-12 object-contain"
              />
            </div>
            <h3 className="font-display mb-3 text-xl font-semibold text-foreground">
              Shop on Amazon
            </h3>
            <p className="font-body mb-8 flex-1 text-sm leading-relaxed text-foreground/65">
              Shop Sethi Chai online and get it delivered right to your door.
            </p>
            <a
              href="https://www.amazon.in/s?k=Sethi+Chai&ref=bl_dp_s_web_0"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="offers.primary_button"
              className="w-full py-3 font-body text-sm font-semibold uppercase tracking-widest text-center transition-all duration-200 hover:opacity-90"
              style={{
                background: "oklch(0.54 0.13 72)",
                color: "oklch(0.98 0.006 78)",
              }}
            >
              Order on Amazon
            </a>
          </motion.div>

          {/* Visit store card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col items-center border p-8 text-center transition-all duration-300 hover:shadow-tea-lg"
            style={{
              background: "oklch(0.99 0.006 78)",
              borderColor: "oklch(0.84 0.022 74 / 0.6)",
            }}
          >
            <div
              className="mb-6 flex h-16 w-16 items-center justify-center border"
              style={{ borderColor: "oklch(0.54 0.13 72 / 0.4)" }}
            >
              <Store size={28} className="tea-gold" />
            </div>
            <h3 className="font-display mb-3 text-xl font-semibold text-foreground">
              Visit Our Shop
            </h3>
            <p className="font-body mb-8 flex-1 text-sm leading-relaxed text-foreground/65">
              Come in person and explore our full range of teas at the store.
            </p>
            <a
              href="#contact"
              data-ocid="offers.secondary_button"
              className="w-full border py-3 font-body text-sm font-semibold uppercase tracking-widest text-center transition-all duration-200"
              style={{
                borderColor: "oklch(0.54 0.13 72)",
                color: "oklch(0.54 0.13 72)",
              }}
            >
              Get Directions
            </a>
          </motion.div>

          {/* Call us card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center border p-8 text-center transition-all duration-300 hover:shadow-tea-lg"
            style={{
              background: "oklch(0.99 0.006 78)",
              borderColor: "oklch(0.84 0.022 74 / 0.6)",
            }}
          >
            <div
              className="mb-6 flex h-16 w-16 items-center justify-center border"
              style={{ borderColor: "oklch(0.54 0.13 72 / 0.4)" }}
            >
              <Phone size={28} className="tea-gold" />
            </div>
            <h3 className="font-display mb-3 text-xl font-semibold text-foreground">
              Call Us
            </h3>
            <p className="font-body mb-6 text-sm leading-relaxed text-foreground/65">
              Call us to place an order or ask about availability.
            </p>
            <div className="flex w-full flex-col gap-3">
              <a
                href="tel:9314235626"
                data-ocid="order.phone.link.1"
                className="w-full border py-3 font-body text-sm font-semibold tracking-wider transition-colors"
                style={{
                  borderColor: "oklch(0.54 0.13 72)",
                  color: "oklch(0.54 0.13 72)",
                }}
              >
                93142 35626
              </a>
              <a
                href="tel:9314735626"
                data-ocid="order.phone.link.2"
                className="w-full border py-3 font-body text-sm font-semibold tracking-wider transition-colors"
                style={{
                  borderColor: "oklch(0.54 0.13 72 / 0.5)",
                  color: "oklch(0.54 0.13 72 / 0.8)",
                }}
              >
                93147 35626
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
