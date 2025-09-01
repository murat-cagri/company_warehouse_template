import { Button } from "@/components/ui/button"
import { DataModalCard } from "@/components/data-modal"
import { SketchLogoIcon } from "@radix-ui/react-icons"
import { AnalyticsCard } from "@/components/analytic-view"
import { DataAnalyzeModal } from "@/components/data-analyze-modal"
import { CircleCheckBig, ClipboardX } from "lucide-react"

type Timeframe = 'week' | 'month' | 'quarter' | 'year';

const sampleData = {
    week: {
        timeframe: 'week' as Timeframe,
        data: [
            { label: 'Mon', sublabel: '9:00', value: 150 },
            { label: 'Mon', sublabel: '10:00', value: 200 },
            { label: 'Mon', sublabel: '11:00', value: 180 },
            { label: 'Tue', sublabel: '9:00', value: 220 },
            { label: 'Tue', sublabel: '14:00', value: 300 },
            { label: 'Wed', sublabel: '10:00', value: 250 },
            { label: 'Thu', sublabel: '15:00', value: 400 },
            { label: 'Fri', sublabel: '16:00', value: 350 },
        ]
    },
    month: {
        timeframe: 'month' as Timeframe,
        data: [
            { label: 'Jan', sublabel: 'Week 1', value: 1200 },
            { label: 'Jan', sublabel: 'Week 2', value: 1500 },
            { label: 'Feb', sublabel: 'Week 1', value: 1800 },
            { label: 'Feb', sublabel: 'Week 3', value: 2200 },
            { label: 'Mar', sublabel: 'Week 2', value: 1900 },
            { label: 'Apr', sublabel: 'Week 4', value: 2500 },
            { label: 'May', sublabel: 'Week 1', value: 2800 },
            { label: 'Jun', sublabel: 'Week 1', value: 2800 },
            { label: 'Jul', sublabel: 'Week 1', value: 2800 },
            { label: 'Aug', sublabel: 'Week 1', value: 2800 },
            { label: 'Sep', sublabel: 'Week 1', value: 2800 },
            { label: 'Dec', sublabel: 'Week 1', value: 2800 },
            { label: 'Nov', sublabel: 'Week 1', value: 2800 },
        ]
    },
    quarter: {
        timeframe: 'quarter' as Timeframe,
        data: [
            { label: 'Q1', sublabel: 'Jan', value: 15000 },
            { label: 'Q1', sublabel: 'Feb', value: 18000 },
            { label: 'Q1', sublabel: 'Mar', value: 22000 },
            { label: 'Q2', sublabel: 'Apr', value: 25000 },
            { label: 'Q2', sublabel: 'May', value: 28000 },
            { label: 'Q3', sublabel: 'Jul', value: 32000 },
            { label: 'Q4', sublabel: 'Oct', value: 35000 },
        ]
    },
    year: {
        timeframe: 'year' as Timeframe,
        data: [
            { label: '2022', sublabel: 'Q1', value: 150000 },
            { label: '2022', sublabel: 'Q2', value: 180000 },
            { label: '2023', sublabel: 'Q1', value: 220000 },
            { label: '2023', sublabel: 'Q3', value: 250000 },
            { label: '2024', sublabel: 'Q2', value: 280000 },
            { label: '2025', sublabel: 'Q1', value: 320000 },
        ]
    }
};

function Dashboard() {
    const currentDate = new Date();

    return (
        <div className="h-full w-full">
            {/* Header Section - Responsive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
                {/* Title Section */}
                <div className="xl:col-span-2 -space-y-0.5 text-center md:text-left">
                    <p className="text-2xl md:text-3xl font-semibold">Plan</p>
                    <p className="text-2xl md:text-3xl font-semibold">Analytics</p>
                </div>

                {/* Stats Cards - Stack on mobile, side by side on larger screens */}
                <div className="xl:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <DataAnalyzeModal
                        Icon={SketchLogoIcon}
                        title="Total Plans"
                        value={22}
                        percentage={5.42}
                        isIncrease={true}
                    />
                    <DataAnalyzeModal
                        Icon={CircleCheckBig}
                        title="Active Plans"
                        value={4}
                        percentage={3.53}
                        isIncrease={false}
                    />
                    <DataAnalyzeModal
                        Icon={ClipboardX}
                        title="Cancelled Plans"
                        value={12}
                        percentage={4.21}
                        isIncrease={true}
                    />
                </div>
            </div>

            {/* Action Bar - Responsive */}
            <div className="bg-foreground/5 flex flex-col sm:flex-row h-auto sm:h-14 rounded-2xl sm:rounded-full border shadow-xs p-2 sm:p-1 mb-6 gap-4 sm:gap-0">
                {/* Info Section */}
                <div className="flex gap-2 items-center justify-center sm:justify-start flex-1 min-w-0">
                    <div className="border-1 bg-background shadow-xs rounded-full p-2 sm:p-3 flex-shrink-0">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="size-5 sm:size-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
                            />
                        </svg>
                    </div>
                    <div className="-space-y-0.5 text-center sm:text-left min-w-0">
                        <p className="text-base sm:text-lg font-medium">Plans</p>
                        <p className="text-xs font-medium truncate">
                            Today - {currentDate.toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                        })}
                        </p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 items-center justify-center sm:justify-end flex-shrink-0">
                    <Button
                        className="rounded-full h-10 sm:h-full px-4 sm:px-6 border-background bg-background/5 font-semibold hover:bg-foreground/20 text-sm"
                        variant="outline"
                    >
                        Report
                    </Button>
                    <Button
                        className="rounded-full h-10 sm:h-full px-4 sm:px-6 font-semibold text-sm"
                    >
                        Create
                    </Button>
                </div>
            </div>

            {/* Main Content Grid - Responsive */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-6 gap-4 sm:gap-6">
                {/* Analytics Chart - Takes full width on mobile/tablet */}
                <div className="xl:col-span-3 order-1">
                    <AnalyticsCard data={sampleData} title="Analytics View" />
                </div>

                {/* Data Cards - Stack on mobile, side by side on tablet+ */}
                <div className="xl:col-span-3 order-2 grid grid-cols-2 gap-4">
                    <DataModalCard
                        title="Active Plans"
                        description="1"
                        cardContent="2"
                    />
                    <DataModalCard
                        title="Cancelled Plans"
                        description="1"
                        cardContent="2"
                    />
                </div>
            </div>
        </div>
    )
}

export { Dashboard }