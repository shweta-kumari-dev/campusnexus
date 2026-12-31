import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineCheck } from "react-icons/hi2";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { PORTALS, MODULE_GROUPS } from "../../data/content";

const COLOR_MAP = {
  indigo: { text: "text-indigo-500 dark:text-indigo-300", bg: "bg-indigo-500", soft: "bg-indigo-500/10", border: "border-indigo-400/30" },
  mint: { text: "text-mint-600 dark:text-mint-400", bg: "bg-mint-500", soft: "bg-mint-500/10", border: "border-mint-400/30" },
  amber: { text: "text-amber-500 dark:text-amber-400", bg: "bg-amber-400", soft: "bg-amber-400/10", border: "border-amber-400/30" },
};

function PortalShowcase() {
  const [active, setActive] = useState(PORTALS[0].id);
  const portal = PORTALS.find((p) => p.id === active);
  const colors = COLOR_MAP[portal.color];

  return (
    <div className="mt-16">
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {PORTALS.map((p) => {
          const c = COLOR_MAP[p.color];
          const isActive = p.id === active;
          return (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                isActive ? "text-white" : "text-mist-500 dark:text-mist-300 hover:text-ink-900 dark:hover:text-paper-50"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="portal-pill"
                  className={`absolute inset-0 rounded-full ${c.bg}`}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{p.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="grid lg:grid-cols-[1fr_1.1fr] gap-10 items-center"
        >
          <div>
            <span className={`eyebrow ${colors.text}`}>{portal.label}</span>
            <p className="mt-4 text-xl sm:text-2xl font-display font-medium text-ink-900 dark:text-paper-50 leading-snug">
              {portal.description}
            </p>
          </div>

          <div className={`rounded-2xl border ${colors.border} ${colors.soft} p-6 sm:p-8`}>
            <div className="grid sm:grid-cols-2 gap-3">
              {portal.features.map((f) => (
                <div key={f} className="flex items-start gap-2.5">
                  <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${colors.bg}`}>
                    <HiOutlineCheck className="h-3 w-3 text-white" />
                  </span>
                  <span className="text-sm text-ink-800 dark:text-paper-200">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ModuleGrid() {
  return (
    <div className="mt-24 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {MODULE_GROUPS.map((g, i) => (
        <motion.div
          key={g.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
          className="group relative rounded-2xl border border-mist-100 dark:border-white/[0.07] bg-white dark:bg-white/[0.025] p-6 transition-all duration-300 hover:border-indigo-400/40 hover:shadow-glow"
        >
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-ink-900 dark:bg-white/[0.06] text-paper-50">
            <g.icon className="h-5 w-5" />
          </div>
          <h4 className="mt-4 font-display font-semibold text-ink-900 dark:text-paper-50">{g.title}</h4>
          <ul className="mt-3 space-y-1.5">
            {g.items.map((item) => (
              <li key={item} className="text-sm text-mist-500 dark:text-mist-300 flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-mist-300 dark:bg-mist-500 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}

export default function Modules() {
  return (
    <section id="modules" className="section">
      <Container>
        <SectionHeading
          eyebrow="Inside the Platform"
          title="Three portals. One source of truth."
          description="Every role gets exactly the tools it needs — nothing more, nothing hidden behind a settings menu they'll never find."
        />
        <PortalShowcase />
        <ModuleGrid />
      </Container>
    </section>
  );
}
