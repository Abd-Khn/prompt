import { motion, useReducedMotion } from "framer-motion";
import { useState, useRef, useEffect } from "react";

export const Button = ({ 
  children, 
  variant = "primary", 
  onClick, 
  className = "",
  type = "button"
}) => {
  const reduce = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isNear, setIsNear] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (reduce || variant !== "primary") return;
    
    const handleMouseMove = (e) => {
      if (!buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.sqrt(
        Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
      );
      
      if (distance < 40) {
        setIsNear(true);
        const offsetX = (e.clientX - centerX) * 0.15;
        const offsetY = (e.clientY - centerY) * 0.15;
        setMousePos({ x: offsetX, y: offsetY });
      } else {
        setIsNear(false);
        setMousePos({ x: 0, y: 0 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [reduce, variant]);

  const baseStyles = "relative overflow-hidden font-display font-medium tracking-tight transition-all duration-180";
  
  if (variant === "primary") {
    return (
      <motion.button
        ref={buttonRef}
        type={type}
        onClick={onClick}
        className={`${baseStyles} bg-accent text-bg px-[14px] py-[22px] ${className}`}
        style={{ 
          borderRadius: "2px",
          x: isNear && !reduce ? mousePos.x : 0,
          y: isNear && !reduce ? mousePos.y : 0,
        }}
        whileTap={reduce ? {} : { scale: 0.98, y: 2 }}
        transition={{ duration: 0.18 }}
      >
        <span className="relative z-10 flex items-center gap-2 group">
          <span className="transition-transform duration-180 group-hover:translate-x-1">
            {children}
          </span>
          <motion.span
            className="opacity-0 group-hover:opacity-100 -ml-2 transition-all duration-180"
            initial={{ x: -8 }}
            whileHover={{ x: 0 }}
          >
            →
          </motion.span>
        </span>
        <motion.div
          className="absolute inset-0 bg-[#5CB881] origin-left"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.18 }}
          style={{ transformOrigin: "left" }}
        />
      </motion.button>
    );
  }

  // Secondary (ghost)
  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`${baseStyles} border border-border text-muted px-[14px] py-[22px] hover:border-text hover:text-text ${className}`}
      style={{ borderRadius: "2px" }}
      whileTap={reduce ? {} : { scale: 0.98 }}
    >
      {children}
    </motion.button>
  );
};
