import { Link } from 'react-router-dom'
import { images } from '../../assets/images'
import { categoryTabs } from '../../data/dashboard'

const tabIcons = {
  employees: images.employeesIcon,
  invites: images.invitesIcon,
  shortlisted: images.shortlistedIcon,
  rejected: images.rejectedIcon,
}

const activeCardClass =
  'flex h-[100.356px] w-full min-w-0 items-center gap-[9.89px] rounded-[6.6px] border-[0.66px] border-[#FFC700] bg-[#11142D] p-[26.38px] shadow-[0_6.6px_13.19px_0_rgba(0,0,0,0.15)]'

const inactiveCardClass =
  'flex h-[100.356px] w-full min-w-0 items-center gap-[9.89px] rounded-[6.6px] border-[0.66px] border-[#979797] bg-white p-[26.38px]'

const mobileActiveCardClass =
  'flex h-[61px] w-[144px] shrink-0 items-center gap-[8px] rounded-[6px] border border-[#FFC700] bg-[#11142D] px-[12px] py-[10px] shadow-[0_4px_8px_rgba(0,0,0,0.12)]'

const mobileInactiveCardClass =
  'flex h-[61px] w-[144px] shrink-0 items-center gap-[8px] rounded-[6px] border border-[#979797] bg-white px-[12px] py-[10px]'

export default function CategoryTabs({ activeId = 'new', mobile = false }) {
  if (mobile) {
    return (
      <div className="w-full">
        <p className="mb-[10px] text-[13px] font-semibold leading-[20px] text-blue-dark">Key Categories:</p>
        <div className="-mx-[15px] overflow-x-auto px-[15px] pb-[4px]">
          <div className="flex w-max gap-[8px]">
            {categoryTabs.map((tab) => {
              const active = tab.id === activeId
              const className = active ? mobileActiveCardClass : mobileInactiveCardClass

              const content = (
                <>
                  <img
                    src={tabIcons[tab.icon]}
                    alt=""
                    aria-hidden="true"
                    className="h-[24px] w-[24px] shrink-0 object-contain"
                  />
                  <div className="min-w-0">
                    <p className={`truncate text-[12px] font-semibold leading-[16px] ${active ? 'text-white' : 'text-navy'}`}>
                      {tab.label}
                    </p>
                    <p
                      className={`truncate text-[10px] leading-[14px] ${
                        active ? tab.countClass || 'text-[#22c55e]' : 'text-muted-light'
                      }`}
                    >
                      {tab.count}
                    </p>
                  </div>
                </>
              )

              return tab.href ? (
                <Link key={tab.id} to={tab.href} className={className}>
                  {content}
                </Link>
              ) : (
                <div key={tab.id} className={className}>
                  {content}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full">
      <p className="mb-[14px] text-[16px] font-semibold leading-[24px] text-blue-dark">Key Categories:</p>
      <div className="grid w-full grid-cols-4 gap-[16px]">
        {categoryTabs.map((tab) => {
          const active = tab.id === activeId
          const className = active ? activeCardClass : inactiveCardClass

          const content = (
            <>
              <img
                src={tabIcons[tab.icon]}
                alt=""
                aria-hidden="true"
                className="h-[39px] w-[40px] shrink-0 object-contain"
              />
              <div className="min-w-0">
                <p className={`text-[16px] font-semibold leading-[24px] ${active ? 'text-white' : 'text-navy'}`}>
                  {tab.label}
                </p>
                <p
                  className={`mt-[4px] text-[13px] leading-[20px] ${
                    active ? tab.countClass || 'text-[#22c55e]' : 'text-muted-light'
                  }`}
                >
                  {tab.count}
                </p>
              </div>
            </>
          )

          return tab.href ? (
            <Link key={tab.id} to={tab.href} className={className}>
              {content}
            </Link>
          ) : (
            <div key={tab.id} className={className}>
              {content}
            </div>
          )
        })}
      </div>
    </div>
  )
}
