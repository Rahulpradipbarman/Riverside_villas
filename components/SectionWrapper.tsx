import React, { ElementType } from 'react';
import { cn } from '@/lib/utils';

interface SectionWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  as?: ElementType;
  fullHeight?: boolean;
  withPadding?: boolean;
  theme?: 'dark' | 'secondary' | 'light';
}

export default function SectionWrapper({
  children,
  className,
  as: Component = 'section',
  fullHeight = false,
  withPadding = true,
  theme = 'dark',
  ...props
}: SectionWrapperProps) {
  return (
    <Component
      className={cn(
        "relative w-full overflow-hidden transition-colors duration-1000 ease-luxury",
        fullHeight ? "min-h-screen flex flex-col justify-between" : "",
        withPadding ? "py-24 md:py-40 px-8 md:px-16" : "",
        theme === 'dark' && "bg-bg-primary text-text-primary",
        theme === 'secondary' && "bg-bg-secondary text-text-primary",
        theme === 'light' && "bg-accent-champagne text-black",
        className
      )}
      {...props}
    >
      <div className="max-w-[1400px] mx-auto w-full h-full relative">
        {children}
      </div>
    </Component>
  );
}
