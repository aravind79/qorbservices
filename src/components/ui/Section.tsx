import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    width?: "full" | "constrained";
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
    ({ className, children, width = "constrained", ...props }, ref) => {
        return (
            <section
                ref={ref}
                className={cn("py-20 md:py-32 relative overflow-hidden", className)}
                {...props}
            >
                <div
                    className={cn(
                        "mx-auto px-6 md:px-12",
                        width === "constrained" ? "max-w-7xl" : "w-full"
                    )}
                >
                    {children}
                </div>
            </section>
        );
    }
);
Section.displayName = "Section";

export { Section };
