import { images } from '../../assets/images'
import Badge from '../ui/Badge'
import FadeIn from '../ui/FadeIn'
import { AvatarBall, BrandBadge, BrandBall } from '../ui/DecorativeBall'

function ProfilePill({ role, name, roleColor = 'text-blue-dark' }) {
  return (
    <div className="flex items-center gap-3 rounded-full border border-border-soft bg-white px-2 py-1.5 shadow-[var(--shadow-card-sm)]">
      <AvatarBall>
        <img
          src={images.avatar}
          alt=""
          className="h-full w-full rounded-[30px] object-cover"
          loading="lazy"
          decoding="async"
        />
      </AvatarBall>
      <div className="pr-4">
        <p className={`text-xs font-semibold ${roleColor}`}>{role}</p>
        <p className="text-[17px] leading-6 font-medium text-navy">{name}</p>
      </div>
    </div>
  )
}

export default function FeatureGlobalReach() {
  return (
    <section className="overflow-hidden bg-white px-5 py-12 md:px-[186px] md:py-20">
      <div className="mx-auto grid max-w-[1067px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <FadeIn>
          <Badge>Global Reach</Badge>
          <h3 className="mt-6 text-[28px] leading-tight font-medium text-navy md:text-[40px] md:leading-[52px]">
            The First Fully Global Job Board, Anywhere, Ever
          </h3>
          <p className="mt-6 text-base leading-8 text-navy-muted md:text-[19px] md:leading-[35px]">
            RemoteRecruit connects candidates with opportunities around the world. With today&apos;s
            remote-first workforce, you need to be able to find the best jobs and the best people
            for them, wherever they may be.
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="relative mx-auto w-full max-w-[451px]">
          <BrandBall size={22} className="absolute -top-1 -left-3" />
          <div className="relative ml-auto w-[355px] max-w-full rounded-[34px] border border-border-soft bg-white shadow-[var(--shadow-card)]">
            <img
              src={images.feature1Dashboard}
              alt="RemoteRecruit job search dashboard"
              className="w-full rounded-[34px] object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="absolute top-[35%] -left-4 z-10 hidden w-[280px] md:block lg:-left-16 lg:w-[352px]">
            <ProfilePill role="Python Developer" name="Felonious Gru" />
          </div>
          <div className="absolute top-[58%] left-8 z-10 hidden w-[280px] md:block lg:left-4 lg:w-[352px]">
            <ProfilePill role="Front End Wizard" name="Mel Muselphiem" roleColor="text-blue" />
          </div>

          <BrandBadge className="absolute top-[28%] -right-2 z-10 md:-right-8">
            <img src={images.rrBadge} alt="" className="h-10 w-10" loading="lazy" decoding="async" />
          </BrandBadge>

          <div className="mt-6 space-y-3 md:hidden">
            <ProfilePill role="Python Developer" name="Felonious Gru" />
            <ProfilePill role="Front End Wizard" name="Mel Muselphiem" roleColor="text-blue" />
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
