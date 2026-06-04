import { motion, useReducedMotion } from "framer-motion";
import { useState, useEffect } from "react";
import { Button } from "./Button";
import { Menu, X } from "lucide-react";

export const Navigation = () => {
  const reduce = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("The Worksheet");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    "The Worksheet",
    "How the math works",
    "Founders using it",
    "Pricing"
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 120);
      
      // Detect active section
      const sections = document.querySelectorAll("section[data-section]");
      let current = "The Worksheet";
      
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom > 150) {
          current = section.getAttribute("data-section");
        }
      });
      
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionName) => {
    const element = document.querySelector(`[data-section="${sectionName}"]`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-surface border-b border-border" : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection("The Worksheet")}
            className="group relative font-display font-medium text-lg tracking-tight"
          >
            EquityScale
            <motion.span
              className="absolute bottom-0 left-0 h-[1px] bg-accent"
              initial={{ width: "30px" }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.2 }}
            />
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollToSection(link)}
                className="relative font-mono text-xs uppercase tracking-[0.18em] text-muted hover:text-text transition-colors"
              >
                {activeSection === link && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute -left-3 top-1/2 -translate-y-1/2 w-[6px] h-[6px] rounded-full bg-accent"
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
                {link}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <Button 
              variant="primary"
              onClick={() => scrollToSection("The Gate")}
              className="text-sm"
            >
              Download Term Sheet Summary
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-text"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        className="md:hidden fixed top-0 left-0 right-0 z-40 bg-surface border-b border-border"
        initial={{ height: 0, opacity: 0 }}
        animate={{
          height: mobileMenuOpen ? "auto" : 0,
          opacity: mobileMenuOpen ? 1 : 0,
        }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        style={{ overflow: "hidden", paddingTop: "72px" }}
      >
        <div className="px-6 py-8 flex flex-col gap-0">
          {navLinks.map((link, index) => (
            <button
              key={link}
              onClick={() => scrollToSection(link)}
              className="relative py-4 border-b border-border last:border-b-0 text-left font-mono text-xs uppercase tracking-[0.18em] text-muted hover:text-text transition-colors"
            >
              {activeSection === link && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-accent" />
              )}
              <span className={activeSection === link ? "ml-4" : ""}>{link}</span>
            </button>
          ))}
          <div className="mt-6">
            <Button 
              variant="primary"
              onClick={() => scrollToSection("The Gate")}
              className="w-full text-sm"
            >
              Download Term Sheet Summary
            </Button>
          </div>
        </div>
      </motion.div>
    </>
  );
};
