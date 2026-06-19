import { images } from '../../assets/images'
import FadeIn from '../ui/FadeIn'
import { BrandBall } from '../ui/DecorativeBall'

const CTA_IMAGE_W = 676
const CTA_IMAGE_H = 496
const CTA_CANVAS_PAD = 5
/** Visible height; image top-aligned, bottom overflow clipped */
const CTA_VISIBLE_H = 496
const CTA_CANVAS_W = CTA_IMAGE_W + CTA_CANVAS_PAD
const CTA_CANVAS_H = CTA_VISIBLE_H + CTA_CANVAS_PAD * 2

function CtaCopy() {
  return (
    <>
      <p className="text-base font-semibold tracking-wide text-blue-dark">Are you ready?</p>
      <h2 className="mt-2 text-[32px] leading-tight font-semibold text-navy md:text-[44px] md:leading-[57px]">
        Help is only a few clicks away!
      </h2>
      <p className="mt-4 max-w-[331px] text-lg leading-[33px] text-muted-light">
        Click Below to get set up super quickly and find help now!
      </p>
      <button
        type="button"
        className="relative mt-8 inline-flex h-[61px] w-[180px] items-center justify-center transition-transform hover:scale-[1.02] active:scale-[0.98]"
      >
        <img src={images.ctaButton} alt="" className="absolute inset-0 h-full w-full" loading="lazy" decoding="async" />
        <span className="relative pl-10 text-base font-medium text-blue-dark">Get Started</span>
      </button>
    </>
  )
}

function CtaImageGroup({ className = '' }) {
  return (
    <div className={`relative ${className}`} style={{ width: CTA_CANVAS_W, height: CTA_CANVAS_H }}>
      <img
        src={images.ctaEllipseImageBottom}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 h-[311px] w-[493px] max-w-none"
        style={{ left: 300, bottom: -50 }}
      />

      <img
        src={images.ctaSun}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 z-30 h-[53px] w-[53px] -translate-x-1/2"
        style={{ bottom: CTA_CANVAS_H + 8 }}
      />

      {/* White canvas — top-right rounded only, no left pad, bottom clip */}
      <div className="absolute inset-0 z-10 overflow-hidden rounded-tr-[40px] bg-white shadow-[15px_44px_108px_rgba(49,89,211,0.12)]">
        <img
          src={images.ctaFindWork}
          alt="RemoteRecruit Find Work dashboard preview"
          className="absolute max-w-none select-none rounded-none"
          style={{
            width: CTA_IMAGE_W,
            height: CTA_IMAGE_H,
            top: CTA_CANVAS_PAD,
            left: 0,
          }}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  )
}

export default function CtaSection() {
  return (
    <section className="relative w-full overflow-x-clip pb-12 lg:h-[610px] lg:overflow-hidden lg:pb-0">
      <div className="pointer-events-none absolute inset-0 bg-gradient-cta" aria-hidden="true" />

      <img
        src={images.ctaEllipseRight}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 hidden h-auto w-[380px] max-w-none md:block"
      />
      <img
        src={images.ctaEllipseTopRight}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 hidden h-[229px] w-[236px] max-w-none md:block"
      />
      <img
        src={images.ctaEllipseGlowBl}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 hidden h-[321px] w-[321px] max-w-none md:block"
      />

      {/* Image + canvas pinned to section bottom — dashboard cuts off at canvas bottom edge */}
      <div className="absolute bottom-0 left-0 z-20 hidden lg:block">
        <CtaImageGroup />
      </div>

      {/* Desktop copy — right side only */}
      <div className="relative mx-auto hidden h-[610px] w-full max-w-[1440px] lg:block">
        <FadeIn className="absolute top-[141px] left-[762px] z-20 w-[390px]">
          <CtaCopy />
        </FadeIn>

        <BrandBall
          size={29}
          className="pointer-events-none absolute bottom-8 left-[1120px] z-30 hidden lg:flex"
        />
      </div>

      {/* Tablet / mobile — image flush left, bottom-aligned */}
      <div className="relative py-12 lg:hidden">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:gap-12">
          <FadeIn className="relative shrink-0 self-start md:self-end">
            <CtaImageGroup />
          </FadeIn>
          <FadeIn delay={0.08} className="relative w-full max-w-[390px] px-5 md:px-10">
            <CtaCopy />
            <BrandBall size={29} className="absolute -right-2 -bottom-2 z-10 md:hidden" />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
