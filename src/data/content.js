import {
  HiOutlineUserGroup,
  HiOutlineAcademicCap,
  HiOutlineClipboardDocumentCheck,
  HiOutlineDocumentChartBar,
  HiOutlineShieldCheck,
  HiOutlineBellAlert,
  HiOutlineArrowPathRoundedSquare,
  HiOutlineBuildingLibrary,
  HiOutlineCloudArrowUp,
  HiOutlineDocumentText,
  HiOutlineLockClosed,
  HiOutlineChartBarSquare,
} from "react-icons/hi2";

export const BRAND = {
  name: "Veltra",
  tagline: "Campus operations infrastructure",
  domain: "veltra.app",
};

export const NAV_LINKS = [
  { label: "Product", href: "#product" },
  { label: "Modules", href: "#modules" },
  { label: "Screens", href: "#screens" },
  { label: "Architecture", href: "#architecture" },
  { label: "Security", href: "#security" },
  { label: "Case Study", href: "#case-study" },
  { label: "FAQ", href: "#faq" },
];

export const STATS = [
  { value: 3, suffix: "", label: "Live user roles", sub: "Admin · Teacher · Student" },
  { value: 24, suffix: "+", label: "Production modules", sub: "Shipped & in active use" },
  { value: 1, suffix: "", label: "Engineering college", sub: "Running on Veltra today" },
  { value: 99.9, suffix: "%", label: "API uptime target", sub: "JWT-secured, rate-limited" },
];

export const TRUST_BADGES = [
  "Production deployment",
  "Role-based access control",
  "JWT authentication",
  "Cloudinary file pipeline",
  "PDF report engine",
  "Attendance lock system",
];

// ---------------- MODULES ----------------

export const PORTALS = [
  {
    id: "admin",
    label: "Admin Portal",
    color: "indigo",
    description:
      "The control room for the entire institution — departments, sessions, staff, students and every report rolled into one operating surface.",
    features: [
      "Student & teacher management",
      "Department and session configuration",
      "Bulk student import via spreadsheet",
      "Fee verification workflow",
      "Student promotion across sessions",
      "Alumni record management",
      "Institution-wide announcements",
      "Attendance lock & override controls",
    ],
  },
  {
    id: "teacher",
    label: "Teacher Portal",
    color: "mint",
    description:
      "Everything a faculty member touches daily — attendance, assessments and class performance — without the paperwork.",
    features: [
      "Daily attendance capture",
      "MST-1 and MST-2 mark entry",
      "Assignment marks & analysis",
      "Subject-wise class rosters",
      "Department announcements",
      "Attendance correction requests",
      "Student performance snapshots",
      "PDF report generation per class",
    ],
  },
  {
    id: "student",
    label: "Student Portal",
    color: "amber",
    description:
      "A single place for every student to see exactly where they stand — attendance, marks and official records, always current.",
    features: [
      "Real-time attendance percentage",
      "MST and assignment scorecards",
      "Downloadable parent PDF reports",
      "Public & department announcements",
      "Promotion and session history",
      "Profile and document management",
      "Performance trend analytics",
      "Secure authenticated access",
    ],
  },
];

export const MODULE_GROUPS = [
  {
    icon: HiOutlineUserGroup,
    title: "People & Records",
    items: ["Student management", "Teacher management", "Department management", "Bulk student import", "Alumni management"],
  },
  {
    icon: HiOutlineAcademicCap,
    title: "Academics",
    items: ["Session management", "Subject management", "Student promotion", "Assignment marks", "MST-1 & MST-2 marks"],
  },
  {
    icon: HiOutlineClipboardDocumentCheck,
    title: "Attendance",
    items: ["Daily attendance system", "Attendance reports", "Attendance lock system", "Attendance analytics"],
  },
  {
    icon: HiOutlineDocumentChartBar,
    title: "Reporting & Analytics",
    items: ["Assignment analysis", "Student analytics", "PDF parent reports", "ZIP bulk downloads"],
  },
  {
    icon: HiOutlineBellAlert,
    title: "Communication",
    items: ["Department announcements", "Public announcements", "Fee verification alerts"],
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Platform & Security",
    items: ["JWT authentication", "Role-based access", "Express validation", "Helmet hardened APIs", "Cloudinary uploads"],
  },
];

