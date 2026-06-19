export default function ProfileTag({ label, highlighted = false }) {
  if (highlighted) {
    return (
      <span className="inline-block h-8 rounded-lg bg-blue-dark pl-3 pr-3 pt-[10px]">
        <span className="block h-3 text-[12px] font-medium leading-[12px] text-white">{label}</span>
      </span>
    )
  }

  return (
    <span className="inline-block h-8 rounded-lg bg-gradient-cta pl-3 pr-3 pt-[10px]">
      <span className="block h-3 text-[12px] font-medium leading-[12px] text-gradient-skill">{label}</span>
    </span>
  )
}
