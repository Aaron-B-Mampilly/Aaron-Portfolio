export function TerminalWindow({ title, children, className = '', tabs = null }) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-edge bg-panel shadow-[0_20px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(124,92,255,0.05)] backdrop-blur-[10px] ${className}`}
    >
      {tabs}
      <div className="flex items-center justify-between border-b border-edge bg-panel-head px-4 py-3 select-none">
        <div className="flex gap-1.5">
          <span className="size-3 rounded-full bg-[#FF5F56]" />
          <span className="size-3 rounded-full bg-[#FFBD2E]" />
          <span className="size-3 rounded-full bg-[#27C93F]" />
        </div>
        <span className="font-mono text-xs text-ink-muted">{title}</span>
      </div>
      {children}
    </div>
  )
}
