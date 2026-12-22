"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { NavigationItem } from "./navigation";

type Props = {
  items: readonly NavigationItem[];
  activePath: string;
};

function isActive(path: string, href: string): boolean {
  return href === "/"
    ? path === "/"
    : path === href || path.startsWith(href + "/");
}

export function MobileNavigation({ items, activePath }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const scrollStyle = useRef<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  const restoreScroll = useCallback(() => {
    if (scrollStyle.current === null) return;
    document.documentElement.style.overflow = scrollStyle.current;
    scrollStyle.current = null;
  }, []);

  const onClosed = useCallback(() => {
    if (ref.current?.open) return;
    setVisible(false);
    setDialogOpen(false);
    restoreScroll();
    // A mobile drawer may have been closed by resizing to desktop.
    if (trigger.current && trigger.current.getClientRects().length)
      trigger.current.focus({ preventScroll: true });
  }, [restoreScroll]);

  const finishClose = useCallback(() => {
    if (ref.current?.open) ref.current.close();
    onClosed();
  }, [onClosed]);

  const openDrawer = () => {
    const dialog = ref.current;
    if (!dialog || dialog.open) return;
    // Lock the viewport, not the body: a body overflow container breaks sticky headers.
    scrollStyle.current = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialog.showModal();
    setDialogOpen(true);
    setVisible(true);
    closer.current?.focus({ preventScroll: true });
  };

  const closeDrawer = () => {
    if (reduced) finishClose();
    else setVisible(false);
  };

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (query.matches && ref.current?.open) finishClose();
    };
    query.addEventListener("change", onResize);
    return () => {
      query.removeEventListener("change", onResize);
      restoreScroll();
    };
  }, [finishClose, restoreScroll]);

  // Also dismiss if a navigation occurs outside the drawer (e.g. browser Back).
  useEffect(() => {
    if (ref.current?.open) finishClose();
  }, [activePath, finishClose]);

  return (
    <div className="lg:hidden">
      <button
        ref={trigger}
        type="button"
        aria-label="Open navigation"
        aria-haspopup="dialog"
        aria-expanded={dialogOpen}
        aria-controls="mobile-nav"
        onClick={openDrawer}
        className="inline-flex size-12 items-center justify-center rounded-lg border border-stone-200 text-forest transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-brand"
      >
        <Menu size={24} />
      </button>
      <dialog
        ref={ref}
        id="mobile-nav"
        aria-labelledby="mobile-navigation-title"
        onClose={onClosed}
        onKeyDown={(event) => {
          // Keep both keyboard tab directions inside the menu rather than
          // allowing focus to leave for browser chrome at either end.
          if (event.key !== "Tab") return;
          const focusable = [
            ...event.currentTarget.querySelectorAll<HTMLElement>(
              "a[href], button:not([disabled])",
            ),
          ].filter((element) => element.tabIndex >= 0);
          const first = focusable.at(0);
          const last = focusable.at(-1);
          const active = document.activeElement;
          if (event.shiftKey && active === first && last) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && active === last && first) {
            event.preventDefault();
            first.focus();
          }
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeDrawer();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-transparent"
      >
        <div className="relative h-full w-full">
          <motion.button
            type="button"
            aria-label="Dismiss navigation"
            tabIndex={-1}
            onClick={closeDrawer}
            initial={false}
            animate={{ opacity: visible ? 1 : 0 }}
            transition={{ duration: reduced ? 0 : 0.22 }}
            className="absolute inset-0 size-full bg-black/45"
          />
          <motion.div
            initial={false}
            animate={{ x: visible ? 0 : "100%" }}
            transition={{
              duration: reduced ? 0 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            onAnimationComplete={() => {
              if (!visible && ref.current?.open) finishClose();
            }}
            className="absolute inset-y-0 right-0 flex h-full w-[min(90vw,390px)] flex-col overflow-y-auto overscroll-contain bg-white text-forest"
          >
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-stone-100 px-5 py-4">
              <Link
                href="/"
                onClick={closeDrawer}
                aria-label="Re-Skill Nigeria home"
              >
                <Image
                  src="/images/logo.webp"
                  alt="Re-Skill Nigeria"
                  width={125}
                  height={84}
                  className="h-16 w-auto object-contain"
                />
              </Link>
              <button
                ref={closer}
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-stone-200 text-forest hover:bg-cream focus-visible:outline-2 focus-visible:outline-brand"
              >
                <X size={23} />
              </button>
            </div>
            <div className="px-5 py-6">
              <h2 id="mobile-navigation-title" className="sr-only">
                Website navigation
              </h2>
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1"
              >
                {items.map((item) => {
                  const active = isActive(activePath, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeDrawer}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-[52px] items-center justify-between gap-2 rounded-lg px-4 py-3 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand ${active ? "bg-green-50 text-brand" : "text-ink hover:bg-cream"}`}
                    >
                      {item.label}
                      <ArrowRight
                        size={17}
                        className={active ? "text-brand" : "text-stone-400"}
                      />
                    </Link>
                  );
                })}
              </nav>
              <Link
                href="/register"
                onClick={closeDrawer}
                className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                Register interest <ArrowUpRight size={17} />
              </Link>
              <Link
                href="/partnerships"
                onClick={closeDrawer}
                className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-lg border border-brand px-4 py-3 text-sm font-semibold text-brand hover:bg-cream focus-visible:outline-2 focus-visible:outline-brand"
              >
                Partner with us <ArrowUpRight size={17} />
              </Link>
            </div>
          </motion.div>
        </div>
      </dialog>
    </div>
  );
}
