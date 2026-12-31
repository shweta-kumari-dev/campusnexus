import { motion } from "framer-motion";
import { HiMiniChatBubbleBottomCenterText } from "react-icons/hi2";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { TESTIMONIALS } from "../../data/content";

export default function Testimonials() {
  return (
    <section className="section bg-white/50 dark:bg-white/[0.015] border-y border-mist-100 dark:border-white/[0.06]">
      <Container>
        <SectionHeading
          eyebrow="From the Deployment"
          title="What it changed day to day."
          description="Early feedback from the staff using Veltra inside their institution right now."
        />

        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-mist-100 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-7 flex flex-col gap-5"
            >
              <HiMiniChatBubbleBottomCenterText className="h-7 w-7 text-indigo-400" />
              <p className="text-[15px] text-ink-800 dark:text-paper-100 leading-relaxed flex-1">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-mist-100 dark:border-white/[0.06]">
                <div className="h-9 w-9 rounded-full bg-indigo-500/15 text-indigo-500 dark:text-indigo-300 grid place-items-center font-mono text-xs font-semibold">
                  {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink-900 dark:text-paper-50">{t.name}</div>
                  <div className="text-xs text-mist-400">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
