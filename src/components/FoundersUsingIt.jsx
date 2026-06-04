import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { useRef } from "react";

const EASE = [0.22, 1, 0.36, 1];

export const FoundersUsingIt = () => {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const quoteY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  const badges = [
    "Used by 4,000+ founders",
    "Modeled $1.2B in rounds",
    "Trusted by 30+ accelerators",
  ];

  return (
    <section
      ref={sectionRef}
      data-section="Founders using it"
      className="relative bg-bg py-32 lg:py-48 overflow-hidden"
    >

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Section index */}
        <motion.div
          className="absolute left-6 lg:left-12 top-32 font-mono text-xs text-muted tabular-nums"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          04
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-16">
            PROOF
          </p>

          {/* Pull quote - with featured image */}
          <motion.div
            className="mb-12 lg:mb-16"
            initial={reduce ? false : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <img
              src="/images/founders-using-it.svg"
              alt="The single large pull-quote — one testimonial, set big, beats a wall of small cards for trust."
              className="w-full max-w-4xl mx-auto"
            />
          </motion.div>

          <div className="relative max-w-5xl mx-auto">
            {/* Oversized quotation mark */}
            <motion.div
              className="absolute -left-6 lg:-left-12 top-0 text-border font-display text-[8rem] lg:text-[12rem] leading-none select-none pointer-events-none overflow-hidden"
              style={{ y: reduce ? 0 : quoteY }}
            >
              "
            </motion.div>

            {/* Quote text */}
            <motion.blockquote
              className="relative z-10 font-body text-fluid-xl lg:text-[clamp(1.6rem,3.5vw,2.6rem)] leading-relaxed max-w-[50ch] mb-12"
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ delay: 0.2, duration: 0.7, ease: EASE }}
            >
              I caught a 7-point dilution from a pre-round pool five minutes before the call. That alone paid for the seat.
            </motion.blockquote>

            {/* Attribution */}
            <motion.p
              className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-16"
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              M. Okafor, Co-founder, Series Seed
            </motion.p>

            {/* Social proof badges */}
            <motion.div
              className="flex flex-col lg:flex-row gap-6 lg:gap-12"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6, ease: EASE }}
            >
              {badges.map((badge, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3 pb-4 lg:pb-0 border-b lg:border-b-0 lg:border-r border-border last:border-0 lg:pr-12"
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.05, duration: 0.5, ease: EASE }}
                >
                  <Check size={16} className="text-accent shrink-0" strokeWidth={2.5} />
                  <span className="font-mono text-xs text-muted">
                    {badge}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Transition hairline */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[1px] bg-border origin-left"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE }}
      />
    </section>
  );
};
