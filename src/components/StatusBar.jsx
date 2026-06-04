import { motion, useReducedMotion } from "framer-motion";
import { useState, useEffect } from "react";

export const StatusBar = () => {
  const reduce = useReducedMotion();
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      setTime(`${hours}:${minutes}:${seconds}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="fixed bottom-0 left-0 z-40 bg-bg/90 backdrop-blur border-t border-r border-border px-4 py-2 font-mono text-[10px] text-muted uppercase tracking-[0.18em] flex items-center gap-4"
      style={{ borderTopRightRadius: "2px" }}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
    >
      <span className="tabular-nums">{time}</span>
      <span className="text-border">|</span>
      <span>MODEL v1.0</span>
    </motion.div>
  );
};
