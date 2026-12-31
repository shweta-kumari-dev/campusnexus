import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineLightBulb } from "react-icons/hi2";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { CASE_STUDY_PHASES, LESSONS_LEARNED } from "../../data/content";

export default function CaseStudy() {
  const [active, setActive] = useState(0);

  return (
    <section id="case-study" className="section">
      <Container>
        <SectionHeading
          eyebrow="Case Study"
          title="From paper registers to a production platform."
          description="How Veltra went from a problem statement to a system three real user groups depend on every day."
        />

        <div className="mt-16 grid lg:grid-cols-[280px_1fr] gap-10">
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2">
            {CASE_STUDY_PHASES.map((phase, i) => (
              <button
                key={phase.title}
                onClick={() => setActive(i)}
                className={`shrink-0 text-left rounded-xl px-4 py-3 transition-colors whitespace-nowrap lg:whitespace-normal ${
                  active === i
                    ? "bg-indigo-500 text-white"
                    : "text-mist-500 dark:text-mist-300 hover:bg-mist-100/60 dark:hover:bg-white/[0.04]"
                }`}
              >
                <span className="font-mono text-[11px] opacity-70 mr-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-semibold text-sm">{phase.title}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border border-mist-100 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-8 sm:p-10 shadow-card-light dark:shadow-card"
            >
              <span className="eyebrow">Phase {active + 1} of {CASE_STUDY_PHASES.length}</span>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-ink-900 dark:text-paper-50">
                {CASE_STUDY_PHASES[active].title}
              </h3>
              <p className="mt-4 text-base sm:text-lg text-mist-500 dark:text-mist-300 leading-relaxed">
                {CASE_STUDY_PHASES[active].description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-16 rounded-2xl bg-indigo-500/5 border border-indigo-400/20 p-8 sm:p-10">
          <div className="flex items-center gap-2.5 mb-6">
            <HiOutlineLightBulb className="h-5 w-5 text-indigo-500 dark:text-indigo-300" />
            <h4 className="font-display font-semibold text-lg text-ink-900 dark:text-paper-50">Lessons Learned</h4>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {LESSONS_LEARNED.map((l) => (
              <p key={l} className="text-sm text-mist-600 dark:text-mist-300 leading-relaxed pl-4 border-l-2 border-indigo-400/40">
                {l}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
