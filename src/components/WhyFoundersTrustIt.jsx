import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

export const WhyFoundersTrustIt = () => {
  const reduce = useReducedMotion();

  const benefits = [
    {
      claim: "No more pre-money / post-money mix-ups",
      proof: "every figure recomputes from one source",
    },
    {
      claim: "See the option pool dilution that spreadsheets hide",
      proof: "ESOP impact shown on your slice",
    },
    {
      claim: "Edit terms live across the table",
      proof: "zero lag, no broken cell references",
    },
    {
      claim: "Walk out with a shareable summary",
      proof: "export the model as a term-sheet PDF",
    },
  ];

  return (
    <section 
      data-section="Why founders trust it"
      className="relative bg-surface py-24 lg:py-40"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section index */}
        <motion.div
          className="absolute left-6 lg:left-12 top-24 font-mono text-xs text-muted tabular-nums"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          03
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-6">
            WHY IT HOLDS UP
          </p>

          <h2 className="font-display font-medium text-fluid-2xl mb-16 max-w-3xl">
            Built to survive a negotiation, not a demo.
          </h2>

          {/* Benefits list */}
          <div className="space-y-0">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                className="border-b border-border py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12"
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: EASE }}
              >
                {/* Left: claim with tick */}
                <div className="flex items-start gap-4">
                  <Check size={20} className="text-accent mt-1 shrink-0" strokeWidth={2.5} />
                  <p className="font-display font-medium text-fluid-lg">
                    {benefit.claim}
                  </p>
                </div>

                {/* Right: proof */}
                <div className="lg:text-right">
                  <p className="font-mono text-[13px] text-muted">
                    {benefit.proof}
                  </p>
                </div>
              </motion.div>
            ))}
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