// ---------------- WORKFLOW ----------------

export const WORKFLOW_STEPS = [
  { title: "Admission", description: "A new student record enters the system with verified institutional details." },
  { title: "Student creation", description: "Admin provisions login credentials, department and session in one step." },
  { title: "Attendance", description: "Teachers mark daily attendance per subject; the system locks records after submission." },
  { title: "Assignments", description: "Assignment and MST marks are entered and instantly reflected in student dashboards." },
  { title: "Marks consolidation", description: "MST-1, MST-2 and assignment scores merge into a single performance record." },
  { title: "Reports", description: "PDFKit generates parent-ready report cards; Archiver bundles them for bulk export." },
  { title: "Promotion", description: "Admin promotes qualifying students to the next session in a single bulk action." },
  { title: "Alumni", description: "Graduating students move into the alumni registry, closing the academic lifecycle." },
];

// ---------------- ARCHITECTURE ----------------

export const ARCHITECTURE_LAYERS = [
  { label: "React + Vite", detail: "Role-aware client rendering three distinct portals", icon: HiOutlineChartBarSquare },
  { label: "Express REST API", detail: "Validated, rate-limited endpoints behind Helmet", icon: HiOutlineArrowPathRoundedSquare },
  { label: "JWT Auth Layer", detail: "Stateless tokens scoped to Admin / Teacher / Student", icon: HiOutlineLockClosed },
  { label: "MongoDB", detail: "Document store for academic records & relationships", icon: HiOutlineBuildingLibrary },
  { label: "Cloudinary", detail: "Secure media pipeline for documents & uploads", icon: HiOutlineCloudArrowUp },
  { label: "PDFKit + Archiver", detail: "Generates and zips report cards on demand", icon: HiOutlineDocumentText },
];

// ---------------- SECURITY ----------------

export const SECURITY_FEATURES = [
  { title: "JWT Authentication", description: "Every session is a signed, expiring token scoped to a single role — no shared sessions, no guesswork." },
  { title: "Helmet hardened headers", description: "Sensible HTTP security headers are enforced on every response by default." },
  { title: "Express Validator", description: "Every request body is schema-validated before it touches business logic." },
  { title: "Role-based access", description: "Admin, Teacher and Student routes are isolated at the middleware level, not just the UI." },
  { title: "Protected REST APIs", description: "No endpoint trusts the client — authorization is checked on every call, every time." },
  { title: "Secure Cloudinary uploads", description: "File uploads are signed and routed through Cloudinary, never stored on the app server." },
];

// ---------------- CASE STUDY ----------------

export const CASE_STUDY_PHASES = [
  { title: "Challenge", description: "An engineering college ran admissions, attendance and grading across spreadsheets, paper registers and WhatsApp groups — slow, error-prone and impossible to audit." },
  { title: "Research", description: "Mapped the real workflow of admins, teachers and students across a full academic session to find where time was actually lost." },
  { title: "Planning", description: "Defined three distinct portals with shared data but separate permissions, and a module list that matched the institution's real calendar." },
  { title: "Architecture", description: "Designed a MERN stack with a stateless JWT auth layer, validated REST APIs and a clean separation between client, server and storage." },
  { title: "Development", description: "Built attendance, marks, reporting and admin tooling in parallel sprints, with role-based UI gating from day one." },
  { title: "Testing", description: "Ran the system through a full mock semester — attendance locking, mark entry, PDF generation and bulk promotion — before go-live." },
  { title: "Deployment", description: "Shipped to production with real student and teacher accounts, Cloudinary storage and live MongoDB data." },
  { title: "Production", description: "Now in daily use by admins, teachers and students for attendance, grading and reporting across an active academic session." },
];

export const LESSONS_LEARNED = [
  "Locking attendance after submission prevents disputes far better than relying on permissions alone.",
  "Bulk operations — import, promotion, ZIP export — are what actually save institutions hours, not single-record CRUD.",
  "Role-based access has to be enforced server-side; a hidden button is not a security boundary.",
  "PDF generation needs to run asynchronously once class sizes get large — synchronous generation doesn't scale past a few hundred records.",
];

// ---------------- TIMELINE ----------------

