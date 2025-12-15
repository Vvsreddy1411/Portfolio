import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#cases" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all
        ${scrolled
          ? "bg-gray-900/80 backdrop-blur border-b border-gray-800 shadow-lg"
          : "bg-gray-900/60 backdrop-blur border-b border-gray-800"}`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#top" className="text-lg font-semibold tracking-wide">
          Case<span className="text-cyan-400">book</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative hover:text-white transition
                         after:absolute after:-bottom-1 after:left-0
                         after:h-[2px] after:w-0 after:bg-cyan-400
                         hover:after:w-full after:transition-all"
            >
              {link.name}
            </a>
          ))}

          {/* CTA */}
          <a
            href="#contact"
            className="ml-4 px-4 py-2 rounded-md
                       bg-cyan-500 text-black text-sm font-medium
                       hover:bg-cyan-400 transition"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-300 hover:text-white transition"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-gray-900/95 backdrop-blur border-t border-gray-800"
          >
            <div className="px-6 py-6 flex flex-col gap-4 text-gray-300">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm hover:text-cyan-400 transition"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-4 px-4 py-2 rounded-md
                           bg-cyan-500 text-black text-sm font-medium
                           text-center hover:bg-cyan-400 transition"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
