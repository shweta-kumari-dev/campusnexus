import { motion } from "framer-motion";
import { HiOutlineSparkles } from "react-icons/hi2";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { DIFFERENTIATORS } from "../../data/content";

export default function Differentiators() {
  return (
    <section className="section">
      <Container>
        <SectionHeading
          eyebrow="Why It's Different"
          title="Built like a product, not a project."
          description="The difference between a portfolio piece and software a business can run on comes down to these seven decisions."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px rounded-2xl overflow-hidden border border-mist-100 dark:border-white/[0.08] bg-mist-100 dark:bg-white/[0.08]">
          {DIFFERENTIATORS.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
              className="bg-white dark:bg-ink-900 p-7 flex flex-col gap-3"
            >
              <HiOutlineSparkles className="h-5 w-5 text-indigo-500 dark:text-indigo-300" />
              <h4 className="font-display font-semibold text-ink-900 dark:text-paper-50">{d.title}</h4>
              <p className="text-sm text-mist-500 dark:text-mist-300 leading-relaxed">{d.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
