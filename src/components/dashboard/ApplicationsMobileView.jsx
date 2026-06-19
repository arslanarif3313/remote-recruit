import CategoryTabs from './CategoryTabs'
import ApplicantCard, {
  GridToolbar,
  JobPostBanner,
  MobileApplicantCardsPanel,
  Pagination,
} from './ApplicantCard'
import { MobileBackLink, MobileBottomNav, MobileDashboardHeader } from './MobileDashboardShell'
import { applicants } from '../../data/dashboard'
import { IconChevronDown } from './DashboardIcons'

export default function ApplicationsMobileView({ activeId = 'new' }) {
  return (
    <div className="mx-auto min-h-screen w-full max-w-[430px] bg-[#f5f7fe] pb-[72px]">
      <MobileDashboardHeader />

      <main className="px-[15px]">
        <div className="pt-[14px]">
          <MobileBackLink to="/" />
        </div>

        <p className="mt-[12px] text-[13px] font-medium leading-[20px] text-muted-light">Welcome Bungie</p>
        <h1 className="mt-[2px] text-[28px] font-semibold leading-[36px] text-navy">Job Applicants</h1>

        <div className="mt-[16px]">
          <JobPostBanner mobile />
        </div>

        <div className="mt-[16px]">
          <CategoryTabs activeId={activeId} mobile />
        </div>

        <div className="mt-[16px]">
          <MobileApplicantCardsPanel>
            <GridToolbar mobile />

            <div className="px-[11px] pb-[16px]">
              <div className="grid grid-cols-2 gap-x-[16px] gap-y-[16px]">
                {applicants.map((applicant) => (
                  <ApplicantCard key={applicant.id} applicant={applicant} variant="mobile" />
                ))}
              </div>

              <Pagination mobile />
            </div>
          </MobileApplicantCardsPanel>
        </div>

        <button
          type="button"
          className="mt-[16px] flex h-[44px] w-full items-center justify-center gap-[8px] rounded-[12px] border border-[#e3e8f3] bg-white text-[14px] font-semibold text-navy"
        >
          Filter
          <IconChevronDown />
        </button>
      </main>

      <MobileBottomNav active="jobs" />
    </div>
  )
}
