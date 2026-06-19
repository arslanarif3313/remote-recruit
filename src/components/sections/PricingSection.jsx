import { images } from '../../assets/images'
import { basicPlanFeatures, premiumPlanFeatures } from '../../data/content'
import FeatureLine from '../ui/FeatureLine'
import FadeIn from '../ui/FadeIn'

/**
 * The coloured spot (160×180, border-radius 16px) that sits behind
 * the plan name/price text — positioned absolute at top:32 left:32.
 */
function PriceDetailSpot({ primary, secondary, gradient = false }) {
  return (
    <div
      className="absolute"
      style={{
        top: 32,
        left: 32,
        width: 160,
        height: 180,
        borderRadius: 16,
        backgroundColor: '#ECF2FF',
      }}
    >
      <div className="flex h-full flex-col items-center justify-center">
        <span
          className={`text-[32px] leading-[45px] font-semibold ${
            gradient ? 'text-gradient-brand' : 'text-blue'
          }`}
        >
          {primary}
        </span>
        <span className="text-xl font-medium text-navy/40">{secondary}</span>
      </div>
    </div>
  )
}

function BasicCard() {
  return (
    <div
      className="relative rounded-[28px] bg-white"
      style={{
        boxShadow: '-15px 50px 150px rgba(49, 89, 211, 0.12)',
        minHeight: 320,
      }}
    >
      {/* Detail spot — absolute, no padding offset needed */}
      <PriceDetailSpot primary="Free" secondary="Basic" />

      {/* Feature list — offset to clear the spot (160 + 32 left + 24 gap) */}
      <div
        className="flex flex-col gap-4 pt-8 pb-0"
        style={{ paddingLeft: 216, paddingRight: 32 }}
      >
        {basicPlanFeatures.map((feature) => (
          <FeatureLine
            key={feature.label}
            label={feature.label}
            included={feature.included}
            multiline={feature.multiline}
          />
        ))}
      </div>

      {/* Get Started — outline button */}
      <div style={{ padding: '24px 32px 32px' }}>
        <button
          type="button"
          className="w-full text-xl font-semibold text-blue-dark transition-colors hover:bg-detail/30"
          style={{
            height: 72,
            borderRadius: 24,
            border: '2px solid #52B4DA',
            background: 'transparent',
          }}
        >
          Get Started
        </button>
      </div>
    </div>
  )
}

function PremiumCard() {
  return (
    <div
      className="relative rounded-[28px] bg-white"
      style={{
        boxShadow: '-15px 50px 150px rgba(49, 89, 211, 0.12)',
        minHeight: 320,
      }}
    >
      {/* Premium Tag — width:146 height:44 top:10 left:39 radius:22 color:#C2EEFF */}
      <div
        className="absolute"
        style={{
          top: 10,
          left: 39,
          width: 146,
          height: 44,
          borderRadius: 22,
          backgroundColor: '#C2EEFF',
          boxShadow: '0px 4px 4px rgba(67, 145, 193, 0.208)',
          zIndex: 2,
        }}
      >
        {/* White circle — 36×36, top:4 left:4, flame centered inside */}
        <div
          style={{
            position: 'absolute',
            top: 4,
            left: 4,
            width: 36,
            height: 36,
            borderRadius: '50%',
            backgroundColor: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <img
            src={images.premiumFlame}
            alt=""
            style={{ width: 26, height: 26, objectFit: 'cover' }}
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* "Premium" label — vertically centred, right of the icon */}
        <span
          className="absolute font-semibold tracking-wide text-navy"
          style={{
            top: '50%',
            left: 48,
            transform: 'translateY(-50%)',
            fontSize: 15,
            whiteSpace: 'nowrap',
          }}
        >
          Premium
        </span>
      </div>

      {/* Price detail spot — same spec as basic: top:32 left:32 160×180 */}
      <PriceDetailSpot primary="$79.99" secondary="Per Month" gradient />

      {/* Feature list — offset to clear the spot, extra top padding for the tag */}
      <div
        className="flex flex-col gap-4 pb-0"
        style={{
          paddingTop: 64,  /* extra room above the spot to account for the tag */
          paddingLeft: 216,
          paddingRight: 32,
        }}
      >
        {premiumPlanFeatures.map((feature) => (
          <FeatureLine key={feature} label={feature} included />
        ))}
      </div>

      {/* Get Started — filled gradient, rectangle 59 spec */}
      <div style={{ padding: '24px 32px 32px' }}>
        <button
          type="button"
          className="w-full text-xl font-semibold text-white transition-opacity hover:opacity-90 active:scale-[0.99]"
          style={{
            height: 72,
            borderRadius: 24,
            background: 'linear-gradient(133deg, #52B4DA 5.63%, #1F3F85 106.18%)',
            boxShadow: '10px 0px 50px rgba(49, 88, 211, 0.28)',
          }}
        >
          Get Started
        </button>
      </div>
    </div>
  )
}

export default function PricingSection() {
  return (
    <section className="relative z-30 px-5 md:px-[200px]">
      {/* Title */}
      <div className="bg-white pt-16 md:pt-20">
        <FadeIn className="relative mx-auto max-w-[1040px] text-center">
          <h2 className="text-[28px] leading-tight font-medium text-navy md:text-[44px] md:leading-[55px]">
            Help Is One Click Away
          </h2>
        </FadeIn>
      </div>

      {/* Cards — overlap into the footer wave */}
      <div className="relative z-40 mx-auto mt-8 grid max-w-[1040px] translate-y-2 gap-8 md:mt-10 md:translate-y-4 md:gap-10 lg:grid-cols-2 lg:translate-y-6 mb-[-160px] md:mb-[-200px] lg:mb-[-240px]">
        <FadeIn delay={0.05}>
          <BasicCard />
        </FadeIn>
        <FadeIn delay={0.1}>
          <PremiumCard />
        </FadeIn>
      </div>
    </section>
  )
}
