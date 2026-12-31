export default function LaptopFrame({ children, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <div className="rounded-t-2xl rounded-b-md border-[6px] border-ink-800 bg-ink-800 shadow-card overflow-hidden">
        <div className="flex items-center gap-1.5 bg-ink-800 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-coral-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-mint-400/80" />
        </div>
        <div className="bg-ink-950 aspect-[16/10] overflow-hidden">{children}</div>
      </div>
      <div className="mx-auto h-3 w-[60%] rounded-b-xl bg-gradient-to-b from-ink-700 to-ink-800" />
      <div className="mx-auto h-1.5 w-[78%] rounded-b-lg bg-ink-600/80" />
    </div>
  );
}
