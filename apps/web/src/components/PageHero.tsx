import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

/**
 * Consistent full-width page header used across all inner pages.
 * Soft academic-green band with breadcrumb, eyebrow, title, description and optional actions.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  crumb,
  actions,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Current page label for the breadcrumb (Home › crumb). */
  crumb?: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative bg-[#F8F8F8]">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {crumb && (
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-[13px] text-slate-500">
            <Link href="/" className="hover:text-slate-900 transition">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
            <span className="text-slate-800">{crumb}</span>
          </nav>
        )}

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h1 className="text-[30px] sm:text-[38px] lg:text-[42px] font-semibold leading-[1.2] text-[#01202B]">
              {title}
            </h1>
            {description && (
              <p className="mt-3 max-w-2xl text-[15px] sm:text-base leading-relaxed text-slate-700">{description}</p>
            )}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-3 shrink-0">{actions}</div>}
        </div>

        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}

/** Section heading used on the home page and long content pages. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  invert = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  align?: "left" | "center";
  invert?: boolean;
}) {
  const centered = align === "center";
  return (
    <div
      className={`mb-8 sm:mb-10 flex flex-col gap-4 ${
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={centered ? "max-w-2xl" : "max-w-2xl"}>
        <h2
          className={`text-[26px] sm:text-[30px] lg:text-[36px] font-semibold leading-[1.25] ${
            invert ? "text-white" : "text-[#01202B]"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p className={`mt-3 text-[15px] sm:text-base leading-relaxed ${invert ? "text-white/80" : "text-slate-700"}`}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
