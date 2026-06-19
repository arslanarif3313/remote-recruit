import { images } from '../../assets/images'
import FadeIn from '../ui/FadeIn'

export default function Hero() {
  return (
    <section className="relative h-[560px] overflow-hidden md:h-[704px]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={images.heroLightBg}
          alt=""
          className="absolute inset-0 h-full w-full object-fill"
        />
        <img
          src={images.heroDarkBg}
          alt=""
          className="absolute inset-0 h-full w-full object-fill"
        />

        <img
          src={images.heroTopEllipse}
          alt=""
          className="absolute h-[524px] w-[524px] max-w-none -top-[367px] -left-[6px]"
        />

        <img
          src={images.heroBottomEllipse}
          alt=""
          className="absolute top-[372px] left-[632px] hidden h-[524px] w-[524px] max-w-none md:block"
        />
        <img
          src={images.heroBottomEllipse}
          alt=""
          className="absolute top-[55%] -right-32 h-[320px] w-[320px] max-w-none md:hidden"
        />
      </div>

      <div className="relative mx-auto max-w-[1040px] px-5 pt-[120px] text-center md:px-0 md:pt-[225px]">
        <FadeIn className="mx-auto max-w-[800px]">
          <h1 className="text-[32px] leading-tight font-bold text-white md:text-[53px] md:leading-[68px]">
            RemoteRecruit&apos;s Difference
          </h1>
          <p className="mt-4 text-base leading-8 font-medium text-white/80 md:mt-6 md:text-xl md:leading-8">
            RemoteRecruit is connecting the world with an easy-to-use platform that lets full-time,
            part-time, and freelance workers showcase their talents to businesses that need them.
            With no paywalls, no fees, and no barriers, there&apos;s nothing but you, your talents,
            and the next step in your career.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
