import { Link } from 'react-router-dom'
import { images } from '../../assets/images'
import { sidebarNav } from '../../data/dashboard'
import { DashboardIcon, IconChevronDown } from './DashboardIcons'

function WatchVideoButton() {
  return (
    <button
      type="button"
      aria-label="Watch Video"
      className="mt-[16px] inline-flex h-[37.252px] w-[157.796px] items-center justify-center gap-[8px] rounded-[18.626px] bg-[#1E3E85] pl-[9px] pr-[14px] shadow-[12.949px_4.709px_58.86px_rgba(49,89,211,0.2)]"
    >
      <span className="flex h-[27.835px] w-[28.253px] shrink-0 items-center justify-center rounded-full bg-white">
        <svg width="10" height="13" viewBox="0 0 10 13" fill="none" aria-hidden="true" className="ml-[1px]">
          <path d="M1.2 0.6V12.4L9.2 6.5L1.2 0.6Z" fill="#FFC628" />
        </svg>
      </span>
      <span className="text-[12px] font-semibold leading-none tracking-[0.01em] text-white">Watch Video</span>
    </button>
  )
}

function PremiumPromoCard() {
  return (
    <div
      className="relative overflow-visible rounded-[24px] px-[20px] pt-[24px] pb-[22px]"
      style={{
        background: 'linear-gradient(145deg, #52b4da 0%, #3f7eb8 38%, #1e3e85 38%, #17356f 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px] opacity-[0.14]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, transparent, transparent 12px, rgba(255,255,255,0.14) 12px, rgba(255,255,255,0.14) 24px)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        <h3 className="max-w-[170px] text-center text-[15px] font-semibold leading-[22px] text-white">
          Why You Should
          <br />
          Try Premium
        </h3>

        <WatchVideoButton />
      </div>

      <img
        src={images.moneyBack}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-[6px] -right-[6px] z-20 h-[56px] w-[64px] object-contain"
      />
    </div>
  )
}

function SidebarCard({ children, className = '' }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[24px] px-[16px] py-[18px] ${className}`}
      style={{
        background: 'linear-gradient(140deg, #4d7db8 0%, #336da6 42%, #1e3e85 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(255,255,255,0.12) 10px, rgba(255,255,255,0.12) 20px)',
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}

function UsageBar({ label, used, total }) {
  const pct = `${(used / total) * 100}%`
  return (
    <div>
      <div className="mb-[6px] flex items-center justify-between text-[11px] font-medium leading-[16px] text-white">
        <span>{label}</span>
        <span>
          {used}/{total}
        </span>
      </div>
      <div className="h-[6px] rounded-full bg-[rgba(17,20,45,0.5)]">
        <div className="h-full rounded-full bg-white" style={{ width: pct }} />
      </div>
    </div>
  )
}

export default function DashboardSidebar({ compact = false }) {
  return (
    <aside
      className={`flex shrink-0 flex-col bg-blue-dark text-white ${compact ? 'w-[72px]' : 'w-[256px]'}`}
    >
      <div className={`flex flex-col ${compact ? 'items-center px-3 pt-6' : 'px-[29px] pt-[47px]'}`}>
        <Link to="/">
          <img
            src={images.applicationLogo}
            alt="RemoteRecruit"
            className={`object-contain ${compact ? 'h-[48px] w-[76px]' : 'h-[77px] w-[123px]'}`}
            loading="eager"
            decoding="async"
          />
        </Link>
      </div>

      <nav className={`mt-[42px] flex flex-1 flex-col gap-[6px] ${compact ? 'px-2' : 'px-[18px]'}`}>
        {sidebarNav.map((item) => (
          <a
            key={item.label}
            href="#"
            className={`relative flex items-center gap-3 rounded-[12px] px-[14px] py-[12px] text-[14px] font-medium leading-[21px] transition-colors ${
              item.active
                ? 'bg-[rgba(82,180,218,0.22)] text-white'
                : 'text-[rgba(245,247,254,0.82)] hover:bg-white/8'
            } ${compact ? 'justify-center px-2' : ''}`}
          >
            <DashboardIcon name={item.icon} className="shrink-0 opacity-90" />
            {!compact && <span className="flex-1">{item.label}</span>}
            {!compact && item.badge != null && (
              <span className="flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-blue px-[6px] text-[11px] font-semibold">
                {item.badge}
              </span>
            )}
          </a>
        ))}
      </nav>

      {!compact && (
        <div className="mx-[16px] mb-[20px] mt-auto space-y-[16px]">
          <PremiumPromoCard />

          <SidebarCard className="pb-[16px]">
            <p className="text-[18px] font-semibold leading-[27px] text-white">Basic</p>

            <div className="mt-[14px] space-y-[12px]">
              <UsageBar label="Free Messages" used={1} total={5} />
              <UsageBar label="Free Invites" used={1} total={5} />
            </div>

            <button
              type="button"
              className="mt-[16px] h-[40px] w-full rounded-full bg-[#ffed43] text-[14px] font-semibold text-[#11142d]"
            >
              Upgrade
            </button>

            <button
              type="button"
              className="mt-[12px] w-full text-center text-[12px] font-medium text-[#ffed43] underline decoration-[#ffed43] underline-offset-[3px]"
            >
              Why you should try premium?
            </button>
          </SidebarCard>

          <div className="flex items-center gap-[12px] px-[4px] py-[8px]">
            <div className="h-[40px] w-[40px] shrink-0 overflow-hidden rounded-full">
              <img
                src={images.femaleAvatar}
                alt="Bungie"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-semibold leading-[21px] text-white">Bungie</p>
              <p className="text-[12px] leading-[18px] text-[#52b4da]">Premium</p>
            </div>
            <div className="flex shrink-0 flex-col items-center gap-[2px] text-[#52b4da]">
              <IconChevronDown className="h-[8px] w-[8px] rotate-180 opacity-80" />
              <IconChevronDown className="h-[8px] w-[8px] opacity-80" />
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
