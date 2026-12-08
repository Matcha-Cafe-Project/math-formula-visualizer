import { MenuIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet } from "react-router";

import { cn } from "../lib/cn.ts";
import { LESSONS, lessonHref } from "../lib/curriculum.ts";
import { FORMULAS, formulaHref } from "../lib/formulas.ts";

const lessonLinks = LESSONS.map((lesson) => ({
  to: lessonHref(lesson),
  label: lesson.title,
}));

const formulaLinks = FORMULAS.map((formula) => ({
  to: formulaHref(formula.id),
  label: formula.name,
}));

const navClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "relative flex items-center px-4 text-sm whitespace-nowrap text-shell-foreground no-underline hover:bg-shell-hover hover:text-[#f4f4f4] hover:no-underline",
    isActive &&
      "bg-shell-active text-[#f4f4f4] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-shell-accent",
  );

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "block px-4 py-3 text-sm text-shell-foreground no-underline hover:bg-shell-hover hover:text-[#f4f4f4] hover:no-underline",
    isActive && "bg-shell-active text-[#f4f4f4]",
  );

export const Layout = () => {
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      burgerRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="relative z-40 h-12 border-b border-[#393939] bg-shell">
        <div className="flex h-full items-stretch">
          <NavLink
            to="/"
            className="flex shrink-0 items-center px-4 text-sm font-semibold tracking-[0.1px] whitespace-nowrap text-[#f4f4f4] no-underline hover:text-[#f4f4f4] hover:no-underline md:pr-8"
          >
            Math gallery
          </NavLink>

          <nav
            aria-label="Main"
            className="hidden min-w-0 flex-1 items-stretch overflow-x-auto md:flex"
          >
            <NavLink to="/" end className={navClass}>
              Gallery
            </NavLink>
            {lessonLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={navClass}>
                {link.label}
              </NavLink>
            ))}
            {formulaLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={navClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <button
            ref={burgerRef}
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((current) => !current)}
            className="ml-auto flex w-12 items-center justify-center text-[#f4f4f4] hover:bg-shell-hover md:hidden"
          >
            {open ? (
              <XIcon aria-hidden="true" className="size-5" />
            ) : (
              <MenuIcon aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>

        {open && (
          <div
            id="mobile-nav"
            className="absolute inset-x-0 top-12 max-h-[calc(100dvh-3rem)] overflow-y-auto border-b border-[#393939] bg-shell pb-4 md:hidden"
          >
            <NavLink to="/" end className={mobileLinkClass} onClick={closeMenu}>
              Gallery
            </NavLink>
            <p className="px-4 pt-4 pb-1 text-xs tracking-wide text-[#8d8d8d] uppercase">
              Curriculum
            </p>
            {lessonLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={mobileLinkClass}
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            ))}
            <p className="px-4 pt-4 pb-1 text-xs tracking-wide text-[#8d8d8d] uppercase">
              Formula pages
            </p>
            {formulaLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={mobileLinkClass}
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        )}
      </header>
      <main className="mx-auto w-full max-w-[1312px] flex-1 px-4 py-8 md:px-8 md:py-12">
        <Outlet />
      </main>
    </div>
  );
};
