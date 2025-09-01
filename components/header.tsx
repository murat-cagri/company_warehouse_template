import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {ReactNode} from "react";
import {Bell, Search} from "lucide-react";
import {AvatarModal} from "@/components/avatar-modal";

interface Tab {
    value: string;
    label: string;
    content: ReactNode;
}

interface TabsModalProps {
    tabs: Tab[];
    defaultTab?: string;
    className?: string;
}

function Header({ tabs, defaultTab, ...props }: TabsModalProps) {
    const activeTab = defaultTab || (tabs && tabs.length > 0 ? tabs[0].value : '');

    return (
        <Tabs defaultValue={activeTab} {...props}>
            <div className="flex items-center justify-between mb-1">
                <div className="flex items-center">
                    <p className="text-2xl font-semibold" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}>dark</p>
                </div>
                <div className="flex-1 items-center max-w-md mx-8">
                    <TabsList className="grid w-3/5 grid-cols-2">
                        {tabs?.map((tab) => (
                            <TabsTrigger key={tab.value} value={tab.value}>
                                {tab.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="flex border-1 p-1 border-foreground/20 shadow-xs rounded-full items-center justify-center max-w-min">
                        <Search className="cursor-pointer size-7" strokeWidth={"1px"}/>
                    </div>
                    <div className="flex border-1 p-1 border-foreground/20 shadow-xs rounded-full items-center justify-center max-w-min">
                        <Bell className="cursor-pointer size-7" strokeWidth={"1px"}/>
                    </div>
                    <div className="flex items-center space-x-2">
                        <AvatarModal name={"Murat Çağrı"} role={"CEO"}/>
                    </div>
                </div>
            </div>

            {tabs?.map((tab) => (
                <TabsContent key={tab.value} value={tab.value}>
                    {tab.content}
                </TabsContent>
            ))}
        </Tabs>
    );
}

export {Header}