export default function PhoneFrame({ children, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <div className="rounded-[2rem] border-[6px] border-ink-800 bg-ink-800 shadow-card-light overflow-hidden">
        <div className="relative aspect-[9/19] bg-ink-950 overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-5 flex items-center justify-center z-10">
            <div className="h-3.5 w-20 rounded-full bg-ink-800" />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
