import { images } from '../../assets/images'
import { IconCheck, IconX } from './DashboardIcons'

function MobileApplicantCard({ applicant }) {
  return (
    <article className="w-full overflow-hidden rounded-[8px] bg-[#f7f8fc] px-[8px] pt-[8px] pb-[8px]">
      <div className="flex flex-col gap-[6px]">
        <div>
          <p className="text-[9px] font-semibold leading-normal text-[#1e3e85]">Cover Letter Video</p>
          <div className="mt-[2px] h-[1px] w-[52px] rounded-full bg-[#ffc628]" />
        </div>

        <div className="overflow-hidden rounded-[4px]">
          <img
            src={images.video}
            alt="Cover letter video preview"
            className="h-[68px] w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="flex items-start justify-between gap-[4px]">
          <div className="min-w-0">
            <p className="truncate text-[9px] font-semibold text-[#1e3e85]">{applicant.name}</p>
            <p className="truncate text-[11px] font-semibold leading-[14px] text-[#11142d]">{applicant.role}</p>
          </div>
          <div className="relative h-[30px] w-[56px] shrink-0">
            <div className="absolute inset-0 rounded-[6px] border border-[#e0e5f9] bg-[#f7f8fc]" />
            <div className="relative flex h-full flex-col items-center justify-center px-[2px] text-center">
              <p className="text-[8px] font-bold leading-[10px] text-[#52b4da]">{applicant.payRange}</p>
              <p className="text-[7px] font-medium leading-[9px] text-[#808191]">{applicant.payUnit}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-[3px]">
          {applicant.skills.slice(0, 2).map((skill) => (
            <span
              key={skill}
              className="rounded-[4px] bg-[#1e3e85] px-[6px] py-[2px] text-[6.5px] font-semibold text-white"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="flex gap-[6px]">
          <button
            type="button"
            className="flex h-[24px] flex-1 items-center justify-center gap-[4px] rounded-[6px] bg-[#35be35] text-[8px] font-bold text-white"
          >
            <IconCheck className="h-[8px] w-[8px]" />
            Shortlist
          </button>
          <button
            type="button"
            className="flex h-[24px] flex-1 items-center justify-center gap-[4px] rounded-[6px] bg-[#c83f3f] text-[8px] font-bold text-white"
          >
            <IconX className="h-[6px] w-[6px]" />
            Reject
          </button>
        </div>
      </div>
    </article>
  )
}

export default function ApplicantCard({ applicant, variant = 'desktop' }) {
  if (variant === 'mobile') {
    return <MobileApplicantCard applicant={applicant} />
  }

  return (
    <article className="w-[296px] overflow-hidden rounded-[12px] bg-[#f7f8fc] px-[17.708px] pt-[16px] pb-[14px]">
      <div className="flex w-full flex-col gap-[12px]">
        <div className="flex flex-col">
          <p className="text-[12px] font-semibold leading-normal text-[#1e3e85]">Cover Letter Video</p>
          <div className="mt-[2px] h-[1.5px] w-[90px] rounded-full bg-[#ffc628]" />
        </div>

        <div className="flex flex-col gap-[12px]">
          <div className="overflow-hidden rounded-[4.897px]">
            <img
              src={images.video}
              alt="Cover letter video preview"
              className="h-[148px] w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="flex flex-col gap-[8px]">
            <div className="flex w-full items-start justify-between gap-[12px]">
              <div className="min-w-0 flex flex-col gap-[2px]">
                <p className="text-[12px] font-semibold leading-normal text-[#1e3e85]">{applicant.name}</p>
                <p className="text-[16px] font-semibold leading-normal text-[#11142d]">{applicant.role}</p>
              </div>

              <div className="relative ml-auto h-[41px] w-[92px] shrink-0">
                <div className="absolute inset-0 rounded-[8.4px] border-[0.84px] border-solid border-[#e0e5f9] bg-[#f7f8fc]" />
                <div className="relative flex h-full flex-col items-center justify-center text-center">
                  <p className="text-[11px] font-bold leading-normal text-[#52b4da]">{applicant.payRange}</p>
                  <p className="text-[10.08px] font-medium leading-[15.12px] text-[#808191]">{applicant.payUnit}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-[3.895px]">
              {applicant.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-[5.214px] border-[0.779px] border-solid border-[#e0e5f9] bg-[#1e3e85] px-[11.685px] py-[3.895px] text-[7.79px] font-semibold leading-[12.138px] text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex w-full items-center gap-[14px]">
            <button
              type="button"
              className="flex h-[32px] w-[122px] items-center justify-center gap-[8px] rounded-[8px] bg-[#35be35] px-[24px] py-[6px] text-[12px] font-bold leading-[20px] text-white"
            >
              <IconCheck className="h-[14px] w-[14px]" />
              Shortlist
            </button>
            <button
              type="button"
              className="flex h-[32px] w-[122px] items-center justify-center gap-[8px] rounded-[8px] bg-[#c83f3f] px-[27px] py-[6px] text-[12px] font-bold leading-[20px] text-white"
            >
              <IconX className="h-[8px] w-[8px]" />
              Reject
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export function ApplicantCardsPanel({ children, className = '' }) {
  return (
    <section
      className={`w-[698px] shrink-0 overflow-hidden rounded-[12px] bg-white shadow-[14px_41px_50px_0px_rgba(49,89,211,0.07)] ${className}`}
    >
      {children}
    </section>
  )
}

export function MobileApplicantCardsPanel({ children }) {
  return (
    <section className="overflow-hidden rounded-[12px] bg-white shadow-[14px_41px_50px_0px_rgba(49,89,211,0.07)]">
      {children}
    </section>
  )
}

export function JobPostBanner({ mobile = false }) {
  if (mobile) {
    return (
      <div className="flex w-full items-center gap-[16px] rounded-[10px] border border-[#52B4DA33] bg-[#EDF6FABF] px-[15px] py-[14px]">
        <div className="flex h-[33px] w-[33px] shrink-0 items-center justify-center rounded-[8px] bg-white shadow-[0_4px_8px_#E1E3F252]">
          <img src={images.bungieLogo} alt="Bungie" className="h-[8px] w-[28px] object-contain" loading="lazy" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-medium leading-[14px] text-muted-light">Your Job Post</p>
          <p className="mt-[2px] text-[13px] font-semibold leading-[18px] text-navy">
            Senior UI/UX Designer needed for ongoing support
          </p>
        </div>
        <button type="button" aria-label="Edit job post" className="shrink-0">
          <img src={images.editIcon} alt="" className="h-[17px] w-[17px] object-contain" />
        </button>
      </div>
    )
  }

  return (
    <div
      className="flex w-full items-center gap-[31.02px] rounded-[13.3px] border-[1.11px] border-[#52B4DA33] bg-[#EDF6FABF] py-[23.27px] pr-[64.26px] pl-[24.38px]"
      style={{ minHeight: '112.291px' }}
    >
      <div
        className="flex shrink-0 items-center justify-center rounded-[8.86px] bg-white shadow-[0_4.43px_8.86px_0_#E1E3F252]"
        style={{ width: '53.183px', height: '53.183px' }}
      >
        <img
          src={images.bungieLogo}
          alt="Bungie"
          className="h-[13px] w-[45px] object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-medium leading-[20px] text-muted-light">Your Job Post</p>
        <p className="mt-[4px] text-[18px] font-semibold leading-[27px] text-navy">
          Senior UI/UX Designer needed for ongoing support
        </p>
      </div>

      <button
        type="button"
        aria-label="Edit job post"
        className="flex h-[40px] w-[40px] shrink-0 items-center justify-center"
      >
        <img src={images.editIcon} alt="" className="h-[40px] w-[40px] object-contain" />
      </button>
    </div>
  )
}

export function GridToolbar({ mobile = false }) {
  if (mobile) {
    return (
      <div className="flex items-center justify-between px-[11px] pt-[14px] pb-[10px]">
        <label className="flex items-center gap-[6px] text-[11px] leading-[16px] text-[#11142d]">
          View
          <span className="relative inline-flex h-[20px] w-[47px] items-center rounded-[6px] border border-[#e0e5f9] bg-[#f7f8fc] px-[10px]">
            <select className="w-full appearance-none bg-transparent text-[11px] font-medium text-[#11142d] outline-none">
              <option>25</option>
            </select>
            <img src={images.dropIcon} alt="" className="pointer-events-none absolute right-[6px] h-[6px] w-[6px]" />
          </span>
        </label>

        <label className="flex items-center gap-[6px] text-[11px] leading-[16px] text-[#11142d]">
          Sort by
          <span className="relative inline-flex h-[20px] min-w-[66px] items-center rounded-[6px] border border-[#e0e5f9] bg-[#f7f8fc] px-[8px]">
            <select className="w-full appearance-none bg-transparent text-[11px] font-medium text-[#11142d] outline-none">
              <option>All</option>
            </select>
            <img src={images.dropIcon} alt="" className="pointer-events-none absolute right-[6px] h-[6px] w-[6px]" />
          </span>
        </label>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-between px-[32px] pt-[18px]">
      <label className="flex items-center gap-[10px] text-[14px] leading-[20px] text-[#11142d]">
        View
        <span className="relative inline-flex h-[30px] w-[70px] items-center rounded-[8px] border border-[#e0e5f9] bg-[#f7f8fc] px-[18px]">
          <select className="w-full appearance-none bg-transparent text-[14px] font-medium text-[#11142d] outline-none">
            <option>25</option>
          </select>
          <img src={images.dropIcon} alt="" className="pointer-events-none absolute right-[10px] h-[10px] w-[10px]" />
        </span>
      </label>

      <label className="flex items-center gap-[10px] text-[14px] leading-[20px] text-[#11142d]">
        Sort by
        <span className="relative inline-flex h-[30px] min-w-[111px] items-center rounded-[8px] border border-[#e0e5f9] bg-[#f7f8fc] px-[10px]">
          <select className="w-full appearance-none bg-transparent text-[14px] font-medium text-[#11142d] outline-none">
            <option>All</option>
          </select>
          <img src={images.dropIcon} alt="" className="pointer-events-none absolute right-[10px] h-[10px] w-[10px]" />
        </span>
      </label>
    </div>
  )
}

function PaginationButton({ children, active = false, ariaLabel, mobile = false }) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-current={active ? 'page' : undefined}
      className={`flex items-center justify-center font-bold leading-[20px] ${
        mobile ? 'h-[28px] w-[28px] text-[11px]' : 'h-[34px] w-[34px] text-[13px]'
      } ${
        active
          ? `rounded-[10px] bg-[#52b4da] text-white ${mobile ? 'text-[12px]' : 'text-[14px]'}`
          : 'rounded-[8px] border border-[#e0e5f9] bg-[#f7f8fc] text-black'
      }`}
    >
      {children}
    </button>
  )
}

export function Pagination({ mobile = false }) {
  return (
    <div
      className={`flex items-center justify-center gap-[7px] ${
        mobile ? 'pt-[16px] pb-[4px]' : 'px-[32px] pt-[24px] pb-[32px]'
      }`}
    >
      <PaginationButton mobile={mobile} ariaLabel="Previous page">
        ‹
      </PaginationButton>
      <PaginationButton mobile={mobile}>1</PaginationButton>
      <PaginationButton mobile={mobile} active>
        2
      </PaginationButton>
      <PaginationButton mobile={mobile}>3</PaginationButton>
      <PaginationButton mobile={mobile}>...</PaginationButton>
      <PaginationButton mobile={mobile}>7</PaginationButton>
      <PaginationButton mobile={mobile} ariaLabel="Next page">
        ›
      </PaginationButton>
    </div>
  )
}
