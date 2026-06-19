export default function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-[18px] bg-badge px-5 py-2.5 text-xs font-semibold tracking-wide text-navy/80">
      {children}
    </span>
  )
}
