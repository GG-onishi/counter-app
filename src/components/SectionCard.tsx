import type { ReactNode } from "react";

interface SectionCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  /** 簡易カウンター等、本文を大きめにしたい画面向け */
  emphasisHeader?: boolean;
}

export function SectionCard({
  title,
  description,
  children,
  className = "",
  emphasisHeader = false,
}: SectionCardProps) {
  const titleClass = emphasisHeader
    ? "text-xl font-semibold text-slate-800 sm:text-2xl"
    : "text-lg font-semibold text-slate-800";
  const descClass = emphasisHeader
    ? "text-base leading-snug text-slate-600 sm:text-lg"
    : "text-sm text-slate-500";

  return (
    <section
      className={`rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <header
        className={`mb-3 space-y-1 sm:mb-4 ${emphasisHeader ? "sm:space-y-2" : ""}`}
      >
        <h2 className={titleClass}>{title}</h2>
        {description ? (
          <p className={descClass}>{description}</p>
        ) : null}
      </header>
      {children}
    </section>
  );
}
