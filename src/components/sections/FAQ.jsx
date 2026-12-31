import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineChevronDown } from "react-icons/hi2";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { FAQS } from "../../data/content";

function FaqItem({ faq, isOpen, onClick }) {
  return (
    <div className="border-b border-mist-100 dark:border-white/[0.08]">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between gap-4 py-6 text-left"
      >
        <span className="font-display font-medium text-base sm:text-lg text-ink-900 dark:text-paper-50">
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 grid h-8 w-8 place-items-center rounded-full bg-mist-100 dark:bg-white/[0.06] text-mist-500 dark:text-mist-300"
        >
          <HiOutlineChevronDown className="h-4 w-4" />
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-sm sm:text-base text-mist-500 dark:text-mist-300 leading-relaxed max-w-2xl">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions enterprise teams actually ask."
          description="If something below doesn't answer it, book a call — happy to walk through the codebase directly."
        />

        <div className="mt-14 max-w-3xl mx-auto">
          {FAQS.map((faq, i) => (
            <FaqItem
              key={faq.q}
              faq={faq}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
