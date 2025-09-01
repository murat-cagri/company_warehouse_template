import {Header} from "@/components/header";
import {ReactNode} from "react";
import {Dashboard} from "@/components/dashboard";

interface Tab {
    value: string;
    label: string;
    content: ReactNode;
}

const tabsData: Tab[] = [
    {
        value: "dashboard",
        label: "Dashboard",
        content: <Dashboard />
    },
    {
        value: "plans",
        label: "Plans",
        content: (
            <div className="p-4 border rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Subscription Plans</h3>
                <div className="space-y-3">
                    <div className="p-3 border rounded flex justify-between items-center">
                        <div>
                            <div className="font-medium">Basic Plan</div>
                            <div className="text-sm text-gray-500">$9.99/month</div>
                        </div>
                        <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">
                            Select
                        </button>
                    </div>
                    <div className="p-3 border rounded flex justify-between items-center">
                        <div>
                            <div className="font-medium">Pro Plan</div>
                            <div className="text-sm text-gray-500">$19.99/month</div>
                        </div>
                        <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">
                            Select
                        </button>
                    </div>
                </div>
            </div>
        )
    },
]

export default function Home() {
    return (
        <main>
            <Header tabs={tabsData} defaultTab="dashboard" />
        </main>
    )
}