import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { HiOutlineSun, HiOutlineMoon, HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";
import Container from "../ui/Container";
import Logo from "../ui/Logo";
import { useTheme } from "../../hooks/useTheme";
import { NAV_LINKS, BRAND } from "../../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-indigo-500 origin-left"
        style={{ scaleX: scrollYProgress }}
      />
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-paper-100/80 dark:bg-ink-900/75 backdrop-blur-xl border-b border-mist-100 dark:border-white/[0.06]"
            : "py-5 bg-transparent"
        }`}
      >
        <Container className="flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 group">
            <Logo className="h-8 w-8 transition-transform duration-300 group-hover:rotate-[8deg]" />
            <span className="font-display font-semibold text-lg text-ink-900 dark:text-paper-50">
              {BRAND.name}
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-mist-500 dark:text-mist-300 hover:text-ink-900 dark:hover:text-paper-50 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="grid h-9 w-9 place-items-center rounded-full border border-mist-100 dark:border-white/10 text-mist-500 dark:text-mist-300 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"
            >
              {theme === "dark" ? <HiOutlineSun className="h-[18px] w-[18px]" /> : <HiOutlineMoon className="h-[18px] w-[18px]" />}
            </button>
            <a href="#contact" className="btn-primary !px-5 !py-2.5 text-[13px]">
              Book a Call
            </a>
          </div>

          <button
            className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-mist-100 dark:border-white/10 text-ink-900 dark:text-paper-50"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <HiOutlineXMark className="h-5 w-5" /> : <HiOutlineBars3 className="h-5 w-5" />}
          </button>
        </Container>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[64px] inset-x-0 z-40 lg:hidden bg-paper-100/95 dark:bg-ink-900/95 backdrop-blur-xl border-b border-mist-100 dark:border-white/[0.06] overflow-hidden"
          >
            <Container className="flex flex-col gap-1 py-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-base font-medium text-ink-900 dark:text-paper-50 border-b border-mist-100 dark:border-white/[0.06] last:border-0"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center justify-between pt-5">
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 text-sm font-medium text-mist-500 dark:text-mist-300"
                >
                  {theme === "dark" ? <HiOutlineSun className="h-[18px] w-[18px]" /> : <HiOutlineMoon className="h-[18px] w-[18px]" />}
                  {theme === "dark" ? "Light mode" : "Dark mode"}
                </button>
                <a href="#contact" onClick={() => setMobileOpen(false)} className="btn-primary !px-5 !py-2.5 text-[13px]">
                  Book a Call
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
