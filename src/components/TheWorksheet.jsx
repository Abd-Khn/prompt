import { useState } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Button } from "./Button";

// Digit roll counter component
const AnimatedDigit = ({ value, suffix = "", reduce }) => {
  const spring = useSpring(value, { stiffness: 300, damping: 30 });
  const display = useTransform(spring, (latest) => {
    if (suffix === "%") {
      return latest.toFixed(1) + suffix;
    } else if (suffix === "$M") {
      return "$" + latest.toFixed(1) + "M";
    }
    return latest.toFixed(1);
  });

  if (reduce) {
    return <span>{value.toFixed(1)}{suffix}</span>;
  }

  return <motion.span>{display}</motion.span>;
};

export const TheWorksheet = () => {
  const reduce = useReducedMotion();
  const [preMoney, setPreMoney] = useState(8);
  const [investment, setInvestment] = useState(2);
  const [esop, setEsop] = useState(15);
  const [activeInput, setActiveInput] = useState(null);

  // Derived values
  const postMoney = preMoney + investment;
  const investorShare = (investment / postMoney) * 100;
  const founderOwnership = 100 - investorShare - esop;

  const handleScroll = (sectionName) => {
    const element = document.querySelector(`[data-section="${sectionName}"]`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      data-section="The Worksheet"
      className="relative min-h-screen bg-bg flex items-center pt-24 pb-12"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 w-full">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Eyebrow */}
          <motion.p 
            className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-6"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            LIVE MODEL — PRE-SEED ROUND
          </motion.p>

          {/* Headline */}
          <h1 className="font-display font-medium text-fluid-3xl mb-4 max-w-4xl">
            Model <span className="font-mono">the round</span> before you sign it.
          </h1>

          <p className="text-fluid-lg text-muted mb-12 max-w-2xl">
            Drag pre-money, investment, and option pool. Watch what you keep change in real time.
          </p>

          {/* Two-panel split */}
          <div className="grid grid-cols-1 lg:grid-cols-[42%_58%] gap-8 lg:gap-12">
            {/* LEFT PANEL - INPUTS */}
            <motion.div 
              className="bg-surface border border-border p-8"
              style={{ borderRadius: "2px" }}
              initial={reduce ? false : { opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-6">
                INPUTS
              </p>

              {/* Pre-Money */}
              <div className="mb-8">
                <label className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted block mb-3">
                  Pre-Money Valuation
                </label>
                <input
                  type="number"
                  value={preMoney}
                  onChange={(e) => setPreMoney(parseFloat(e.target.value) || 0)}
                  onFocus={() => setActiveInput("preMoney")}
                  onBlur={() => setActiveInput(null)}
                  className={`w-full bg-bg border ${
                    activeInput === "preMoney" ? "border-accent" : "border-border"
                  } p-3 font-mono text-2xl text-text focus:outline-none transition-colors`}
                  style={{ borderRadius: "2px" }}
                />
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="0.5"
                  value={preMoney}
                  onChange={(e) => {
                    setPreMoney(parseFloat(e.target.value));
                    setActiveInput("preMoney");
                  }}
                  onMouseUp={() => setActiveInput(null)}
                  onTouchEnd={() => setActiveInput(null)}
                  className="w-full mt-3 accent-accent"
                />
                <p className="font-mono text-xs text-muted mt-2">
                  <AnimatedDigit value={preMoney} suffix="$M" reduce={reduce} />
                </p>
              </div>

              {/* Investment */}
              <div className="mb-8">
                <label className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted block mb-3">
                  Investment Amount
                </label>
                <input
                  type="number"
                  value={investment}
                  onChange={(e) => setInvestment(parseFloat(e.target.value) || 0)}
                  onFocus={() => setActiveInput("investment")}
                  onBlur={() => setActiveInput(null)}
                  className={`w-full bg-bg border ${
                    activeInput === "investment" ? "border-accent" : "border-border"
                  } p-3 font-mono text-2xl text-text focus:outline-none transition-colors`}
                  style={{ borderRadius: "2px" }}
                />
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={investment}
                  onChange={(e) => {
                    setInvestment(parseFloat(e.target.value));
                    setActiveInput("investment");
                  }}
                  onMouseUp={() => setActiveInput(null)}
                  onTouchEnd={() => setActiveInput(null)}
                  className="w-full mt-3 accent-accent"
                />
                <p className="font-mono text-xs text-muted mt-2">
                  <AnimatedDigit value={investment} suffix="$M" reduce={reduce} />
                </p>
              </div>

              {/* ESOP */}
              <div>
                <label className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted block mb-3">
                  ESOP Pool (Pre-Round)
                </label>
                <input
                  type="number"
                  value={esop}
                  onChange={(e) => setEsop(parseFloat(e.target.value) || 0)}
                  onFocus={() => setActiveInput("esop")}
                  onBlur={() => setActiveInput(null)}
                  className={`w-full bg-bg border ${
                    activeInput === "esop" ? "border-accent" : "border-border"
                  } p-3 font-mono text-2xl text-text focus:outline-none transition-colors`}
                  style={{ borderRadius: "2px" }}
                />
                <input
                  type="range"
                  min="0"
                  max="25"
                  step="1"
                  value={esop}
                  onChange={(e) => {
                    setEsop(parseFloat(e.target.value));
                    setActiveInput("esop");
                  }}
                  onMouseUp={() => setActiveInput(null)}
                  onTouchEnd={() => setActiveInput(null)}
                  className="w-full mt-3 accent-accent"
                />
                <p className="font-mono text-xs text-muted mt-2">
                  <AnimatedDigit value={esop} suffix="%" reduce={reduce} />
                </p>
              </div>
            </motion.div>

            {/* RIGHT PANEL - OUTPUTS */}
            <motion.div
              className="bg-surface border border-border p-8 flex flex-col"
              style={{ borderRadius: "2px" }}
              initial={reduce ? false : { opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-6">
                OUTPUTS
              </p>

              {/* Post-Money */}
              <div className="mb-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted mb-2">
                  Post-Money Valuation
                </p>
                <p className="font-mono text-3xl text-text tabular-nums">
                  <AnimatedDigit value={postMoney} suffix="$M" reduce={reduce} />
                </p>
              </div>

              {/* Investor Share */}
              <div className="mb-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted mb-2">
                  Investor Share
                </p>
                <p className="font-mono text-3xl text-text tabular-nums">
                  <AnimatedDigit value={investorShare} suffix="%" reduce={reduce} />
                </p>
              </div>

              {/* Founder Ownership - DOMINANT */}
              <div className="mb-12 mt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted mb-2">
                  Founder Ownership
                </p>
                <p className="font-mono text-text tabular-nums" style={{ fontSize: "clamp(3.5rem, 9vw, 7rem)", lineHeight: 1 }}>
                  <AnimatedDigit value={founderOwnership} suffix="%" reduce={reduce} />
                </p>
              </div>

              {/* Distribution Bar */}
              <div className="mt-auto">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted mb-3">
                  DISTRIBUTION
                </p>
                <div className="flex h-12 w-full overflow-hidden" style={{ borderRadius: "2px" }}>
                  <motion.div
                    className="bg-accent flex items-center justify-center font-mono text-xs text-bg"
                    initial={{ width: "65%" }}
                    animate={{ width: `${founderOwnership}%` }}
                    transition={reduce ? {} : { type: "spring", stiffness: 300, damping: 30 }}
                  >
                    {founderOwnership > 15 && `Founders ${founderOwnership.toFixed(1)}%`}
                  </motion.div>
                  <motion.div
                    className="bg-accent-2 flex items-center justify-center font-mono text-xs text-text"
                    initial={{ width: "20%" }}
                    animate={{ width: `${investorShare}%` }}
                    transition={reduce ? {} : { type: "spring", stiffness: 300, damping: 30 }}
                  >
                    {investorShare > 10 && `Investors ${investorShare.toFixed(1)}%`}
                  </motion.div>
                  <motion.div
                    className="bg-muted flex items-center justify-center font-mono text-xs text-bg"
                    initial={{ width: "15%" }}
                    animate={{ width: `${esop}%` }}
                    transition={reduce ? {} : { type: "spring", stiffness: 300, damping: 30 }}
                  >
                    {esop > 8 && `ESOP ${esop.toFixed(1)}%`}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 mt-12"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button variant="primary" onClick={() => handleScroll("The Gate")}>
              Download Term Sheet Summary
            </Button>
            <Button variant="secondary" onClick={() => handleScroll("How the math works")}>
              How the math works
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Transition hairline */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[1px] bg-border origin-left"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </section>
  );
};
