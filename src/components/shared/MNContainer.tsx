import React from "react";
import { cn } from "@/lib/utils";

interface NMContainerProps {
  title?: React.ReactNode; // ✅ string না
  description?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  center?: boolean;
}

const NMContainer = ({
  title,
  description,
  children,
  className,
  center = true,
}: NMContainerProps) => {
  return (
    <section className={cn("w-full", className)}>
      <div
        className={cn(
          "mx-auto w-full max-w-[1440px]",
          "px-4 sm:px-6 lg:px-10 xl:px-16 2xl:max-w-[1600px] 2xl:px-24"
        )}
      >
        {(title || description) && (
          <div
            className={cn(
              "mb-8 xl:mb-10 2xl:mb-12",
              center && "text-center"
            )}
          >
            {title && (
              <h2
                className="font-bold text-foreground
                text-2xl sm:text-2xl lg:text-3xl xl:text-4xl 2xl:text-4xl
                tracking-tight"
              >
                {title}
              </h2>
            )}

            {description && (
              <p
                className="mt-3 text-muted-foreground
                max-w-xl sm:max-w-2xl xl:max-w-3xl
                mx-auto
                text-sm sm:text-base xl:text-lg 2xl:text-xl"
              >
                {description}
              </p>
            )}
          </div>
        )}

        {children}
      </div>
    </section>
  );
};

export default NMContainer;