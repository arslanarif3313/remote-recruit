import { useState, useEffect } from 'react'
import Logo from '../ui/Logo'
import Button from '../ui/Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-blue-dark/95 shadow-md backdrop-blur-sm' : 'bg-transparent'}`}
    >
      <nav
        className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:h-[108px] md:px-[51px]"
        aria-label="Main navigation"
      >
        <Logo />

        <div className="flex items-center gap-6 md:gap-8">
          <a
            href="#"
            className="text-sm font-semibold tracking-wide text-nav-text transition-opacity hover:opacity-80"
          >
            Sign In
          </a>
          <Button className="px-5 py-2.5 text-sm">Sign Up</Button>
        </div>
      </nav>
    </header>
  )
}
