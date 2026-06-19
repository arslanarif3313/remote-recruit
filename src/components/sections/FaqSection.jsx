import { faqItems } from '../../data/content'
import FadeIn from '../ui/FadeIn'

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="relative z-10 bg-white px-5 pt-20 pb-16 md:px-[200px] md:pt-28 md:pb-24"
    >
      <FadeIn className="mx-auto max-w-[1040px]">
        <h2 className="text-[32px] leading-tight font-medium text-navy md:text-[40px] md:leading-[52px]">
          Common Questions
        </h2>

        <div className="mt-12 space-y-10 md:mt-16 md:space-y-12">
          {faqItems.map((item) => (
            <article key={item.question} className="max-w-[860px]">
              <h3 className="text-lg font-medium text-navy md:text-[22px] md:leading-[35px]">
                {item.question}
              </h3>
              <p className="mt-3 text-base leading-8 text-muted md:mt-4 md:text-[19px] md:leading-[35px]">
                {item.answer}
              </p>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="mt-12 rounded-2xl border-2 border-blue/70 px-7 py-5 text-base font-semibold text-blue-dark transition-colors hover:bg-detail/40 md:mt-16"
        >
          More Questions
        </button>
      </FadeIn>
    </section>
  )
}
