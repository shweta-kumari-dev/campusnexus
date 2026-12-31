import { motion } from "framer-motion";
import { HiOutlineShieldCheck } from "react-icons/hi2";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { SECURITY_FEATURES } from "../../data/content";

export default function Security() {
  return (
    <section id="security" className="section bg-ink-900 dark:bg-ink-950 text-paper-50">
      <div className="absolute inset-0 bg-grid-pattern [background-size:48px_48px] opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,black,transparent)]" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Security & Compliance"
          title="Built defensively, not defensively patched."
          description="Security isn't a checklist added before launch — every layer of Veltra was designed assuming the client can't be trusted."
          align="center"
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECURITY_FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 hover:border-indigo-400/30 hover:bg-white/[0.05] transition-colors"
            >
              <HiOutlineShieldCheck className="h-6 w-6 text-indigo-300" />
              <h4 className="mt-4 font-display font-semibold text-paper-50">{f.title}</h4>
              <p className="mt-2 text-sm text-mist-300 leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
