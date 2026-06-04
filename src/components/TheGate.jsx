import { motion, useReducedMotion } from "framer-motion";
import { Button } from "./Button";
import { useState } from "react";

const EASE = [0.22, 1, 0.36, 1];

export const TheGate = () => {
  const reduce = useReducedMotion();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // In production, this would send to an API
  };

  // Example model preview - in production this would pull from the actual worksheet state
  const modelPreview = {
    preMoney: "$8.0M",
    investment: "$2.0M",
    postMoney: "$10.0M",
    investorShare: "20.0%",
    founderOwnership: "65.0%",
    esop: "15.0%",
  };

  return (
    <section 
      data-section="The Gate"
      className="relative bg-surface py-32 lg:py-48"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section index */}
        <motion.div
          className="absolute left-6 lg:left-12 top-32 font-mono text-xs text-muted tabular-nums"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          05
        </motion.div>

        <motion.div
          className="max-w-[560px] mx-auto"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-6 text-center">
            TAKE IT WITH YOU
          </p>

          <h2 className="font-display font-medium text-fluid-2xl mb-4 text-center">
            Get your model as a term-sheet summary.
          </h2>

          <p className="text-fluid-base text-muted mb-12 text-center max-w-measure mx-auto">
            Enter your email and we'll send the one-page PDF of the round you just modeled.
          </p>

          {/* Model preview */}
          <motion.div
            className="bg-bg border border-border p-6 mb-8"
            style={{ borderRadius: "2px" }}
            initial={reduce ? false : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5, ease: EASE }}
          >
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-1">
                  Pre-Money
                </p>
                <p className="font-mono text-lg text-text tabular-nums">
                  {modelPreview.preMoney}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-1">
                  Investment
                </p>
                <p className="font-mono text-lg text-text tabular-nums">
                  {modelPreview.investment}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-1">
                  Post-Money
                </p>
                <p className="font-mono text-lg text-text tabular-nums">
                  {modelPreview.postMoney}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-1">
                  Investor Share
                </p>
                <p className="font-mono text-lg text-text tabular-nums">
                  {modelPreview.investorShare}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-1">
                  Founder Ownership
                </p>
                <p className="font-mono text-lg text-accent tabular-nums">
                  {modelPreview.founderOwnership}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-1">
                  ESOP
                </p>
                <p className="font-mono text-lg text-text tabular-nums">
                  {modelPreview.esop}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Email form */}
          {!submitted ? (
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-4"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6, ease: EASE }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="founder@startup.com"
                required
                className="w-full bg-bg border border-border focus:border-accent p-4 font-mono text-sm text-text placeholder:text-muted focus:outline-none transition-colors"
                style={{ borderRadius: "2px" }}
              />
              
              <Button variant="primary" type="submit" className="w-full">
                Download Term Sheet Summary
              </Button>

              <p className="font-mono text-xs text-muted text-center">
                No spam. One email, your model, done.
              </p>
            </motion.form>
          ) : (
            <motion.div
              className="bg-bg border border-accent p-6 text-center"
              style={{ borderRadius: "2px" }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <p className="font-mono text-sm text-accent mb-2">
                Sent — check your inbox
              </p>
              <p className="font-mono text-xs text-muted">
                Your term sheet summary is on its way to {email}
              </p>
            </motion.div>
          )}

          <motion.div
            className="mt-8 text-center"
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <button
              onClick={() => {
                const element = document.querySelector(`[data-section="The Worksheet"]`);
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="font-mono text-xs uppercase tracking-[0.18em] text-muted hover:text-text transition-colors"
            >
              Keep modeling
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
