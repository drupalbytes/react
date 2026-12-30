import React from "react";
import { BsArrowUp } from "react-icons/bs";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-cardBg border-t border-gray-800/80 py-6 relative overflow-hidden transition-colors duration-300">
      {/* Subtle Top Gradient Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 max-w-xl h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-70 pointer-events-none" />

      {/* Soft Ambient Glow */}
      <div className="footer-glow absolute -left-24 bottom-0 w-80 h-32 bg-purple-600/20 -skew-x-12 rounded-tr-[60px] z-0 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Bottom Row: Copyright | Back to Top */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm tracking-wide">
            © {new Date().getFullYear()}{" "}
            <span className="text-white font-semibold">Smith Ranjan</span>. All Rights Reserved.
          </p>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 text-xs font-medium text-gray-400 hover:text-primary bg-darkBg border border-gray-700/70 hover:border-primary/60 px-4 py-2 rounded-full transition-all duration-200"
          >
            Back to Top
            <BsArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;