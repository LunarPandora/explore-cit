"use client";

import { useState, useSyncExternalStore } from "react";
import { CheckIcon, LinkIcon, ShareIcon } from "@/components/ui/Icons";

const subscribe = () => () => {};

export function ShareRow({ title }: { title: string }) {
  const url = useSyncExternalStore(
    subscribe,
    () => window.location.href,
    () => "",
  );
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyLink() {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2600);
    } catch {
      setStatus("error");
    }
  }

  async function nativeShare() {
    if (!url) return;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* The reader dismissed the share sheet; no message is needed. */
        return;
      }
    }
    await copyLink();
  }

  const mailHref = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(
    url || "Explore Calvin — article",
  )}`;

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="mr-1 text-[12.5px] font-semibold text-slate-ink">
        Share
      </span>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-4 text-[13.5px] font-medium text-ink transition-colors hover:border-maroon hover:text-maroon"
      >
        {status === "copied" ? <CheckIcon className="size-4 text-maroon" /> : <LinkIcon className="size-4" />}
        {status === "copied" ? "Link copied" : status === "error" ? "Copy failed" : "Copy link"}
      </button>
      <button
        type="button"
        onClick={nativeShare}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-4 text-[13.5px] font-medium text-ink transition-colors hover:border-maroon hover:text-maroon"
      >
        <ShareIcon className="size-4" /> Share
      </button>
      <a
        href={mailHref}
        className="inline-flex h-10 items-center rounded-full border border-ink/15 bg-white/70 px-4 text-[13.5px] font-medium text-ink transition-colors hover:border-maroon hover:text-maroon"
      >
        Email
      </a>
      <span aria-live="polite" className="sr-only">
        {status === "copied" ? "Link copied to clipboard." : status === "error" ? "Could not copy the link." : ""}
      </span>
    </div>
  );
}
