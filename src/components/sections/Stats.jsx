import { motion } from "framer-motion";
import Container from "../ui/Container";
import AnimatedCounter from "../ui/AnimatedCounter";
import { STATS } from "../../data/content";

export default function Stats() {
  return (
    <section className="relative border-y border-mist-100 dark:border-white/[0.06] bg-white/50 dark:bg-white/[0.015]">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col gap-1.5"
            >
              <div className="font-display text-4xl sm:text-5xl font-semibold text-ink-900 dark:text-paper-50">
                <AnimatedCounter value={s.value} suffix={s.suffix} decimals={s.value % 1 !== 0 ? 1 : 0} />
              </div>
              <div className="text-sm font-semibold text-ink-900 dark:text-paper-100">{s.label}</div>
              <div className="text-xs text-mist-400 dark:text-mist-500">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
