import { images } from '../../assets/images'
import { premiumMembershipFeatures } from '../../data/content'
import Badge from '../ui/Badge'
import FadeIn from '../ui/FadeIn'
import { BrandBadge, BrandBall, PayPalBall } from '../ui/DecorativeBall'

export default function FeatureFeeFree() {
  return (
    <section className="bg-white px-5 py-12 md:px-[186px] md:py-20">
      <div className="mx-auto grid max-w-[1067px] items-start gap-12 lg:grid-cols-[355px_1fr] lg:gap-[51px]">
        <FadeIn className="order-2 lg:order-1">
          <div className="relative w-[355px] max-w-full">
            <BrandBall size={22} className="absolute -top-1 -left-10 z-20" />

            <div className="relative h-[500px] w-[355px] max-w-full overflow-visible rounded-[34px] border border-dashed border-[#F6F4FF] bg-white shadow-[14px_41px_100px_rgba(49,89,211,0.12)]">
              <div className="px-8 pt-8">
                <p className="text-xs font-semibold tracking-wider text-label uppercase">
                  Your Membership Tier
                </p>
                <p className="mt-1 text-xl font-semibold tracking-wide text-gradient-brand">Premium</p>
                <p className="mt-6 text-[10px] font-bold tracking-wider text-navy/50 uppercase">
                  Features
                </p>
                <ul className="mt-4 space-y-3">
                  {premiumMembershipFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <img
                        src={images.checkIcon}
                        alt=""
                        className="mt-0.5 h-4 w-4 shrink-0"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="text-sm leading-5 text-[rgba(50,52,69,0.9)]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <BrandBadge className="absolute top-1/2 -right-10 z-10 hidden -translate-y-1/2 md:flex">
                <img src={images.rrBadge} alt="" className="h-10 w-10" loading="lazy" decoding="async" />
              </BrandBadge>
            </div>

            <div className="absolute top-[402px] -left-20 z-10 h-[73px] w-[352px] rounded-[36.5px] border border-dashed border-[#F8F4FF] bg-white shadow-[14px_10px_30px_rgba(49,89,211,0.12)]">
              <PayPalBall className="absolute left-4 top-[6px]" />
              <img
                src={images.paypal}
                alt=""
                className="absolute left-[35px] top-[22px] h-[28px] w-[23.74px]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute left-[88px] top-[14px]">
                <p className="text-xs font-semibold text-blue-dark">Upcoming Payment In…</p>
                <p className="text-[17px] leading-6 font-medium text-navy">14 Days - $79.99</p>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="order-1 lg:order-2">
          <Badge>Actually Fee Free</Badge>
          <h3 className="mt-6 text-[28px] leading-tight font-medium text-navy md:text-[40px] md:leading-[52px]">
            Fee-Free Forever
          </h3>
          <p className="mt-6 max-w-[506px] text-base leading-8 text-navy-muted md:text-[19px] md:leading-[35px]">
            We don&apos;t charge you fees and we don&apos;t put up paywalls. We&apos;re the bridge
            that connects job opportunities with the best candidates, with no middleman involved.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
