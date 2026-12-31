import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import Container from "../ui/Container";
import Logo from "../ui/Logo";
import { BRAND, NAV_LINKS } from "../../data/content";

const ROADMAP = ["Hostel & transport management", "Library management module", "Native mobile apps", "Multi-institution support"];

export default function Footer() {
  return (
    <footer className="border-t border-mist-100 dark:border-white/[0.06] bg-white/60 dark:bg-ink-950">
      <Container className="py-16">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo className="h-8 w-8" />
              <span className="font-display font-semibold text-lg text-ink-900 dark:text-paper-50">{BRAND.name}</span>
            </div>
            <p className="mt-4 text-sm text-mist-500 dark:text-mist-400 max-w-xs leading-relaxed">
              Production ERP infrastructure for institutions — built and engineered
              end to end on the MERN stack.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[FaLinkedin, FaXTwitter, FaGithub].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full border border-mist-100 dark:border-white/10 text-mist-400 hover:text-indigo-500 dark:hover:text-indigo-300 hover:border-indigo-400/40 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-display font-semibold text-sm text-ink-900 dark:text-paper-50 mb-4">Product</h5>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-mist-500 dark:text-mist-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-display font-semibold text-sm text-ink-900 dark:text-paper-50 mb-4">Roadmap</h5>
            <ul className="space-y-2.5">
              {ROADMAP.map((r) => (
                <li key={r} className="text-sm text-mist-500 dark:text-mist-400 flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-display font-semibold text-sm text-ink-900 dark:text-paper-50 mb-4">From the Blog</h5>
            <div className="space-y-4">
              {[
                "Designing role-based access for a 3-portal ERP",
                "Why we lock attendance records after submission",
              ].map((title) => (
                <a key={title} href="#" className="group block text-sm text-mist-500 dark:text-mist-400">
                  <span className="group-hover:text-indigo-500 dark:group-hover:text-indigo-300 transition-colors">{title}</span>
                  <HiOutlineArrowUpRight className="inline h-3.5 w-3.5 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
              <span className="inline-block text-[11px] font-mono uppercase tracking-wide text-mist-300 dark:text-mist-600">
                More posts coming soon
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-mist-100 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-mist-400 dark:text-mist-500">
            © {new Date().getFullYear()} {BRAND.name}. Built and engineered as a production showcase.
          </span>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-mist-400 dark:text-mist-500 hover:text-indigo-500 dark:hover:text-indigo-300">Privacy</a>
            <a href="#" className="text-xs text-mist-400 dark:text-mist-500 hover:text-indigo-500 dark:hover:text-indigo-300">Terms</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
