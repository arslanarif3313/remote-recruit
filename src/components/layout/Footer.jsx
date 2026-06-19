import { images } from '../../assets/images'
import logoSvg from '../../assets/Logo.svg'

const FOOTER_HEIGHT = 634.414

const socialLinks = [
  { href: '#', label: 'Facebook', icon: images.socialFacebook },
  { href: '#', label: 'Instagram', icon: images.socialInstagram },
  { href: '#', label: 'X', icon: images.socialX },
  { href: '#', label: 'Twitter', icon: images.socialTwitter },
  { href: '#', label: 'LinkedIn', icon: images.socialLinkedin },
  { href: '#', label: 'Snapchat', icon: images.socialSnapchat },
]

export default function Footer() {
  return (
    <footer className="relative z-20 -mt-12 w-full md:-mt-16">
      <div className="relative h-[634px] w-full">
        <img
          src={images.footer}
          alt=""
          width={1440}
          height={FOOTER_HEIGHT}
          className="absolute inset-x-0 top-0 h-[634px] w-full object-cover object-top"
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex h-[634px] w-full max-w-[1440px] flex-col justify-between px-5 pb-8 md:px-[200px] md:pt-[319px]">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <img
              src={logoSvg}
              alt="RemoteRecruit"
              className="h-[50px] w-auto md:h-[60px]"
              loading="lazy"
              decoding="async"
            />

            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-ball-paypal transition-opacity hover:opacity-80"
                >
                  <img src={item.icon} alt="" className="h-4 w-4 md:h-5 md:w-5" loading="lazy" decoding="async" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-auto border-t border-footer-divider/50 pt-8">
            <div className="flex justify-center">
              <img
                src={images.footerIcon}
                alt=""
                className="h-8 w-10"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
