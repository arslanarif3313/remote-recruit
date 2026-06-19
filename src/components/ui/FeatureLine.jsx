import { images } from '../../assets/images'

export default function FeatureLine({ label, included = true, multiline = false }) {
  return (
    <div className={`flex gap-3 ${multiline ? 'items-start' : 'items-center'}`}>
      <img
        src={included ? images.checkIcon : images.checkIconInactive}
        alt=""
        className="h-5 w-5 shrink-0"
        loading="lazy"
        decoding="async"
      />
      <span
        className={`text-base leading-6 ${included ? 'text-feature' : 'text-label'} ${multiline ? 'max-w-[224px]' : ''}`}
      >
        {label}
      </span>
    </div>
  )
}
