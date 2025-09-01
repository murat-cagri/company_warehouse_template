import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {ArrowUpRight} from "lucide-react";
interface DataModalProps {
    title: string;
    description: string;
    cardContent: string;
}

function DataModalCard({title, description, cardContent}: DataModalProps) {
    return (
        <Card className="rounded-lg bg-foreground/4 h-full">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="font-medium text-xl">{title}</CardTitle>
                    <div className="flex border-1 p-1 border-background shadow-xs rounded-full items-center justify-center max-w-min">
                        <ArrowUpRight className="cursor-pointer size-6" strokeWidth={2}/>
                    </div>
                </div>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
                <p>{cardContent}</p>
            </CardContent>
        </Card>
    );
}

export {DataModalCard}