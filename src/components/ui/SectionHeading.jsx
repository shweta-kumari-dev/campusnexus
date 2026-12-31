import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  size = "md",
}) {
  const alignClass = align === "left" ? "items-start text-left" : "items-center text-center";
  const titleSize = size === "lg" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl lg:text-5xl";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col ${alignClass} max-w-3xl ${align === "center" ? "mx-auto" : ""} gap-4`}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className={`${titleSize} font-display font-semibold leading-[1.05] text-ink-900 dark:text-paper-50`}>
        {title}
      </h2>
      {description && (
        <p className="text-base sm:text-lg text-mist-500 dark:text-mist-300 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
