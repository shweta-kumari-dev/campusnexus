import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlinePlayCircle, HiArrowRight, HiOutlineCalendarDays } from "react-icons/hi2";
import Container from "../ui/Container";
import LaptopFrame from "../ui/LaptopFrame";
import PhoneFrame from "../ui/PhoneFrame";
import { AdminDashboardScreen, StudentDashboardScreen } from "../ui/DashboardMockups";
import { TRUST_BADGES } from "../../data/content";

const PINGS = [
  { label: "ATTENDANCE_SYNC", time: "0.21s" },
  { label: "JWT_VERIFY", time: "0.03s" },
  { label: "PDF_REPORT_GEN", time: "0.84s" },
  { label: "CLOUDINARY_UPLOAD", time: "0.47s" },
  { label: "MARKS_COMMIT", time: "0.12s" },
  { label: "FEE_VERIFY", time: "0.09s" },
];

function SystemStatusStrip() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % PINGS.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-mist-100 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] backdrop-blur-md px-4 py-2 font-mono text-[11px] text-mist-500 dark:text-mist-300">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full rounded-full bg-mint-400 animate-pulse-ring" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-mint-500" />
      </span>
      <span className="text-mint-600 dark:text-mint-400">LIVE</span>
      <span className="text-mist-300 dark:text-ink-600">/</span>
      <motion.span
        key={index}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {PINGS[index].label}
        <span className="text-mist-300 dark:text-mist-500"> · ok · {PINGS[index].time}</span>
      </motion.span>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden">
      {/* Background grid + glow */}
      <div className="absolute inset-0 -z-10 bg-grid-pattern-light dark:bg-grid-pattern [background-size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[640px] bg-radial-fade opacity-70 dark:opacity-50" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 -z-10 h-[480px] w-[900px] rounded-full bg-indigo-500/20 blur-[120px]" />

      <Container>
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <SystemStatusStrip />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-4xl font-display font-semibold text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl tracking-tight text-ink-900 dark:text-paper-50"
          >
            Run your entire campus
            <br />
            from <span className="text-indigo-500">one platform.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-2xl text-lg text-mist-500 dark:text-mist-300 leading-relaxed"
          >
            Veltra replaces spreadsheets, registers and group chats with a single
            role-based system for admissions, attendance, grading and reporting —
            already running inside a real engineering college.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <a href="#contact" className="btn-primary">
              <HiOutlineCalendarDays className="h-4 w-4" /> Book a Call
            </a>
            <a href="#screens" className="btn-secondary">
              <HiOutlinePlayCircle className="h-4 w-4" /> Watch the Product
            </a>
            <a href="#modules" className="btn-ghost px-2">
              Explore Features <HiArrowRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {TRUST_BADGES.slice(0, 4).map((b) => (
              <span key={b} className="text-xs font-medium text-mist-400 dark:text-mist-500">
                {b}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Device showcase */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-20 sm:mt-24"
        >
          <div className="absolute inset-x-0 -bottom-10 h-40 bg-gradient-to-t from-paper-100 dark:from-ink-900 to-transparent z-10 pointer-events-none" />

          <div className="relative mx-auto max-w-3xl">
            <LaptopFrame>
              <AdminDashboardScreen />
            </LaptopFrame>

            <motion.div
              className="absolute -right-6 sm:-right-16 bottom-0 w-[120px] sm:w-[160px] animate-float"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              <PhoneFrame>
                <StudentDashboardScreen />
              </PhoneFrame>
            </motion.div>

            <motion.div
              className="absolute -left-4 sm:-left-10 top-10 hidden sm:block"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.05 }}
            >
              <div className="glass-panel rounded-xl px-4 py-3 shadow-glow-lg animate-float-delay">
                <div className="font-mono text-[10px] text-mist-400 dark:text-mist-300">PDF_REPORT.pdf</div>
                <div className="mt-1 text-xs font-medium text-ink-900 dark:text-paper-50">
                  Generated in 0.84s
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
