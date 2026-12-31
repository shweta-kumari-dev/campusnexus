import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineXMark, HiOutlineArrowsPointingOut } from "react-icons/hi2";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import BrowserFrame from "../ui/BrowserFrame";
import PhoneFrame from "../ui/PhoneFrame";
import { SCREENSHOT_CATEGORIES } from "../../data/content";

// --- Real product screenshots ---------------------------------------------
// Vite requires static import paths (no dynamic string concatenation) so
// each file is imported explicitly below. Add new files the same way and
// push a new entry into SHOTS.

import Admin01 from "../../assets/AdminPages/01_Admin_Dashboard.png";
import Admin02 from "../../assets/AdminPages/02_Admin_Department.png";
import Admin03 from "../../assets/AdminPages/03_Admin_Session.png";
import Admin04 from "../../assets/AdminPages/04_Admin_Subjects.png";
import Admin05 from "../../assets/AdminPages/05_Admin_Teachers.png";

import Teacher01 from "../../assets/TeacherPages/01_Teacher.png";
import Teacher02 from "../../assets/TeacherPages/02_Teacher.png";
import Teacher03 from "../../assets/TeacherPages/03_Teacher.png";
import Teacher04 from "../../assets/TeacherPages/04_Teacher.png";
import Teacher05 from "../../assets/TeacherPages/05_Teacher.png";

import Student01 from "../../assets/StudentPages/01_Student.jpeg";
import Student02 from "../../assets/StudentPages/02_Student.jpeg";
import Student03 from "../../assets/StudentPages/03_Student.jpeg";
import Student04 from "../../assets/StudentPages/04_Student.jpeg";
import Student05 from "../../assets/StudentPages/05_Student.jpeg";

const SHOTS = [
  { id: "admin-1", category: "Admin", title: "Institution Overview", path: "app.veltra.io/admin/overview", image: Admin01, frame: "browser" },
  { id: "admin-2", category: "Admin", title: "Student Records", path: "app.veltra.io/admin/students", image: Admin02, frame: "browser" },
  { id: "admin-3", category: "Admin", title: "Department Management", path: "app.veltra.io/admin/departments", image: Admin03, frame: "browser" },
  { id: "admin-4", category: "Admin", title: "Fee Verification", path: "app.veltra.io/admin/fees", image: Admin04, frame: "browser" },
  { id: "admin-5", category: "Admin", title: "Announcements", path: "app.veltra.io/admin/announcements", image: Admin05, frame: "browser" },

  { id: "teacher-1", category: "Teacher", title: "Attendance Capture", path: "app.veltra.io/teacher/attendance", image: Teacher01, frame: "browser" },
  { id: "teacher-2", category: "Teacher", title: "MST Marks Entry", path: "app.veltra.io/teacher/marks", image: Teacher02, frame: "browser" },
  { id: "teacher-3", category: "Teacher", title: "Assignment Analysis", path: "app.veltra.io/teacher/assignments", image: Teacher03, frame: "browser" },
  { id: "teacher-4", category: "Teacher", title: "Class Rosters", path: "app.veltra.io/teacher/classes", image: Teacher04, frame: "browser" },
  { id: "teacher-5", category: "Teacher", title: "Department Announcements", path: "app.veltra.io/teacher/announcements", image: Teacher05, frame: "browser" },

  { id: "student-1", category: "Student", title: "Student Dashboard", path: "app.veltra.io/student", image: Student01, frame: "phone" },
  { id: "student-2", category: "Student", title: "Attendance & MST Scores", path: "app.veltra.io/student/performance", image: Student02, frame: "phone" },
  { id: "student-3", category: "Student", title: "Parent PDF Report", path: "app.veltra.io/student/reports", image: Student03, frame: "phone" },
  { id: "student-4", category: "Student", title: "Announcements", path: "app.veltra.io/student/announcements", image: Student04, frame: "phone" },
  { id: "student-5", category: "Student", title: "Records & Promotion", path: "app.veltra.io/student/records", image: Student05, frame: "phone" },
];

export default function Screenshots() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = filter === "All" ? SHOTS : SHOTS.filter((s) => s.category === filter);

  return (
    <section id="screens" className="section">
      <Container>
        <SectionHeading
          eyebrow="Product Tour"
          title="See every portal, in detail."
          description="A look at the real interfaces admins, teachers and students use every day — not concept art."
        />

        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {["All", ...SCREENSHOT_CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filter === cat
                  ? "bg-ink-900 text-white dark:bg-white dark:text-ink-900"
                  : "text-mist-500 dark:text-mist-300 border border-mist-100 dark:border-white/10 hover:border-indigo-400/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((shot) => (
              <motion.button
                key={shot.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelected(shot)}
                className="group relative text-left"
              >
                <div className="rounded-xl overflow-hidden border border-mist-100 dark:border-white/[0.08] shadow-card-light dark:shadow-card transition-transform duration-300 group-hover:-translate-y-1.5">
                  {shot.frame === "phone" ? (
                    <div className="flex justify-center bg-paper-200 dark:bg-ink-800 py-6">
                      <PhoneFrame className="w-[110px]">
                        <img
                          src={shot.image}
                          alt={shot.title}
                          className="h-full w-full object-cover object-top"
                          loading="lazy"
                        />
                      </PhoneFrame>
                    </div>
                  ) : (
                    <div className="aspect-[16/10] bg-ink-950">
                      <img
                        src={shot.image}
                        alt={shot.title}
                        className="h-full w-full object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>
                <div className="absolute inset-0 rounded-xl bg-ink-900/0 group-hover:bg-ink-900/10 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink-900 shadow-lg">
                    <HiOutlineArrowsPointingOut className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm font-semibold text-ink-900 dark:text-paper-50">{shot.title}</span>
                  <span className="text-[11px] font-mono uppercase tracking-wide text-indigo-500 dark:text-indigo-300">{shot.category}</span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </Container>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/80 backdrop-blur-md p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-12 right-0 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
                aria-label="Close"
              >
                <HiOutlineXMark className="h-5 w-5" />
              </button>

              {selected.frame === "phone" ? (
                <div className="flex justify-center">
                  <PhoneFrame className="w-[260px]">
                    <img src={selected.image} alt={selected.title} className="h-full w-full object-cover object-top" />
                  </PhoneFrame>
                </div>
              ) : (
                <BrowserFrame url={selected.path}>
                  <div className="aspect-[16/10]">
                    <img src={selected.image} alt={selected.title} className="h-full w-full object-cover object-top" />
                  </div>
                </BrowserFrame>
              )}
              <p className="mt-4 text-center text-sm text-mist-300">{selected.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
