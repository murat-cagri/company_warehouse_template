import React from "react";

interface IconProps {
    className?: string;
    strokeWidth?: number;
}

interface DataAnalyzeModalProps {
    Icon?: React.ComponentType<IconProps>;
    title: string;
    value: string | number;
    percentage: number;
    isIncrease: boolean;
}

function DataAnalyzeModal({ Icon, title, value, percentage, isIncrease }: DataAnalyzeModalProps) {
    const percentageColor = isIncrease ? "text-green-400" : "text-red-400";
    const formattedPercentage = `${Math.abs(percentage)}%`;

    return (
        <div className="flex rounded-lg items-center justify-between w-full p-2 sm:p-3 lg:p-4">
            <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 w-full">
                {/* Icon Container - Responsive sizing */}
                <div className="bg-foreground/5 flex p-3 sm:p-4 lg:p-6 shadow-2xs rounded-lg items-center justify-center flex-shrink-0">
                    {Icon && <Icon className="size-5 sm:size-6 lg:size-8" strokeWidth={2} />}
                </div>

                {/* Content Container */}
                <div className="flex flex-col min-w-0 flex-1">
                    {/* Title - Responsive text size */}
                    <p className="text-sm sm:text-lg lg:text-xl font-medium mb-1 sm:mb-2 lg:mb-4 truncate">
                        {title}
                    </p>

                    {/* Value and Percentage Container - Responsive spacing */}
                    <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 xl:gap-12">
                        {/* Value - Responsive text size */}
                        <p className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-medium text-foreground">
                            {value}
                        </p>

                        {/* Percentage - Consistent small size */}
                        <span className={`text-xs font-medium ${percentageColor} whitespace-nowrap`}>
                            {isIncrease ? '+' : '-'}{formattedPercentage}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export { DataAnalyzeModal };