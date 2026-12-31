import { HiOutlineUserGroup, HiOutlineClipboardDocumentCheck, HiOutlineBellAlert, HiOutlineChartBar, HiOutlineDocumentArrowDown, HiOutlineBuildingLibrary, HiOutlineAcademicCap } from "react-icons/hi2";

const Bar = ({ h, active }) => (
  <div className="flex-1 flex items-end h-full">
    <div
      className={`w-full rounded-t-sm ${active ? "bg-indigo-400" : "bg-ink-600"}`}
      style={{ height: `${h}%` }}
    />
  </div>
);

export function AdminDashboardScreen() {
  return (
    <div className="h-full w-full bg-ink-950 text-paper-100 p-4 sm:p-5 font-sans text-[10px] sm:text-xs flex gap-3">
      <div className="hidden sm:flex w-32 flex-col gap-1 shrink-0">
        <div className="flex items-center gap-1.5 px-2 py-2 rounded-lg bg-indigo-500/15 text-indigo-300 font-medium">
          <HiOutlineChartBar className="h-3.5 w-3.5" /> Overview
        </div>
        {["Students", "Teachers", "Departments", "Attendance", "Reports"].map((i) => (
          <div key={i} className="px-2 py-2 rounded-lg text-mist-400">{i}</div>
        ))}
      </div>
      <div className="flex-1 flex flex-col gap-3 min-w-0">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Students", v: "2,184" },
            { label: "Teachers", v: "96" },
            { label: "Avg. Attendance", v: "91.2%" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl bg-ink-800 border border-white/[0.06] p-2.5">
              <div className="text-mist-400 text-[9px] sm:text-[10px]">{s.label}</div>
              <div className="font-display font-semibold text-sm sm:text-base mt-1">{s.v}</div>
            </div>
          ))}
        </div>
        <div className="flex-1 rounded-xl bg-ink-800 border border-white/[0.06] p-3 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-mist-300 font-medium">Attendance — Last 8 weeks</span>
            <span className="text-mint-400 font-mono text-[9px]">+4.2%</span>
          </div>
          <div className="flex-1 flex items-end gap-1.5 sm:gap-2">
            {[40, 55, 48, 62, 58, 70, 66, 78].map((h, idx) => (
              <Bar key={idx} h={h} active={idx === 7} />
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-ink-800 border border-white/[0.06] p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HiOutlineBellAlert className="h-4 w-4 text-amber-400" />
            <span className="text-mist-300">12 fee verifications pending</span>
          </div>
          <span className="text-indigo-300 font-medium">Review</span>
        </div>
      </div>
    </div>
  );
}

export function TeacherAttendanceScreen() {
  const students = ["Aarav Mehta", "Diya Sharma", "Kabir Singh", "Isha Patel", "Rohan Verma"];
  return (
    <div className="h-full w-full bg-ink-950 text-paper-100 p-4 sm:p-5 font-sans text-[10px] sm:text-xs">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="font-display font-semibold text-sm">CS-301 · Data Structures</div>
          <div className="text-mist-400 text-[9px] sm:text-[10px]">Tuesday, Period 3</div>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-mint-500/15 text-mint-400 px-2.5 py-1 font-medium">
          <HiOutlineClipboardDocumentCheck className="h-3 w-3" /> 38/42 marked
        </div>
      </div>
      <div className="rounded-xl bg-ink-800 border border-white/[0.06] divide-y divide-white/[0.05] overflow-hidden">
        {students.map((s, i) => (
          <div key={s} className="flex items-center justify-between px-3 py-2.5">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-indigo-500/20 text-indigo-300 grid place-items-center font-mono text-[9px]">
                {s.split(" ").map((n) => n[0]).join("")}
              </div>
              <span className="text-mist-200">{s}</span>
            </div>
            <div className="flex gap-1.5">
              <span className={`h-5 w-9 rounded-full grid place-items-center text-[9px] font-medium ${i !== 2 ? "bg-mint-500/20 text-mint-400" : "bg-ink-700 text-mist-500"}`}>P</span>
              <span className={`h-5 w-9 rounded-full grid place-items-center text-[9px] font-medium ${i === 2 ? "bg-coral-500/20 text-coral-400" : "bg-ink-700 text-mist-500"}`}>A</span>
            </div>
          </div>
        ))}
      </div>
      <button className="mt-3 w-full rounded-lg bg-indigo-500 text-white font-medium py-2.5 text-[11px]">
        Submit & Lock Attendance
      </button>
    </div>
  );
}

export function StudentDashboardScreen() {
  return (
    <div className="h-full w-full bg-ink-950 text-paper-100 p-4 sm:p-5 font-sans text-[10px] sm:text-xs flex flex-col gap-3">
      <div className="flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-full bg-amber-500/20 text-amber-400 grid place-items-center font-mono text-[10px] font-semibold">DS</div>
        <div>
          <div className="font-display font-semibold text-sm">Diya Sharma</div>
          <div className="text-mist-400 text-[9px]">B.Tech CSE · Semester 5</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-ink-800 border border-white/[0.06] p-3">
          <div className="text-mist-400 text-[9px]">Attendance</div>
          <div className="font-display font-semibold text-lg mt-1 text-mint-400">93.4%</div>
          <div className="mt-2 h-1.5 rounded-full bg-ink-700 overflow-hidden">
            <div className="h-full w-[93%] rounded-full bg-mint-500" />
          </div>
        </div>
        <div className="rounded-xl bg-ink-800 border border-white/[0.06] p-3">
          <div className="text-mist-400 text-[9px]">MST Average</div>
          <div className="font-display font-semibold text-lg mt-1 text-indigo-300">38/40</div>
          <div className="mt-2 h-1.5 rounded-full bg-ink-700 overflow-hidden">
            <div className="h-full w-[88%] rounded-full bg-indigo-400" />
          </div>
        </div>
      </div>
      <div className="rounded-xl bg-ink-800 border border-white/[0.06] p-3 flex-1">
        <div className="text-mist-300 font-medium mb-2">Recent Announcements</div>
        <div className="space-y-2">
          {["MST-2 schedule released", "Fee verification deadline: 30th", "Library hours extended"].map((a) => (
            <div key={a} className="flex items-center gap-2 text-mist-300">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0" /> {a}
            </div>
          ))}
        </div>
      </div>
      <button className="rounded-lg border border-white/15 text-paper-100 font-medium py-2 text-[11px] flex items-center justify-center gap-1.5">
        <HiOutlineUserGroup className="h-3.5 w-3.5" /> Download Parent Report (PDF)
      </button>
    </div>
  );
}

export function AdminStudentsTableScreen() {
  const rows = [
    { name: "Aarav Mehta", dept: "CSE", session: "2023-27", status: "Active" },
    { name: "Diya Sharma", dept: "ECE", session: "2023-27", status: "Active" },
    { name: "Kabir Singh", dept: "ME", session: "2022-26", status: "Active" },
    { name: "Isha Patel", dept: "CSE", session: "2023-27", status: "Pending" },
    { name: "Rohan Verma", dept: "CIVIL", session: "2022-26", status: "Active" },
  ];
  return (
    <div className="h-full w-full bg-ink-950 text-paper-100 p-4 sm:p-5 font-sans text-[10px] sm:text-xs">
      <div className="flex items-center justify-between mb-3">
        <div className="font-display font-semibold text-sm">Student Records</div>
        <div className="flex items-center gap-1.5 rounded-full bg-indigo-500/15 text-indigo-300 px-2.5 py-1 font-medium">
          <HiOutlineDocumentArrowDown className="h-3 w-3" /> Bulk Import
        </div>
      </div>
      <div className="rounded-xl bg-ink-800 border border-white/[0.06] overflow-hidden">
        <div className="grid grid-cols-4 gap-2 px-3 py-2 text-[9px] uppercase tracking-wide text-mist-500 border-b border-white/[0.06]">
          <span>Name</span><span>Dept</span><span>Session</span><span>Status</span>
        </div>
        {rows.map((r) => (
          <div key={r.name} className="grid grid-cols-4 gap-2 px-3 py-2.5 border-b border-white/[0.04] last:border-0">
            <span className="text-mist-200 truncate">{r.name}</span>
            <span className="text-mist-400">{r.dept}</span>
            <span className="text-mist-400 font-mono">{r.session}</span>
            <span className={`font-medium ${r.status === "Active" ? "text-mint-400" : "text-amber-400"}`}>{r.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TeacherMarksEntryScreen() {
  const rows = [
    { name: "Aarav Mehta", mst1: 18, mst2: 19, assign: 9 },
    { name: "Diya Sharma", mst1: 20, mst2: 18, assign: 10 },
    { name: "Kabir Singh", mst1: 15, mst2: 16, assign: 8 },
    { name: "Isha Patel", mst1: 19, mst2: 20, assign: 10 },
  ];
  return (
    <div className="h-full w-full bg-ink-950 text-paper-100 p-4 sm:p-5 font-sans text-[10px] sm:text-xs">
      <div className="flex items-center justify-between mb-3">
        <div className="font-display font-semibold text-sm">MST-2 · Marks Entry</div>
        <HiOutlineAcademicCap className="h-4 w-4 text-indigo-300" />
      </div>
      <div className="rounded-xl bg-ink-800 border border-white/[0.06] overflow-hidden">
        <div className="grid grid-cols-4 gap-2 px-3 py-2 text-[9px] uppercase tracking-wide text-mist-500 border-b border-white/[0.06]">
          <span>Student</span><span>MST-1</span><span>MST-2</span><span>Assignment</span>
        </div>
        {rows.map((r) => (
          <div key={r.name} className="grid grid-cols-4 gap-2 px-3 py-2.5 border-b border-white/[0.04] last:border-0 items-center">
            <span className="text-mist-200 truncate">{r.name}</span>
            <span className="font-mono text-mist-300">{r.mst1}/20</span>
            <span className="rounded-md bg-indigo-500/15 text-indigo-300 px-1.5 py-0.5 font-mono w-fit">{r.mst2}/20</span>
            <span className="font-mono text-mist-300">{r.assign}/10</span>
          </div>
        ))}
      </div>
      <button className="mt-3 w-full rounded-lg bg-indigo-500 text-white font-medium py-2.5 text-[11px]">
        Save Marks
      </button>
    </div>
  );
}

export function StudentReportScreen() {
  return (
    <div className="h-full w-full bg-ink-950 text-paper-100 p-4 sm:p-5 font-sans text-[10px] sm:text-xs flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <HiOutlineBuildingLibrary className="h-4 w-4 text-indigo-300" />
        <span className="font-display font-semibold text-sm">Promotion & Records</span>
      </div>
      <div className="rounded-xl bg-ink-800 border border-white/[0.06] p-3.5 flex items-center justify-between">
        <div>
          <div className="text-mist-400 text-[9px]">Current Session</div>
          <div className="font-medium text-sm mt-0.5">Semester 5 · 2023-27</div>
        </div>
        <span className="rounded-full bg-mint-500/15 text-mint-400 px-2.5 py-1 font-medium">Eligible</span>
      </div>
      <div className="rounded-xl bg-ink-800 border border-white/[0.06] p-3.5">
        <div className="text-mist-300 font-medium mb-2">Fee Verification</div>
        <div className="flex items-center justify-between text-mist-300">
          <span>Semester 5 fees</span>
          <span className="text-mint-400 font-medium">Verified</span>
        </div>
      </div>
      <div className="rounded-xl bg-ink-800 border border-white/[0.06] p-3.5 flex-1">
        <div className="text-mist-300 font-medium mb-2">Document Center</div>
        <div className="space-y-2">
          {["Semester 4 Report Card.pdf", "Bonafide Certificate.pdf"].map((d) => (
            <div key={d} className="flex items-center justify-between text-mist-300">
              <span className="truncate">{d}</span>
              <HiOutlineDocumentArrowDown className="h-3.5 w-3.5 text-indigo-300 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
