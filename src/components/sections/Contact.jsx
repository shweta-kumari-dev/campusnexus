import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineArrowRight, HiOutlineCalendarDays, HiOutlineEnvelope, HiOutlineCheckCircle } from "react-icons/hi2";
import Container from "../ui/Container";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-ink-900 dark:bg-white/[0.03] border border-white/[0.06]">
          <div className="absolute inset-0 bg-grid-pattern [background-size:40px_40px] opacity-30 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,black,transparent)]" />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[600px] rounded-full bg-indigo-500/30 blur-[100px]" />

          <div className="relative grid lg:grid-cols-2 gap-12 p-8 sm:p-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="flex flex-col"
            >
              <span className="eyebrow text-indigo-300">Let's Build Yours</span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-paper-50 leading-tight">
                Have a business that needs<br /> software like this?
              </h2>
              <p className="mt-5 text-mist-300 leading-relaxed max-w-md">
                Veltra is proof of how I build — secure, role-based, production-grade
                systems. If you're running a school, agency, or SME on spreadsheets
                and group chats, let's talk about what that could look like as real
                software.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <a href="mailto:hello@veltra.app" className="flex items-center gap-3 text-paper-100 group">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 group-hover:bg-indigo-500 transition-colors">
                    <HiOutlineEnvelope className="h-4 w-4" />
                  </span>
                  <span className="font-medium">hello@veltra.app</span>
                </a>
                <a href="#" className="flex items-center gap-3 text-paper-100 group">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 group-hover:bg-indigo-500 transition-colors">
                    <HiOutlineCalendarDays className="h-4 w-4" />
                  </span>
                  <span className="font-medium">Book a 20-minute call</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-6 sm:p-7 backdrop-blur-xl"
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center h-full py-10 gap-3">
                  <HiOutlineCheckCircle className="h-12 w-12 text-mint-400" />
                  <h3 className="font-display text-xl font-semibold text-paper-50">Message sent</h3>
                  <p className="text-mist-300 text-sm max-w-xs">
                    Thanks for reaching out — I'll get back to you within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-mist-300 mb-1.5 block">Name</label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full rounded-lg bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-paper-50 placeholder:text-mist-500 outline-none focus:border-indigo-400 transition-colors"
                        placeholder="Jordan Smith"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-mist-300 mb-1.5 block">Email</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-lg bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-paper-50 placeholder:text-mist-500 outline-none focus:border-indigo-400 transition-colors"
                        placeholder="jordan@company.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-mist-300 mb-1.5 block">Company</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full rounded-lg bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-paper-50 placeholder:text-mist-500 outline-none focus:border-indigo-400 transition-colors"
                      placeholder="Company or institution name"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-mist-300 mb-1.5 block">What are you building?</label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-lg bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-paper-50 placeholder:text-mist-500 outline-none focus:border-indigo-400 transition-colors resize-none"
                      placeholder="Tell me a bit about your business and what problem you're trying to solve…"
                    />
                  </div>
                  <button type="submit" className="btn-primary mt-2 w-full">
                    Send Message <HiOutlineArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
