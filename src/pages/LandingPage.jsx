import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Hero from '../components/sections/Hero'
import FeaturesIntro from '../components/sections/FeaturesIntro'
import FeatureGlobalReach from '../components/sections/FeatureGlobalReach'
import FeatureFeeFree from '../components/sections/FeatureFeeFree'
import FeatureCustomProfile from '../components/sections/FeatureCustomProfile'
import CtaSection from '../components/sections/CtaSection'
import FaqSection from '../components/sections/FaqSection'
import PricingSection from '../components/sections/PricingSection'
import ScrollToTop from '../components/ui/ScrollToTop'

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturesIntro />
        <FeatureGlobalReach />
        <FeatureFeeFree />
        <FeatureCustomProfile />
        <CtaSection />
        <FaqSection />
        <PricingSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
