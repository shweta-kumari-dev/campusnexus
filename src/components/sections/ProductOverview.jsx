import { motion } from "framer-motion";
import { HiOutlineDocumentMagnifyingGlass, HiOutlineClock, HiOutlineShieldCheck } from "react-icons/hi2";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const PROBLEMS = [
  {
    icon: HiOutlineClock,
    title: "Hours lost to manual records",
    before: "Attendance registers, mark sheets and fee logs tracked across notebooks and spreadsheets.",
    after: "Attendance is marked once, locked, and instantly available to students and admins alike.",
  },
  {
    icon: HiOutlineDocumentMagnifyingGlass,
    title: "No single source of truth",
    before: "Three different offices hold three different versions of the same student's record.",
    after: "One MongoDB-backed record per student, updated through validated, role-scoped APIs.",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Reports built by hand",
    before: "Parent report cards typed out manually at the end of every term.",
    after: "PDFKit generates a formatted report on demand; Archiver bundles a whole class into one ZIP.",
  },
];

export default function ProductOverview() {
  return (
    <section id="product" className="section">
      <Container>
        <SectionHeading
          eyebrow="The Problem"
          title="Institutions don't need more software. They need less chaos."
          description="Veltra was built to replace the three systems every college actually runs on: paper, spreadsheets and group chats — with one that's faster, auditable and built for how a real academic session actually moves."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {PROBLEMS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl glass-panel p-6 shadow-card-light dark:shadow-card"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-500/10 text-indigo-500 dark:text-indigo-300">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink-900 dark:text-paper-50">
                {p.title}
              </h3>

              <div className="mt-5 space-y-3">
                <div className="rounded-lg border border-coral-400/20 bg-coral-500/5 px-3.5 py-3">
                  <span className="text-[11px] font-mono uppercase tracking-wide text-coral-500">Before</span>
                  <p className="mt-1 text-sm text-mist-500 dark:text-mist-300">{p.before}</p>
                </div>
                <div className="rounded-lg border border-mint-400/25 bg-mint-500/5 px-3.5 py-3">
                  <span className="text-[11px] font-mono uppercase tracking-wide text-mint-600 dark:text-mint-400">With Veltra</span>
                  <p className="mt-1 text-sm text-mist-600 dark:text-mist-200">{p.after}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
