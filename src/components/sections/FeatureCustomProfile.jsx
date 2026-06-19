import { images } from '../../assets/images'
import { profileTags } from '../../data/content'
import Badge from '../ui/Badge'
import FadeIn from '../ui/FadeIn'
import { AvatarBall, BrandBall } from '../ui/DecorativeBall'
import ProfileTag from '../ui/ProfileTag'

export default function FeatureCustomProfile() {
  return (
    <section className="bg-white px-5 py-12 md:px-[186px] md:py-20">
      <div className="mx-auto grid max-w-[1067px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <FadeIn>
          <Badge>Custom Profile</Badge>
          <h3 className="mt-6 text-[28px] leading-tight font-medium text-navy md:text-[40px] md:leading-[52px]">
            Showcase Your Talents
          </h3>
          <p className="mt-6 text-base leading-8 text-navy-muted md:text-[19px] md:leading-[35px]">
            Personalize your profile with everything that makes you unique. Add an introductory
            video and other media for a personal touch that stands out to employers and candidates.
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="relative mx-auto w-full max-w-[451px]">
          <BrandBall size={22} className="absolute -top-1 -left-3 z-20" />
          <div className="relative ml-auto w-[355px] max-w-full rounded-[34px] border border-border-soft bg-white shadow-[var(--shadow-card)]">
            <div className="relative overflow-hidden rounded-t-[34px]">
              <img
                src={images.video}
                alt="Introductory video preview"
                className="w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="flex flex-wrap gap-2 px-5 py-4">
              {profileTags.map((tag) => (
                <ProfileTag key={tag.label} label={tag.label} highlighted={tag.highlighted} />
              ))}
            </div>
          </div>

          <div className="absolute top-[55%] -left-4 z-10 hidden w-[280px] md:block lg:-left-16 lg:w-[352px]">
            <div className="flex items-center gap-3 rounded-full border border-border-soft bg-white px-2 py-1.5 shadow-[var(--shadow-card-sm)]">
              <AvatarBall>
                <img src={images.avatar} alt="" className="h-full w-full rounded-[30px] object-cover" loading="lazy" decoding="async" />
              </AvatarBall>
              <div className="pr-4">
                <p className="text-xs font-semibold text-blue-dark">Past Client Feedback</p>
                <p className="text-[17px] leading-6 font-medium text-navy">Best Developer Ever!</p>
              </div>
            </div>
          </div>

          <div className="absolute top-[38%] -right-2 z-10 hidden md:block lg:-right-8">
            <div className="h-[91px] w-[91px] overflow-hidden rounded-[45.5px] bg-ball-brand p-1 shadow-[14px_41px_50px_rgba(49,89,211,0.07)]">
              <img src={images.avatar} alt="" className="h-full w-full rounded-[37px] object-cover" loading="lazy" decoding="async" />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
