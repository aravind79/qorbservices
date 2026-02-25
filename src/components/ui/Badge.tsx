import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "outline" | "soft";
    color?: "green" | "purple" | "yellow" | "coral" | "gray" | "blue";
    children: React.ReactNode;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
    ({ className, variant = "soft", color = "green", children, ...props }, ref) => {
        const colors = {
            green: "bg-green-100 text-green-800 border-green-200",
            purple: "bg-purple-100 text-purple-800 border-purple-200",
            yellow: "bg-yellow-100 text-yellow-800 border-yellow-200",
            coral: "bg-rose-100 text-rose-800 border-rose-200",
            gray: "bg-gray-100 text-gray-800 border-gray-200",
            blue: "bg-blue-100 text-blue-800 border-blue-200",
        };

        return (
            <div
                ref={ref}
                className={cn(
                    "inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold",
                    variant === "outline" && "bg-transparent border",
                    colors[color],
                    className
                )}
                {...props}
            >
                {children}
            </div>
        );
    }
);
Badge.displayName = "Badge";

export { Badge };
