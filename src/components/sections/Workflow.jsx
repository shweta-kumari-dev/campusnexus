import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { WORKFLOW_STEPS } from "../../data/content";

export default function Workflow() {
  return (
    <section className="section bg-white/50 dark:bg-white/[0.015] border-y border-mist-100 dark:border-white/[0.06]">
      <Container>
        <SectionHeading
          eyebrow="The Academic Lifecycle"
          title="One workflow, from admission to alumni."
          description="Every module exists to move a student through this exact sequence — without a single spreadsheet in between."
        />

        <div className="relative mt-20">
          <div className="absolute left-[18px] sm:left-1/2 top-0 bottom-0 w-px bg-mist-200 dark:bg-white/10 sm:-translate-x-1/2" />

          <div className="space-y-10">
            {WORKFLOW_STEPS.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className={`relative flex sm:items-center gap-5 sm:gap-0 ${
                    isLeft ? "sm:justify-start" : "sm:justify-end"
                  }`}
                >
                  <div className="absolute left-[18px] sm:left-1/2 top-1.5 sm:top-1/2 -translate-x-1/2 sm:-translate-y-1/2 z-10">
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-500 text-white font-mono text-xs font-semibold shadow-glow">
                      {i + 1}
                    </div>
                  </div>

                  <div
                    className={`ml-12 sm:ml-0 w-full sm:w-[44%] ${
                      isLeft ? "sm:pr-10 sm:text-right" : "sm:pl-10"
                    }`}
                  >
                    <div className="rounded-xl border border-mist-100 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-5 shadow-card-light dark:shadow-card">
                      <h4 className="font-display font-semibold text-ink-900 dark:text-paper-50">{step.title}</h4>
                      <p className="mt-1.5 text-sm text-mist-500 dark:text-mist-300">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
