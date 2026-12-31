export default function BrowserFrame({ children, className = "", url = "app.veltra.io/admin" }) {
  return (
    <div className={`rounded-xl border border-mist-100 dark:border-white/[0.08] bg-white dark:bg-ink-800 shadow-card overflow-hidden ${className}`}>
      <div className="flex items-center gap-3 border-b border-mist-100 dark:border-white/[0.06] bg-paper-200/60 dark:bg-ink-700/60 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-coral-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-mint-400/80" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-1.5 rounded-md bg-white/70 dark:bg-ink-600/60 px-3 py-1 text-[11px] font-mono text-mist-400 dark:text-mist-300 max-w-xs w-full justify-center">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="text-mint-500 shrink-0">
              <path d="M12 1L4 5v6c0 5 3.5 8 8 11 4.5-3 8-6 8-11V5l-8-4z" fill="currentColor" />
            </svg>
            {url}
          </div>
        </div>
      </div>
      <div className="bg-ink-950">{children}</div>
    </div>
  );
}
