import { motion, useReducedMotion } from "framer-motion";
import { Button } from "./Button";

const EASE = [0.22, 1, 0.36, 1];

export const HowTheMathWorks = () => {
  const reduce = useReducedMotion();

  const steps = [
    {
      index: "01",
      title: "Post-Money = Pre-Money + Investment",
      explanation: "The post-money valuation is simply your pre-money valuation plus the new investment. This is the company's total worth immediately after the round closes.",
    },
    {
      index: "02",
      title: "Investor Share % = (Investment / Post-Money) × 100",
      explanation: "The investor's ownership percentage is calculated by dividing their investment by the post-money valuation, then multiplying by 100.",
    },
    {
      index: "03",
      title: "Founder Ownership % = 100% - Investor% - ESOP%",
      explanation: "Carve the option pool pre-round and the dilution lands on founders, not investors. This is the math founders most often get wrong.",
    },
  ];

  const handleScroll = (sectionName) => {
    const element = document.querySelector(`[data-section="${sectionName}"]`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      data-section="How the math works"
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
          02
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-6">
            THE MATH
          </p>

          <h2 className="font-display font-medium text-fluid-2xl mb-4 max-w-3xl">
            Three numbers decide how much you keep.
          </h2>

          <p className="text-fluid-lg text-muted mb-16 max-w-measure">
            Pre-money sets the price. Post-money sets the share. The pool comes out of your slice — not theirs.
          </p>

          {/* Steps */}
          <div className="grid grid-cols-1 gap-12 lg:gap-16">
            {steps.map((step, i) => (
              <motion.div
                key={step.index}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: EASE }}
              >
                {/* Left: explanation */}
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-4">
                    STEP {step.index}
                  </p>
                  <p className="text-fluid-base leading-relaxed max-w-measure">
                    {step.explanation}
                  </p>
                </div>

                {/* Right: equation */}
                <div className="bg-bg border border-border p-6 lg:p-8 flex items-center justify-center" style={{ borderRadius: "2px" }}>
                  <p className="font-mono text-2xl lg:text-3xl text-text">
                    {step.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-16"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Button variant="secondary" onClick={() => handleScroll("The Worksheet")}>
              Open the worksheet
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Transition to next - hard cut */}
    </section>
  );
};
