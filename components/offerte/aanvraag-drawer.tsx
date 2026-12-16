"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { VoorstelForm } from "@/components/offerte/voorstel-form";
import { BevestigingDetails } from "@/components/offerte/bevestiging-details";
import { parsePrefill, type VoorstelPrefill } from "@/lib/offerte-schema";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";
import { ContactLink } from "@/components/contact-link";
import { Button } from "@/components/ui/button";
import { CheckIcon, CloseIcon } from "@/components/icons";
import { company } from "@/data/company";

/**
 * Aanvraagpaneel — slide-over from the right with the 3-step "Vraag een
 * voorstel" form, modelled on the quote drawer of mtbbouw.com.
 *
 * Every same-site link to /offerte opens this panel instead of navigating
 * (progressive enhancement: crawlers and no-JS visitors still follow the real
 * link). Opt out per link with `data-no-drawer`. On /offerte itself the inline
 * form is used. Leads go to the MTB Bouw mailbox (lib/mail-transport.ts).
 *
 * A link may carry answers for step 1 (`/offerte?wens=kozijnen&situatie=vervangen`);
 * they only fill empty answers. Closing returns focus to whatever opened it.
 */

const DrawerContext = createContext<{ open: () => void } | null>(null);

export function useAanvraagDrawer() {
  const ctx = useContext(DrawerContext);
  if (!ctx) throw new Error("useAanvraagDrawer must be used within AanvraagDrawerProvider");
  return ctx;
}

export function AanvraagDrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false); // keep the form (and its input) after first open
  const [success, setSuccess] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [prefill, setPrefill] = useState<VoorstelPrefill | undefined>(undefined);
  const opener = useRef<HTMLElement | null>(null);
  const restoreFocus = useRef(false);
  const panel = useRef<HTMLDivElement>(null);
  const successTitle = useRef<HTMLHeadingElement>(null);
  const pathname = usePathname();

  const open = useCallback(() => {
    opener.current = document.activeElement as HTMLElement | null;
    setMounted(true);
    setIsOpen(true);
  }, []);

  // Focus goes back to the opener in an effect (below), once the page is no
  // longer inert — focusing it here would land on <body>.
  const close = useCallback(() => {
    restoreFocus.current = true;
    setIsOpen(false);
    if (success) {
      setSuccess(false);
      setFormKey((k) => k + 1); // fresh form after a sent request
    }
  }, [success]);

  useEffect(() => {
    if (isOpen || !restoreFocus.current) return;
    restoreFocus.current = false;
    const visible = (el: Element | null): el is HTMLElement => !!el && el.getClientRects().length > 0;
    // The opener can be gone or hidden (a link in the mobile menu, which closed
    // when the panel opened): fall back to the menu button, then to the content.
    const target = [opener.current, document.querySelector('button[aria-controls="mobile-menu"]'), document.getElementById("inhoud")].find(visible);
    target?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (success) successTitle.current?.focus();
  }, [success]);

  // Intercept same-site links to /offerte (capture phase, before Next's Link handler).
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a || a.hasAttribute("data-no-drawer") || a.getAttribute("target") === "_blank") return;
      const url = new URL(a.getAttribute("href") ?? "", window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== "/offerte") return;
      if (window.location.pathname === "/offerte") return;
      e.preventDefault();
      opener.current = a as HTMLElement;
      setPrefill(parsePrefill(url.searchParams));
      setMounted(true);
      setIsOpen(true);
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Close when the route changes (e.g. a link inside the panel).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (isOpen) setIsOpen(false);
  }

  // Escape, scroll lock and initial focus while open.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    lockScroll();
    panel.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [isOpen, close]);

  return (
    <DrawerContext.Provider value={{ open }}>
      {/* Page content is inert while the panel is open (no focus or clicks behind it). */}
      <div className="contents" inert={isOpen || undefined}>
        {children}
      </div>

      {mounted && (
        <div
          hidden={!isOpen}
          className="fixed inset-0 z-[60] flex animate-overlay-in justify-end bg-ink/40 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="aanvraag-titel"
            tabIndex={-1}
            className="flex h-full w-full max-w-lg animate-drawer-in flex-col bg-paper shadow-2xl outline-none"
          >
            {success ? (
              <div className="flex min-h-0 flex-1 animate-pop-in flex-col">
                <div className="flex-1 overflow-y-auto px-6 py-8">
                  <span className="mb-6 grid size-14 place-items-center bg-lime text-ink">
                    <CheckIcon className="size-7" />
                  </span>
                  <h2 id="aanvraag-titel" ref={successTitle} tabIndex={-1} className="text-2xl font-bold text-ink outline-none">
                    Dankjewel, je aanvraag is verstuurd
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted">
                    Heb je je e-mailadres ingevuld, dan krijg je ook een bevestiging per mail.
                  </p>
                  <h3 className="mt-8 text-base font-semibold text-ink">Zo gaat het verder</h3>
                  <ol className="mt-3 space-y-3 text-sm leading-relaxed text-ink/80">
                    {VOLGENDE_STAPPEN.map((stap, i) => (
                      <li key={stap} className="flex gap-3">
                        <span className="label-num text-forest">{String(i + 1).padStart(2, "0")}</span>
                        <span>{stap}</span>
                      </li>
                    ))}
                  </ol>
                  <BevestigingDetails />
                </div>
                <div className="border-t border-mist bg-paper-soft px-6 py-5">
                  <Button type="button" onClick={close} className="w-full">
                    Sluiten
                  </Button>
                  <ContactChips />
                </div>
              </div>
            ) : (
              <>
                <div className="relative px-6 pb-5 pt-6">
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Sluiten"
                    className="absolute right-4 top-4 grid size-10 place-items-center text-muted transition-colors hover:bg-paper-soft hover:text-ink"
                  >
                    <CloseIcon className="size-6" />
                  </button>
                  <h2 id="aanvraag-titel" className="pr-10 text-2xl font-bold text-ink">
                    Vraag een voorstel
                  </h2>
                  <p className="mt-1 text-sm text-muted">In drie korte stappen, vrijblijvend</p>
                </div>
                <VoorstelForm
                  key={formKey}
                  variant="drawer"
                  prefill={prefill}
                  onSuccess={() => setSuccess(true)}
                  footerExtra={<ContactChips />}
                />
              </>
            )}
          </div>
        </div>
      )}
    </DrawerContext.Provider>
  );
}

/** No response times here: those are not confirmed yet (data/feiten.ts). */
const VOLGENDE_STAPPEN = [
  "We bekijken je wensen en eventuele foto's.",
  "We nemen contact met je op, op de manier die je koos.",
  "We komen inmeten en bespreken de keuzes bij je thuis. Daarna krijg je je voorstel, met elk onderdeel apart.",
];

function ContactChips() {
  const chip = "inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink";
  return (
    <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2">
      <ContactLink kind="phone" location="drawer" className={chip}>
        Bel {company.telefoon}
      </ContactLink>
      <ContactLink kind="whatsapp" location="drawer" className={chip}>
        WhatsApp
      </ContactLink>
      <a href={`mailto:${company.email}`} className={chip}>
        {company.email}
      </a>
    </div>
  );
}

/** Explicit trigger, for places where a button (not a link) fits better. */
export function AanvraagButton({ children, className }: { children: ReactNode; className?: string }) {
  const { open } = useAanvraagDrawer();
  return (
    <button type="button" onClick={open} className={className}>
      {children}
    </button>
  );
}
