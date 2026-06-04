import { motion, useReducedMotion } from "framer-motion";
import { Button } from "./Button";

const EASE = [0.22, 1, 0.36, 1];

export const Colophon = () => {
  const reduce = useReducedMotion();

  const handleScroll = (sectionName) => {
    const element = document.querySelector(`[data-section="${sectionName}"]`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const links = [
    "The Worksheet",
    "How the math works",
    "Founders using it",
    "Pricing",
    "Contact",
  ];

  return (
    <footer
      data-section="Colophon"
      className="relative bg-bg py-24 lg:py-32 overflow-hidden"
    >

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Featured colophon imagery */}
        <motion.div
          className="mb-12 lg:mb-16"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <img
            src="/images/colophon.svg"
            alt="The oversized 'EquityScale' wordmark set large and cropped at the baseline — a typographic sign-off, not a link dump."
            className="w-full max-w-4xl mx-auto"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr] gap-12 lg:gap-16 mb-16">
          {/* Left: oversized wordmark */}
          <motion.div
            className="relative overflow-hidden"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <h2 className="font-display font-medium text-text relative" style={{ fontSize: "clamp(3rem, 10vw, 7rem)", lineHeight: 0.9, letterSpacing: "-0.03em" }}>
              EquityScale
              <motion.span
                className="absolute bottom-0 left-0 h-[2px] bg-accent"
                initial={{ width: "80px" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
              />
            </h2>
            <p className="font-display font-medium text-fluid-lg text-muted mt-8 max-w-lg">
              Model the round before you sign it.
            </p>
          </motion.div>

          {/* Center: nav links */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6, ease: EASE }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-6">
              Navigate
            </p>
            <nav className="flex flex-col gap-3">
              {links.map((link, i) => (
                <motion.button
                  key={link}
                  onClick={() => handleScroll(link)}
                  className="font-mono text-xs uppercase tracking-[0.18em] text-muted hover:text-text transition-colors text-left group relative w-fit"
                  initial={reduce ? false : { opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.04, duration: 0.5, ease: EASE }}
                >
                  <span className="relative">
                    {link}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-200" />
                  </span>
                </motion.button>
              ))}
            </nav>
          </motion.div>

          {/* Right: CTA */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-6">
              Start
            </p>
            <Button variant="secondary" onClick={() => handleScroll("The Worksheet")}>
              Open the worksheet
            </Button>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          className="pt-8 border-t border-border flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6, ease: EASE }}
        >
          <p className="font-mono text-xs text-muted">
            MODEL v1.0 — built for founders, not auditors.
          </p>
          <p className="font-body text-xs text-muted">
            © EquityScale. Not investment advice.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};
