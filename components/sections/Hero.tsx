"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { initiatives, site } from "@/data/explore";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";

const EASE = [0.16, 1, 0.3, 1] as const;

function Line({
  children,
  delay,
  reduce,
}: {
  children: ReactNode;
  delay: number;
  reduce: boolean | null;
}) {
  return (
    <motion.span
      className="block"
      initial={reduce ? false : { opacity: 0, y: 38 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-x-clip bg-paper pb-[clamp(72px,7vw,104px)] pt-[clamp(112px,11.5vw,156px)]"
    >
      <div className="shell">
        <div className="grid items-end gap-x-10 gap-y-8 lg:grid-cols-12">
          <h1 id="hero-title" className="lg:col-span-8">
            <span className="sr-only">Explore Calvin</span>
            <span
              aria-hidden="true"
              className="block text-[clamp(62px,12.4vw,184px)] leading-[0.84] tracking-[-0.05em]"
            >
              <Line delay={0.08} reduce={reduce}>
                <span className="block font-light text-ink">Explore</span>
              </Line>
              <Line delay={0.18} reduce={reduce}>
                <span className="block font-black text-maroon">Calvin</span>
              </Line>
            </span>
          </h1>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: EASE }}
            className="lg:col-span-4 lg:pb-[clamp(8px,1.4vw,22px)]"
          >
            <p className="max-w-[40ch] text-[clamp(16.5px,1.45vw,20px)] leading-[1.6] text-slate-ink">
              Four initiatives, each with its own character. Wonder Space, The U Project, Your
              Next Chapter, and Challenge Accepted! Read a story, or begin anywhere.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/stories"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-maroon px-6 text-[14.5px] font-semibold text-white shadow-[0_16px_34px_-16px_rgba(128,5,7,0.7)] transition-colors hover:bg-maroon-deep"
              >
                Read the stories{" "}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={site.home}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-12 items-center gap-1.5 rounded-full border border-ink/15 bg-white/60 px-5 text-[14.5px] font-medium text-ink backdrop-blur transition-colors hover:border-ink/30 hover:bg-white"
              >
                calvin.ac.id{" "}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.44, ease: EASE }}
          className="relative mt-[clamp(34px,4.6vw,64px)]"
        >
          <div className="relative aspect-[4/3.2] overflow-hidden rounded-[clamp(24px,3vw,42px)] bg-paper-2 shadow-[0_40px_90px_-50px_rgba(23,24,28,0.55)] sm:aspect-[16/9] lg:aspect-[16/6.7]">
            <Image
              src="/photos/students-forecourt.jpg"
              alt="Students sitting on the steps of the forecourt at Menara Calvin, with the globe sculpture behind them."
              fill
              priority
              sizes="(min-width: 1360px) 1224px, 100vw"
              className="object-cover object-[50%_36%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(23,24,28,0.06)_0%,rgba(23,24,28,0)_40%,rgba(23,24,28,0.28)_100%)]" />
          </div>

          <nav
            aria-label="Four initiatives"
            className="relative z-10 mx-auto -mt-[clamp(26px,3.6vw,48px)] w-[calc(100%-clamp(10px,2.6vw,36px))] rounded-[clamp(22px,2.4vw,32px)] border border-white/70 bg-white/75 p-2 shadow-[0_30px_70px_-30px_rgba(23,24,28,0.45)] backdrop-blur-2xl"
          >
            <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
              {initiatives.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/${item.id}`}
                    className="group relative flex h-full flex-col rounded-[18px] px-4 py-4 transition-colors duration-300 hover:bg-white sm:px-5 sm:py-5"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-[12px] font-semibold text-maroon">
                        {item.index}
                      </span>
                      <ArrowUpRight className="size-4 text-slate-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon" />
                    </span>
                    <span className="mt-2 block text-[clamp(17px,1.5vw,20px)] font-bold leading-tight tracking-[-0.02em] text-ink">
                      {item.name}
                    </span>
                    <span className="mt-1.5 block text-[13px] leading-snug text-slate-ink">
                      {item.character}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </motion.div>
      </div>
    </section>
  );
}
