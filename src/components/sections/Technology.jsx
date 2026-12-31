import { motion } from "framer-motion";
import {
  SiReact, SiVite, SiTailwindcss, SiNodedotjs, SiExpress, SiMongodb,
  SiJsonwebtokens, SiCloudinary,
} from "react-icons/si";
import { HiOutlineShieldCheck, HiOutlineDocumentText } from "react-icons/hi2";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const TECH = [
  { name: "React", Icon: SiReact },
  { name: "Vite", Icon: SiVite },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Express", Icon: SiExpress },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "JWT", Icon: SiJsonwebtokens },
  { name: "Cloudinary", Icon: SiCloudinary },
  { name: "Helmet", Icon: HiOutlineShieldCheck },
  { name: "PDFKit", Icon: HiOutlineDocumentText },
];

export default function Technology() {
  return (
    <section className="section">
      <Container>
        <SectionHeading
          eyebrow="Technology"
          title="Production tools, not toy libraries."
          description="Every layer of Veltra is built on the same battle-tested stack used by modern, scaled SaaS products."
        />

        <div className="mt-16 grid grid-cols-3 sm:grid-cols-5 gap-4">
          {TECH.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="flex flex-col items-center gap-3 rounded-2xl border border-mist-100 dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-6 hover:border-indigo-400/40 hover:-translate-y-1 transition-all duration-300"
            >
              <t.Icon className="h-8 w-8 text-ink-700 dark:text-paper-200" />
              <span className="text-xs font-medium text-mist-500 dark:text-mist-300 text-center">{t.name}</span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
