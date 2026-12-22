"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { initiatives, site } from "@/data/explore";
import { navItems } from "@/data/editorial";
import { ArrowUpRight, CloseIcon, MenuIcon, SearchIcon } from "@/components/ui/Icons";

const EASE = [0.16, 1, 0.3, 1] as const;

const menuItems = [
  { label: "Explore Journal", href: "/journal", index: "", note: "The editorial portal: every story, series and idea in one place." },
  { label: "Discover", href: "/stories", index: "", note: "Every story, series and preview in one place." },
  ...initiatives.map((item) => ({
    label: item.name,
    href: `/${item.id}`,
    index: item.index,
    note: item.character,
  })),
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 34, mass: 0.35 });

  function isActive(href: string) {
    if (href === "/stories") return pathname === "/stories" || pathname.startsWith("/stories/");
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 16);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        window.setTimeout(() => menuButtonRef.current?.focus(), 0);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function closeMenu(returnFocus = false) {
    setOpen(false);
    if (returnFocus) window.setTimeout(() => menuButtonRef.current?.focus(), 0);
  }

  return (
    <>
      <motion.span
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gold"
      />

      <header className="fixed inset-x-0 top-0 z-50 px-[clamp(10px,2vw,24px)] pt-[clamp(10px,1.5vw,18px)]">
        <motion.div
          initial={reduce ? false : { y: -22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          className={`mx-auto flex max-w-[1320px] items-center justify-between gap-2 rounded-full border py-1.5 pl-2.5 pr-2 transition-[background-color,box-shadow,border-color] duration-300 ${
            scrolled
              ? "border-white/80 bg-white/85 shadow-[0_18px_50px_-26px_rgba(23,24,28,0.55)] backdrop-blur-2xl"
              : "border-white/55 bg-white/55 shadow-[0_10px_36px_-24px_rgba(23,24,28,0.35)] backdrop-blur-xl"
          }`}
        >
          <Link
            href="/"
            aria-label="Explore Calvin, home"
            className="flex shrink-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-2"
          >
            <Image
              src="/brand/icon-192.png"
              alt=""
              width={32}
              height={32}
              className="size-8 object-contain"
            />
            <span className="text-[15px] font-bold tracking-[-0.01em] text-ink sm:text-[16px]">
              Explore Calvin
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
            {navItems.map((item) => {
              const on = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={on ? "page" : undefined}
                  className={`relative isolate inline-flex h-10 items-center whitespace-nowrap rounded-full px-3.5 text-[13px] font-medium transition-colors ${
                    on ? "text-white" : "text-ink/75 hover:bg-maroon/[0.06] hover:text-ink"
                  }`}
                >
                  {on ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-maroon shadow-[0_8px_20px_-10px_rgba(128,5,7,0.8)]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/journal#journal-search"
              aria-label="Search Explore Journal stories"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white/50 text-ink transition-colors hover:border-ink/25 hover:bg-white"
            >
              <SearchIcon className="size-[17px]" />
            </Link>
            <a
              href={site.home}
              target="_blank"
              rel="noreferrer"
              className="hidden h-10 items-center gap-1.5 rounded-full bg-ink px-4 text-[13px] font-medium text-white transition-colors hover:bg-maroon xl:inline-flex"
            >
              calvin.ac.id <ArrowUpRight className="size-4" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="contents-panel"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-maroon px-4 text-[13.5px] font-medium text-white transition-colors hover:bg-maroon-deep xl:hidden"
            >
              Contents <MenuIcon className="size-4" />
            </button>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="contents"
            role="dialog"
            aria-modal="true"
            aria-label="Contents"
            className="fixed inset-0 z-[70] xl:hidden"
          >
            <motion.button
              type="button"
              aria-label="Close contents"
              onClick={() => closeMenu(true)}
              className="absolute inset-0 h-full w-full cursor-default bg-ink/45 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />
            <motion.div
              id="contents-panel"
              initial={reduce ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: EASE }}
              className="absolute inset-y-2 right-2 flex w-[min(370px,calc(100vw-16px))] flex-col overflow-y-auto rounded-[30px] border border-white/70 bg-paper p-5 shadow-[0_40px_90px_-30px_rgba(23,24,28,0.6)] sm:inset-y-3 sm:right-3 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-2.5 text-[15px] font-bold text-ink">
                  <Image
                    src="/brand/icon-192.png"
                    alt=""
                    width={28}
                    height={28}
                    className="size-7 object-contain"
                  />
                  Explore Calvin
                </p>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => closeMenu(true)}
                  aria-label="Close contents"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  <CloseIcon className="size-4" />
                </button>
              </div>

              <p className="mt-6 text-[12.5px] font-semibold text-slate-ink">
                Explore
              </p>
              <nav aria-label="Contents" className="mt-1.5 flex flex-col">
                {menuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => closeMenu(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="group -mx-2 flex items-start justify-between gap-4 rounded-2xl px-3 py-3.5 transition-colors hover:bg-white"
                  >
                    <span>
                      {item.index ? (
                        <span className="block text-[12px] font-semibold text-maroon">
                          {item.index}
                        </span>
                      ) : null}
                      <span
                        className={`${item.index ? "mt-0.5" : ""} block text-[21px] font-bold leading-tight tracking-[-0.02em] ${
                          isActive(item.href) ? "text-maroon" : "text-ink"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="mt-1 block text-[13.5px] leading-snug text-slate-ink">
                        {item.note}
                      </span>
                    </span>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-slate-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon" />
                  </Link>
                ))}
              </nav>

              <div className="mt-auto pt-6">
                <a
                  href={site.home}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-12 items-center justify-between rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-colors hover:bg-maroon"
                >
                  calvin.ac.id <ArrowUpRight className="size-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
