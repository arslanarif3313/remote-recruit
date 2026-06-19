import FadeIn from '../ui/FadeIn'

export default function FeaturesIntro() {
  return (
    <section className="bg-white px-5 py-16 md:px-[200px] md:py-24">
      <FadeIn className="mx-auto max-w-[860px] text-center">
        <h2 className="text-[32px] leading-tight font-medium text-navy md:text-[52px] md:leading-[68px]">
          Smart Features
        </h2>
        <p className="mt-4 text-base leading-8 text-navy-muted md:mt-6 md:text-[19px] md:leading-[35px]">
          Actually beard single-origin coffee, twee 90&apos;s PBR Echo Park sartorial try-hard freegan
          Portland ennui. Selvage jean shorts 90&apos;s, Vice American Apparel try-hard food truck
          Shoreditch fap lomo Wes Anderson. Art party Thundercats High Life Tumblr
        </p>
      </FadeIn>
    </section>
  )
}
