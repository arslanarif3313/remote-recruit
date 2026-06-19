import { images } from '../../assets/images'

export default function Logo({ className = '' }) {
  return (
    <a href="#" className={`inline-flex shrink-0 ${className}`} aria-label="RemoteRecruit home">
      <img
        src={images.logo}
        alt="RemoteRecruit"
        width={123}
        height={50}
        className="h-[50px] w-[123px]"
        loading="eager"
        decoding="async"
      />
    </a>
  )
}
