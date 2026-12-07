const TONE = {
  Requested: "bg-amber-100 text-amber-800 ring-amber-300/60",
  Accepted: "bg-sky-100 text-sky-800 ring-sky-300/60",
  "On the way": "bg-indigo-100 text-indigo-800 ring-indigo-300/60",
  "In Progress": "bg-violet-100 text-violet-800 ring-violet-300/60",
  Completed: "bg-brand-soft text-brand-deep ring-emerald-300/60",
  Cancelled: "bg-red-100 text-red-700 ring-red-300/60",
};

export default function StatusBadge({ status }) {
  const active = status !== "Completed" && status !== "Cancelled";
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ring-1 ${TONE[status] || "bg-slate-100 text-slate-700"}`}>
      <span className={`h-1.5 w-1.5 rounded-full bg-current ${active ? "animate-pulse" : ""}`} />
      {status}
    </span>
  );
}
