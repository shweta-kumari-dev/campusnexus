import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { TIMELINE } from "../../data/content";

export default function Timeline() {
  return (
    <section className="section bg-white/50 dark:bg-white/[0.015] border-y border-mist-100 dark:border-white/[0.06] overflow-hidden">
      <Container>
        <SectionHeading
          eyebrow="Product Evolution"
          title="How Veltra was built, module by module."
          description="Shipped in order of what the institution needed first — not in order of what was easiest to build."
        />
      </Container>

      <div className="mt-16 overflow-x-auto pb-4">
        <div className="flex gap-5 px-6 sm:px-8 lg:px-12 w-fit">
          {TIMELINE.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="relative w-64 shrink-0 rounded-2xl border border-mist-100 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-6"
            >
              <div className="font-mono text-[11px] text-indigo-500 dark:text-indigo-300">
                Step {String(i + 1).padStart(2, "0")}
              </div>
              <h4 className="mt-2 font-display font-semibold text-ink-900 dark:text-paper-50">
                {item.title}
              </h4>
              <p className="mt-2 text-sm text-mist-500 dark:text-mist-300 leading-relaxed">
                {item.description}
              </p>
              {i < TIMELINE.length - 1 && (
                <div className="absolute top-1/2 -right-5 w-5 h-px bg-mist-200 dark:bg-white/10" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
