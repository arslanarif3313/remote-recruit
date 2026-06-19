import { images } from '../../assets/images'

function FilterField({ className = '', ...props }) {
  return (
    <input
      type="text"
      className={`h-[48px] w-[238px] rounded-[8px] bg-[#E4E4E4] px-[14px] outline-none ${className}`}
      {...props}
    />
  )
}

function FilterDropdown({ className = '', children }) {
  return (
    <div
      className={`relative flex h-[48px] w-[238px] items-center rounded-[8px] bg-[#E4E4E440] px-[14px] ${className}`}
    >
      {children}
      <img src={images.dropIcon} alt="" aria-hidden="true" className="ml-auto h-[8px] w-[15px] shrink-0" />
    </div>
  )
}

function FilterCheckbox({ checked = false, label, labelClassName = '', checkRight = false }) {
  return (
    <label className={`flex w-[238px] items-center ${checkRight ? 'justify-between' : 'gap-[10px]'}`}>
      {!checkRight && (
        <span
          className={`flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-[4px] border-2 ${
            checked ? 'border-[#1E3E85] bg-[#1E3E85]' : 'border-[#E1E1E1] bg-white'
          }`}
        >
          {checked && (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
              <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
      )}
      <span className={`font-[Inter] text-[13px] font-medium leading-[18px] ${checkRight ? 'flex-1' : ''} ${labelClassName}`}>
        {label}
      </span>
      {checkRight && (
        <span
          className={`flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-[4px] border-2 ${
            checked ? 'border-[#1E3E85] bg-[#1E3E85]' : 'border-[#E1E1E1] bg-white'
          }`}
        >
          {checked && (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
              <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
      )}
    </label>
  )
}

function SectionHeader({ title, large = false }) {
  return (
    <div className="flex w-[238px] items-center justify-between">
      <span
        className={
          large
            ? 'font-[Poppins] text-[18px] font-medium leading-[24px] text-[#11142D]'
            : 'font-[Inter] text-[13px] font-medium leading-[18px] text-[#11142D]'
        }
      >
        {title}
      </span>
      <img src={images.dropIcon} alt="" aria-hidden="true" className="h-[8px] w-[15px] shrink-0" />
    </div>
  )
}

function FieldHint({ children }) {
  return (
    <p className="font-[Inter] text-[12px] font-medium leading-[16px] text-[#B2B3BD]">{children}</p>
  )
}

export default function FilterPanel({ compact = false }) {
  return (
    <aside
      className={`shrink-0 overflow-hidden rounded-[18px] border border-[#eef1f8] bg-white shadow-[0_10px_30px_rgba(49,89,211,0.06)] ${
        compact ? 'w-full' : 'w-[298px]'
      }`}
      style={{ height: compact ? 'auto' : '1216px' }}
    >
      <div className="px-[30px] pt-[24px]">
        <h2 className="font-[Poppins] text-[18px] font-medium leading-[24px] text-[#11142D]">Filter</h2>
      </div>

      <div className="space-y-[24px] px-[30px] pb-[24px] pt-[20px]">
        {/* Pay */}
        <section className="space-y-[12px]">
          <SectionHeader title="Pay:" />

          <FilterCheckbox label="Hourly" labelClassName="text-[#808191]" />

          <FilterField readOnly aria-label="Hourly rate input" />
          <FieldHint>Max Hourly Rate</FieldHint>

          <p className="font-[Inter] text-[13px] font-medium leading-[18px] text-[#808191]">Sort Pay By:</p>
          <FilterDropdown />
        </section>

        {/* Salary */}
        <section className="space-y-[12px]">
          <FilterCheckbox checked checkRight label="Annual Salary" labelClassName="text-[#11142D]" />

          <FilterField readOnly aria-label="Annual salary input" />
          <FieldHint>Max Annual Salary</FieldHint>

          <FilterCheckbox checked checkRight label="Both Hourly & Salary" labelClassName="text-[#11142D]" />
        </section>

        {/* Sort Salary By */}
        <section className="space-y-[12px]">
          <SectionHeader title="Sort Salary By:" />

          <div className="flex w-[238px] gap-[16px]">
            <label className="flex items-center gap-[8px]">
              <span className="flex h-[20px] w-[20px] rounded-[4px] border-2 border-[#E1E1E1] bg-white" />
              <span className="font-[Inter] text-[13px] font-medium leading-[18px] text-[#808191]">Ascending</span>
            </label>
            <label className="flex items-center gap-[8px]">
              <span className="flex h-[20px] w-[20px] rounded-[4px] border-2 border-[#E1E1E1] bg-white" />
              <span className="font-[Inter] text-[13px] font-medium leading-[18px] text-[#808191]">Descending</span>
            </label>
          </div>
        </section>

        {/* Language */}
        <section className="space-y-[12px]">
          <p className="font-[Inter] text-[13px] font-medium leading-[18px] text-[#808191]">Language:</p>
          <FilterDropdown />
        </section>

        {/* Countries */}
        <section className="space-y-[12px]">
          <p className="font-[Inter] text-[13px] font-medium leading-[18px] text-[#808191]">Countries:</p>
          <div className="flex min-h-[48px] w-[238px] flex-wrap items-center gap-[8px] rounded-[8px] bg-[#E4E4E4] px-[14px] py-[10px]">
            <span className="inline-flex items-center gap-[6px] rounded-[6px] bg-white px-[10px] py-[4px] font-[Inter] text-[12px] font-medium text-[#11142D]">
              United States
              <span className="text-[#808191]">×</span>
            </span>
          </div>
          <button type="button" className="font-[Inter] text-[12px] font-medium leading-[16px] text-[#FFC700] underline">
            Upgrade to Premium to Access
          </button>
          <div className="h-px w-[238px] bg-[#E4E4E4]" />
        </section>

        {/* AI Ranking */}
        <section className="space-y-[14px]">
          <div className="flex w-[238px] items-center justify-between">
            <div className="flex items-center gap-[6px]">
              <span className="font-[Inter] text-[13px] font-bold leading-[20px] text-[#11142D]">AI Ranking</span>
              <img src={images.crown} alt="" aria-hidden="true" className="h-[13px] w-[14px] shrink-0" />
            </div>
            <span className="relative h-[24px] w-[44px] rounded-full bg-[#E4E4E4]">
              <span className="absolute top-[2px] left-[2px] h-[20px] w-[20px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12)]" />
            </span>
          </div>

          <div className="relative space-y-[14px]">

            {/* ── English Proficiency ── */}
            <div>
              {/* Heading — always sharp */}
              <p className="mb-[8px] font-[Inter] text-[12px] font-bold leading-[20px] text-[#11142D]/80">
                English Proficiency
              </p>
              {/* Blurred row: percentage badge + progress bar */}
              <div style={{ filter: 'blur(2px)', userSelect: 'none' }}>
                <div className="mb-[6px] flex items-center justify-between">
                  <div className="h-[8px] flex-1 rounded-full bg-[#E4E4E4]">
                    <div className="relative h-full rounded-full bg-[#1E3E85]" style={{ width: '70%' }}>
                      <span className="absolute right-0 top-1/2 h-[14px] w-[14px] -translate-y-1/2 translate-x-1/2 rounded-full bg-[#1E3E85] shadow-[0_0_0_2px_white]" />
                    </div>
                  </div>
                  <span className="ml-[8px] shrink-0 rounded-[4px] bg-[#F5F5F5] px-[6px] py-[2px] font-[Inter] text-[11px] font-medium leading-[16px] text-[#808191]">
                    70%
                  </span>
                </div>
              </div>
            </div>

            {/* ── Customize Ranking Filter button ── */}
            <button
              type="button"
              className="relative z-10 mx-auto -my-[2px] flex h-[36px] w-[max-content] min-w-[200px] items-center justify-center rounded-[18px] bg-[#FFC628] px-[18px] font-[Inter] text-[12px] font-semibold text-[#11142D] shadow-[0_2px_8px_rgba(255,198,40,0.35)] py-7"

            >
              Customize Ranking Filter
            </button>

            {/* ── Experience Match ── */}
            <div>
              {/* Heading — always sharp */}
              <p className="mb-[8px] font-[Inter] text-[12px] font-bold leading-[20px] text-[#11142D]/80">
                Experience Match
              </p>
              {/* Blurred row: percentage badge + progress bar */}
              <div style={{ filter: 'blur(2px)', userSelect: 'none' }}>
                <div className="mb-[6px] flex items-center justify-between">
                  <div className="h-[8px] flex-1 rounded-full bg-[#E4E4E4]">
                    <div className="relative h-full rounded-full bg-[#1E3E85]" style={{ width: '70%' }}>
                      <span className="absolute right-0 top-1/2 h-[14px] w-[14px] -translate-y-1/2 translate-x-1/2 rounded-full bg-[#1E3E85] shadow-[0_0_0_2px_white]" />
                    </div>
                  </div>
                  <span className="ml-[8px] shrink-0 rounded-[4px] bg-[#F5F5F5] px-[6px] py-[2px] font-[Inter] text-[11px] font-medium leading-[16px] text-[#808191]">
                    70%
                  </span>
                </div>
              </div>
            </div>

          </div>

          <button type="button" className="flex items-center gap-[6px] font-[Inter] text-[12px] font-medium text-[#FFC628]">
            Why Ai Ranking
            <span className="flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#FFC628] text-[10px] font-bold text-white">
              ?
            </span>
          </button>
        </section>

        <button type="button" className="font-[Inter] text-[13px] font-semibold text-[#ef4444]">
          Reset all filters
        </button>
      </div>
    </aside>
  )
}
