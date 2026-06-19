import DashboardSidebar from '../components/dashboard/DashboardSidebar'
import CategoryTabs from '../components/dashboard/CategoryTabs'
import FilterPanel from '../components/dashboard/FilterPanel'
import ApplicationsMobileView from '../components/dashboard/ApplicationsMobileView'
import ApplicantCard, {
  ApplicantCardsPanel,
  GridToolbar,
  JobPostBanner,
  Pagination,
} from '../components/dashboard/ApplicantCard'
import { applicants } from '../data/dashboard'

function ApplicationsDesktop() {
  return (
    <div className="min-h-screen min-w-[1440px] bg-[#f5f7fe]">
      <div className="flex min-h-screen">
        <DashboardSidebar />

        <main className="min-w-0 flex-1 py-[32px]">
          <div className="mx-auto w-[1060px]">
            <header>
              <p className="text-[16px] font-medium leading-[24px] text-muted-light">Welcome Bungie</p>
              <h1 className="mt-[4px] text-[40px] font-semibold leading-[52px] text-navy">Job Applicants</h1>
            </header>

            <div className="mt-[24px]">
              <JobPostBanner />
            </div>

            <div className="mt-[24px]">
              <CategoryTabs activeId="new" />
            </div>

            <div className="mt-[28px] flex w-full items-start justify-between">
              <ApplicantCardsPanel>
                <GridToolbar />

                <div className="mt-[33px] px-[42px]">
                  <div className="grid w-[613px] grid-cols-[296px_296px] gap-x-[21px] gap-y-[20px]">
                    {applicants.map((applicant) => (
                      <ApplicantCard key={applicant.id} applicant={applicant} />
                    ))}
                  </div>
                </div>

                <Pagination />
              </ApplicantCardsPanel>

              <FilterPanel />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default function NewApplicationsPage() {
  return (
    <>
      <div className="hidden lg:block">
        <ApplicationsDesktop />
      </div>
      <div className="lg:hidden">
        <ApplicationsMobileView activeId="new" />
      </div>
    </>
  )
}
