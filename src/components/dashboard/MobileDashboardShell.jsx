import { Link } from 'react-router-dom'
import { images } from '../../assets/images'
import { DashboardIcon } from './DashboardIcons'

export function MobileDashboardHeader() {
  return (
    <header className="bg-blue-dark">
      <div className="flex h-[56px] items-center justify-between px-[15px]">
        <img src={images.applicationLogo} alt="RemoteRecruit" className="h-[32px] w-[51px] object-contain" />
        <button
          type="button"
          className="rounded-full bg-[#ffed43] px-[14px] py-[6px] text-[11px] font-semibold text-[#11142d]"
        >
          Get Premium
        </button>
        <button type="button" aria-label="Open menu" className="text-white">
          <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true">
            <path d="M0 1H22M0 8H22M0 15H22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  )
}

export function MobileBottomNav({ active = 'jobs' }) {
  const items = [
    { id: 'find', label: 'Find', icon: 'search' },
    { id: 'jobs', label: 'Jobs', icon: 'briefcase' },
    { id: 'profile', label: 'Profile', icon: 'user' },
    { id: 'messages', label: 'Messages', icon: 'mail' },
    { id: 'help', label: 'Help', icon: 'help' },
  ]

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto flex h-[56px] max-w-[430px] items-center justify-around border-t border-[#eef1f8] bg-white px-[8px]">
      {items.map((item) => (
        <a
          key={item.id}
          href="#"
          className={`flex flex-col items-center gap-[2px] text-[10px] font-medium ${
            item.id === active ? 'text-blue-dark' : 'text-muted-light'
          }`}
        >
          <DashboardIcon name={item.icon} className="h-[18px] w-[18px]" />
          {item.label}
        </a>
      ))}
    </nav>
  )
}

export function MobileBackLink({ to = '/' }) {
  return (
    <Link to={to} className="inline-flex items-center gap-[6px] text-[13px] font-medium text-blue-dark">
      <span aria-hidden="true">←</span>
      Back
    </Link>
  )
}
