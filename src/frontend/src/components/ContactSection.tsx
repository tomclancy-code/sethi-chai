import { Clock, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";

export function ContactSection() {
  return (
    <section
      id="contact"
      data-ocid="contact.section"
      className="section-warm py-24 px-6"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="font-body mb-4 text-xs font-semibold uppercase tracking-[0.3em] tea-gold">
            Find Us
          </p>
          <h2 className="font-display mb-6 text-4xl font-bold text-foreground md:text-5xl">
            Contact
          </h2>
          <div
            className="mx-auto h-px w-16"
            style={{ background: "oklch(0.54 0.13 72)" }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid gap-8 md:grid-cols-3"
        >
          {/* Address */}
          <div
            className="flex flex-col items-center border p-8 text-center"
            style={{
              background: "oklch(0.99 0.006 78)",
              borderColor: "oklch(0.84 0.022 74 / 0.6)",
            }}
          >
            <div
              className="mb-5 flex h-14 w-14 items-center justify-center border"
              style={{ borderColor: "oklch(0.54 0.13 72 / 0.4)" }}
            >
              <MapPin size={24} className="tea-gold" />
            </div>
            <h3 className="font-display mb-3 text-lg font-semibold text-foreground">
              Address
            </h3>
            <p className="font-body text-sm leading-relaxed text-foreground/65">
              SB-107, Sethi House,
              <br />
              Opposite Nagar Nigam
            </p>
          </div>

          {/* Hours */}
          <div
            className="flex flex-col items-center border p-8 text-center"
            style={{
              background: "oklch(0.99 0.006 78)",
              borderColor: "oklch(0.84 0.022 74 / 0.6)",
            }}
          >
            <div
              className="mb-5 flex h-14 w-14 items-center justify-center border"
              style={{ borderColor: "oklch(0.54 0.13 72 / 0.4)" }}
            >
              <Clock size={24} className="tea-gold" />
            </div>
            <h3 className="font-display mb-3 text-lg font-semibold text-foreground">
              Store Hours
            </h3>
            <p className="font-body text-sm leading-relaxed text-foreground/65">
              Mon – Sat: 12pm – 9pm
              <br />
              <span className="tea-gold font-semibold">Sunday: Closed</span>
            </p>
          </div>

          {/* Phone */}
          <div
            className="flex flex-col items-center border p-8 text-center"
            style={{
              background: "oklch(0.99 0.006 78)",
              borderColor: "oklch(0.84 0.022 74 / 0.6)",
            }}
          >
            <div
              className="mb-5 flex h-14 w-14 items-center justify-center border"
              style={{ borderColor: "oklch(0.54 0.13 72 / 0.4)" }}
            >
              <Phone size={24} className="tea-gold" />
            </div>
            <h3 className="font-display mb-3 text-lg font-semibold text-foreground">
              Phone
            </h3>
            <div className="flex flex-col gap-1">
              <a
                href="tel:9314235626"
                className="font-body text-sm text-foreground/65 hover:text-tea-gold transition-colors"
              >
                93142 35626
              </a>
              <a
                href="tel:9314735626"
                className="font-body text-sm text-foreground/65 hover:text-tea-gold transition-colors"
              >
                93147 35626
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