export const TIMELINE = [
  { title: "Authentication", description: "JWT-based login and role detection for Admin, Teacher and Student." },
  { title: "Admin foundation", description: "Departments, sessions, subjects and student/teacher records." },
  { title: "Teacher tools", description: "Attendance capture and subject-wise class management." },
  { title: "Student portal", description: "Self-service dashboards for attendance and marks." },
  { title: "Reporting", description: "PDF report cards and ZIP bulk export for entire classes." },
  { title: "Analytics", description: "Attendance and assignment analytics across sessions." },
  { title: "Fee system", description: "Fee verification workflow tied to student records." },
  { title: "Promotion & alumni", description: "Session promotion and alumni lifecycle management." },
];

// ---------------- DIFFERENTIATORS ----------------

export const DIFFERENTIATORS = [
  { title: "Real production system", description: "Not a portfolio demo — Veltra runs inside a live engineering college today, with real students and staff depending on it." },
  { title: "Real, daily users", description: "Three distinct user groups log in every day for attendance, grading and records — not a seeded demo dataset." },
  { title: "Role-based by design", description: "Permissions are enforced at the API layer, not bolted on after the UI was built." },
  { title: "Built-in reporting", description: "Parent-ready PDF reports and bulk ZIP export are core features, not an afterthought." },
  { title: "Operational automation", description: "Attendance locking, promotion and alumni transition all run as guided workflows, not manual spreadsheet edits." },
  { title: "Analytics that matter", description: "Attendance and assignment trends surface automatically — no separate BI tooling required." },
  { title: "Scalable architecture", description: "A clean MERN separation means new modules — library, hostel, transport — slot in without a rewrite." },
];

// ---------------- TESTIMONIALS ----------------

export const TESTIMONIALS = [
  {
    quote: "Attendance that used to take our staff a full afternoon now happens in minutes, and parents finally get a report that looks like it came from a real institution.",
    name: "Academic Coordinator",
    role: "Engineering College, Production Deployment",
  },
  {
    quote: "The promotion workflow alone saved us days at the end of the session. Moving an entire batch used to mean editing dozens of spreadsheets by hand.",
    name: "Department Head",
    role: "Engineering College, Production Deployment",
  },
  {
    quote: "Students stopped asking the office for their attendance percentage — they just check the portal. That alone cut foot traffic at our desk in half.",
    name: "Administrative Staff",
    role: "Engineering College, Production Deployment",
  },
];

// ---------------- FAQ ----------------

export const FAQS = [
  {
    q: "Is this an actual production system, or a demo built to look like one?",
    a: "Veltra is deployed and in active daily use inside a real engineering college. Admins, teachers and students log in, mark attendance, enter grades and generate reports on live data — this is not a seeded demo environment.",
  },
  {
    q: "What tech stack is the platform built on?",
    a: "A full MERN stack — React and Vite on the frontend, Node.js and Express on the backend, MongoDB for data, JWT for authentication, Cloudinary for file storage, and PDFKit with Archiver for report generation.",
  },
  {
    q: "How is access controlled between Admin, Teacher and Student roles?",
    a: "Role-based access is enforced at the API middleware level, not just hidden in the UI. Each JWT is scoped to a role, and every protected route checks that scope before returning data.",
  },
  {
    q: "Can this architecture be adapted for a different type of institution or business?",
    a: "Yes. The core pattern — role-based portals, attendance/records tracking, reporting and bulk operations — generalizes well to schools, training institutes, membership organizations and internal company operations.",
  },
  {
    q: "How are file uploads and documents handled securely?",
    a: "Uploads are routed through Cloudinary with signed requests rather than stored directly on the application server, keeping the API stateless and the storage layer independently scalable.",
  },
  {
    q: "Can new modules be added without rebuilding the system?",
    a: "The MERN separation between client, API and data layer means new modules — like library management or hostel allocation — can be added as new routes and components without touching the existing architecture.",
  },
  {
    q: "Do you build custom business software outside of education?",
    a: "Yes — the same architecture and engineering approach used to build Veltra applies directly to operational software for SMEs, agencies and startups: internal tools, client portals, booking systems and admin dashboards.",
  },
];

export const SCREENSHOT_CATEGORIES = ["Admin", "Teacher", "Student"];
