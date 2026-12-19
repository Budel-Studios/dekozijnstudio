"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon, ChevronDownIcon, CloseIcon, MenuIcon, PhoneIcon } from "@/components/icons";
import { headerGroups, headerDirectLinks, primaryCta, type NavGroup } from "@/lib/navigation";
import { ProjectLink } from "@/components/offerte/project-link";
import { ContactLink } from "@/components/contact-link";
import { Logo } from "@/components/logo";
import { company } from "@/data/company";
import { MODULES } from "@/lib/site";
import { cn } from "@/lib/utils";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

/**
 * Site header: logo on the left, menu and one primary action on the right.
 * Kozijnen and Werkwijze open a panel with all their pages. Below `lg` the bar
 * holds a compact logo and a menu button with a full-screen menu.
 *
 * Every menu link is in the server HTML (panels use the `hidden` attribute,
 * not conditional rendering), so crawlers and no-JS visitors reach all pages.
 */

const panelId = (group: NavGroup) => `menu-${group.label.toLowerCase().replace(/\s+/g, "-")}`;

function MegaPanel({ group, open, onClose }: { group: NavGroup; open: boolean; onClose: () => void }) {
  return (
    <div
      id={panelId(group)}
      hidden={!open}
      className="absolute inset-x-0 top-full z-40 border-b border-border bg-surface"
    >
      <div className="mx-auto grid w-full max-w-[88rem] gap-10 px-12 py-12 lg:grid-cols-[0.8fr_2fr] xl:px-16">
        {group.intro && (
          <div>
            {/* p, not h2: menu panels are on every page and stay out of the outline. */}
            <p className="text-h3 text-ink">{group.intro.title}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{group.intro.text}</p>
            <Link
              href={group.intro.href}
              onClick={onClose}
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-sm border border-ink px-5 text-[1rem] font-semibold text-ink transition-colors hover:bg-dark hover:text-on-dark"
            >
              {group.intro.button}
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        )}
        <ul className="grid content-start gap-x-10 gap-y-5 sm:grid-cols-2">
          {group.links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onClose}
                className="group flex border-b border-border pb-3"
              >
                <span>
                  <span className="block text-[1.125rem] font-medium tracking-[-0.01em] text-ink group-hover:text-accent-ink">{link.label}</span>
                  {link.description && (
                    <span className="mt-0.5 block text-sm leading-snug text-muted">{link.description}</span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const focusFirstLinkOf = useRef<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  // Close menus after navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpenGroup(null);
    setMobileOpen(false);
    setMobileSub(null);
  }

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }, []);
  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenGroup(null), 160);
  }, [cancelClose]);
  const closeAll = useCallback(() => {
    cancelClose();
    setOpenGroup(null);
    setMobileOpen(false);
    setMobileSub(null);
  }, [cancelClose]);

  // Escape closes what is open and puts focus back where the visitor was.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const trigger = openGroup ? triggers.current[openGroup] : null;
      const wasMobile = mobileOpen;
      closeAll();
      if (wasMobile) menuButton.current?.focus();
      else trigger?.focus();
    };
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [closeAll, openGroup, mobileOpen]);

  // The mobile menu does not exist from lg up: if the window grows past it
  // while the menu is open (rotation, zoom, resize), close it, or the page
  // would stay inert and locked with no visible way out.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (!e.matches) return;
      setMobileOpen(false);
      setMobileSub(null);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // A mega menu opened from the keyboard: focus its first link.
  useEffect(() => {
    if (!openGroup || focusFirstLinkOf.current !== openGroup) return;
    focusFirstLinkOf.current = null;
    const group = headerGroups.find((g) => g.label === openGroup);
    if (group) document.getElementById(panelId(group))?.querySelector<HTMLElement>("a")?.focus();
  }, [openGroup]);

  // The full-screen mobile menu is modal: no page scroll behind it, and the
  // page itself (main, footer) is inert, so Tab stays in the header and menu.
  useEffect(() => {
    if (!mobileOpen) return;
    lockScroll();
    const page = [...document.querySelectorAll<HTMLElement>("main, footer")];
    page.forEach((el) => (el.inert = true));
    document.documentElement.dataset.menuOpen = "true";
    return () => {
      unlockScroll();
      page.forEach((el) => (el.inert = false));
      delete document.documentElement.dataset.menuOpen;
    };
  }, [mobileOpen]);

  return (
    <div
      className="sticky top-0 z-50"
      ref={ref}
      onMouseEnter={cancelClose}
      onMouseLeave={scheduleClose}
      // Keyboard: a mega menu closes once focus leaves the header.
      onBlur={(e) => {
        if (openGroup && !e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenGroup(null);
      }}
    >
      <header className="relative border-b border-border bg-bg">
        <div className="mx-auto flex h-18 w-full max-w-[88rem] items-stretch gap-6 px-5 sm:px-6 lg:h-22 lg:px-12 xl:px-16">
          <Logo />

          {/* Desktop menu */}
          <nav aria-label="Hoofdmenu" className="ml-auto hidden items-stretch gap-6 lg:flex xl:gap-9">
            {headerGroups.map((group) => {
              const open = openGroup === group.label;
              return (
                <button
                  key={group.label}
                  type="button"
                  ref={(el) => {
                    triggers.current[group.label] = el;
                  }}
                  aria-expanded={open}
                  aria-controls={panelId(group)}
                  onMouseEnter={() => {
                    cancelClose();
                    setOpenGroup(group.label);
                  }}
                  onClick={(e) => {
                    // detail 0 = Enter/Space, not a mouse click.
                    if (!open && e.detail === 0) focusFirstLinkOf.current = group.label;
                    setOpenGroup(open && e.detail === 0 ? null : group.label);
                  }}
                  className={cn(
                    "-mb-px focus-visible:-outline-offset-4 flex items-center gap-1.5 whitespace-nowrap border-b-2 pt-0.5 text-[1rem] font-semibold text-ink transition-colors",
                    open ? "border-accent" : "border-transparent hover:border-border-strong",
                  )}
                >
                  {group.label}
                  <ChevronDownIcon className={cn("size-3.5 transition-transform duration-300", open && "rotate-180")} />
                </button>
              );
            })}
            {headerDirectLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeAll}
                onMouseEnter={() => setOpenGroup(null)}
                aria-current={pathname === link.href ? "page" : undefined}
                className={cn(
                  "-mb-px focus-visible:-outline-offset-4 flex items-center whitespace-nowrap border-b-2 pt-0.5 text-[1rem] font-semibold text-ink transition-colors",
                  pathname === link.href ? "border-accent" : "border-transparent hover:border-border-strong",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center lg:flex" onMouseEnter={() => setOpenGroup(null)}>
            <Button href={primaryCta.href} onClick={closeAll} className="whitespace-nowrap" size="sm">
              {primaryCta.label}
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="ml-auto flex items-center lg:hidden">
            <button
              type="button"
              ref={menuButton}
              onClick={() => {
                setMobileOpen((o) => !o);
                setMobileSub(null);
              }}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="-mr-2 inline-flex h-12 min-w-12 items-center justify-center gap-2 px-2 text-[1rem] font-semibold text-ink"
            >
              {/* Very small phones: icon only, the label stays for screen readers. */}
              <span className="max-[359px]:sr-only">Menu</span>
              {mobileOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
            </button>
          </div>
        </div>

        {/* Desktop mega menus — always in the DOM, visibility via `hidden`. */}
        <div className="hidden lg:block">
          {headerGroups.map((group) => (
            <MegaPanel
              key={group.label}
              group={group}
              open={openGroup === group.label}
              onClose={closeAll}
            />
          ))}
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <nav
        id="mobile-menu"
        aria-label="Mobiel menu"
        hidden={!mobileOpen}
        // Close after any link — also when the link opens the request panel instead of navigating.
        onClick={(e) => (e.target as Element).closest("a") && closeAll()}
        className="fixed inset-x-0 bottom-0 top-18 overflow-y-auto bg-bg lg:hidden"
      >
        <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-4 sm:px-6">
          <ul>
            {headerGroups.map((group) => {
              const open = mobileSub === group.label;
              return (
                <li key={group.label} className="border-b border-border">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setMobileSub(open ? null : group.label)}
                    className="flex w-full items-center justify-between py-5 text-left text-2xl tracking-[-0.02em] text-ink"
                  >
                    {group.label}
                    <ChevronDownIcon
                      className={cn("size-5 text-muted transition-transform", open ? "rotate-180" : "-rotate-90")}
                    />
                  </button>
                  <ul hidden={!open} className="space-y-2 pb-5">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="flex min-h-12 items-center">
                          <span>
                            <span className="block text-lg font-medium text-ink">{link.label}</span>
                            {link.description && (
                              <span className="mt-0.5 block text-sm text-muted">{link.description}</span>
                            )}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
            {headerDirectLinks.map((link) => (
              <li key={link.href} className="border-b border-border">
                <Link href={link.href} className="block py-5 text-2xl tracking-[-0.02em] text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-3">
            <Button href={primaryCta.href} className="w-full justify-center">
              {primaryCta.label}
            </Button>
            {MODULES.configurator && (
              <ProjectLink className="min-h-12 w-full items-center justify-center rounded-sm border border-border px-4 text-[1rem] font-semibold text-ink" />
            )}
            <ContactLink
              kind="phone"
              location="mobile-menu"
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-sm border border-ink px-4 text-[1rem] font-semibold text-ink"
            >
              <PhoneIcon className="size-4" />
              {company.telefoon}
            </ContactLink>
          </div>

          <p className="mt-10 text-sm text-muted">
            Een merk van{" "}
            <Link href="/mtb-bouw" className="text-ink underline underline-offset-4">
              MTB Bouw
            </Link>
          </p>
        </div>
      </nav>
    </div>
  );
}
