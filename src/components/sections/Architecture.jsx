import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { ARCHITECTURE_LAYERS } from "../../data/content";

function FlowDot() {
  return (
    <motion.span
      className="absolute left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_12px_3px_rgba(91,95,239,0.6)]"
      initial={{ top: "0%", opacity: 0 }}
      animate={{ top: "100%", opacity: [0, 1, 1, 0] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
    />
  );
}

export default function Architecture() {
  return (
    <section id="architecture" className="section">
      <Container>
        <SectionHeading
          eyebrow="Under the Hood"
          title="A request's journey, end to end."
          description="Every action — marking attendance, generating a report, uploading a document — passes through the same disciplined path."
        />

        <div className="mt-16 mx-auto max-w-md">
          {ARCHITECTURE_LAYERS.map((layer, i) => (
            <div key={layer.label}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="flex items-center gap-4 rounded-xl border border-mist-100 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] px-5 py-4 shadow-card-light dark:shadow-card"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-indigo-500/10 text-indigo-500 dark:text-indigo-300">
                  <layer.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display font-semibold text-sm text-ink-900 dark:text-paper-50">
                    {layer.label}
                  </div>
                  <div className="text-xs text-mist-400 dark:text-mist-400">{layer.detail}</div>
                </div>
              </motion.div>

              {i < ARCHITECTURE_LAYERS.length - 1 && (
                <div className="relative h-10 w-px mx-auto bg-mist-200 dark:bg-white/10">
                  <FlowDot />
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
