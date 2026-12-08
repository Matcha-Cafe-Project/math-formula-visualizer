import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/react/menu";
import { ChevronDownIcon, MenuIcon, XIcon } from "lucide-react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { Link, NavLink, Outlet } from "react-router";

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

const topicLinks = [...lessonLinks, ...formulaLinks];

const navClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "relative flex shrink-0 items-center px-4 text-sm whitespace-nowrap text-shell-foreground no-underline hover:bg-shell-hover hover:text-[#f4f4f4] hover:no-underline",
    isActive &&
      "bg-shell-active text-[#f4f4f4] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-shell-accent",
  );

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "block px-4 py-3 text-sm text-shell-foreground no-underline hover:bg-shell-hover hover:text-[#f4f4f4] hover:no-underline",
    isActive && "bg-shell-active text-[#f4f4f4]",
  );

const moreButtonClass =
  "ml-auto flex h-12 w-auto shrink-0 items-center justify-start gap-1 border border-transparent bg-transparent px-4 text-sm text-shell-foreground whitespace-nowrap hover:bg-shell-hover hover:text-[#f4f4f4] data-open:bg-shell-active data-open:text-[#f4f4f4]";

const measureItemClass =
  "flex shrink-0 items-center px-4 text-sm whitespace-nowrap";

export const Layout = () => {
  const [open, setOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => setOpen(false);

  const handleOverflowTab = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;

    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]'),
    );
    if (items.length === 0) return;

    event.preventDefault();
    event.stopPropagation();

    const index = items.indexOf(document.activeElement as HTMLElement);
    const direction = event.shiftKey ? -1 : 1;
    const nextIndex =
      index === -1
        ? direction === 1
          ? 0
          : items.length - 1
        : (index + direction + items.length) % items.length;

    items[nextIndex]?.focus();
  };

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

  useLayoutEffect(() => {
    const nav = navRef.current;
    const measure = measureRef.current;
    if (!nav || !measure) return;

    const update = () => {
      const available = Math.floor(nav.getBoundingClientRect().width);
      const usable = Math.max(0, available - 4);
      const children = Array.from(measure.children) as HTMLElement[];
      if (children.length !== topicLinks.length + 3) return;
      if (available <= 0) return;

      const widths = children.map((child) =>
        Math.ceil(child.getBoundingClientRect().width),
      );
      const moreWidth = widths[widths.length - 1];
      const galleryWidth = widths[1];
      const itemWidths = widths.slice(2, -1);
      const total =
        galleryWidth + itemWidths.reduce((sum, width) => sum + width, 0);

      let next = itemWidths.length;
      if (total > usable) {
        let used = galleryWidth + moreWidth;
        next = 0;
        for (const width of itemWidths) {
          if (used + width > usable) break;
          used += width;
          next += 1;
        }
      }

      setVisibleCount((current) => (current === next ? current : next));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(nav);
    window.addEventListener("resize", update);
    document.fonts.ready.then(update).catch(() => undefined);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById("main");
          main?.setAttribute("tabindex", "-1");
          main?.focus();
          main?.removeAttribute("tabindex");
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:underline"
      >
        Skip to content
      </a>
      <header className="relative z-40 h-12 border-b border-[#393939] bg-shell">
        <div className="flex h-full items-stretch">
          <NavLink
            to="/"
            className="flex shrink-0 items-center px-4 text-sm font-semibold tracking-[0.1px] whitespace-nowrap text-[#f4f4f4] no-underline hover:text-[#f4f4f4] hover:no-underline md:pr-8"
          >
            Math gallery
          </NavLink>

          <nav
            ref={navRef}
            aria-label="Main"
            className="hidden min-w-0 flex-1 items-stretch md:flex"
          >
            <NavLink to="/" end className={navClass}>
              Gallery
            </NavLink>
            {topicLinks.slice(0, visibleCount).map((link) => (
              <NavLink key={link.to} to={link.to} className={navClass}>
                {link.label}
              </NavLink>
            ))}
            {visibleCount < topicLinks.length && (
              <Menu>
                <MenuTrigger aria-label="More" className={moreButtonClass}>
                  More
                  <ChevronDownIcon aria-hidden="true" className="size-4" />
                </MenuTrigger>
                <MenuContent
                  side="bottom"
                  align="end"
                  sideOffset={0}
                  collisionPadding={8}
                  onKeyDownCapture={handleOverflowTab}
                  className="max-h-[var(--available-height)] min-w-56 overflow-y-auto border border-border bg-layer py-1 text-sm text-foreground overscroll-contain"
                >
                  {topicLinks.slice(visibleCount).map((link) => (
                    <MenuItem
                      key={link.to}
                      render={<Link to={link.to} />}
                      className="flex items-center px-4 py-2 text-sm text-foreground no-underline hover:no-underline data-highlighted:bg-layer-hover focus:outline-none"
                    >
                      {link.label}
                    </MenuItem>
                  ))}
                </MenuContent>
              </Menu>
            )}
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

        <div
          aria-hidden="true"
          className="pointer-events-none invisible absolute inset-0 overflow-hidden"
        >
          <div ref={measureRef} className="flex h-12 w-max items-stretch">
            <span className="flex shrink-0 items-center px-4 text-sm font-semibold tracking-[0.1px] whitespace-nowrap md:pr-8">
              Math gallery
            </span>
            <span className={measureItemClass}>Gallery</span>
            {topicLinks.map((link) => (
              <span key={link.to} className={measureItemClass}>
                {link.label}
              </span>
            ))}
            <span className={moreButtonClass}>
              More
              <ChevronDownIcon aria-hidden="true" className="size-4" />
            </span>
          </div>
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
      <main
        id="main"
        className="mx-auto w-full max-w-[1312px] flex-1 px-4 py-8 focus:outline-none md:px-8 md:py-12"
      >
        <Outlet />
      </main>
    </div>
  );
};
