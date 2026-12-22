import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";
import { calvinLinks, site, socialLinks } from "@/data/explore";
import { navItems } from "@/data/editorial";

export function Footer() {
  return (
    <footer className="bg-[#2a0607] text-white">
      <div className="shell pb-8 pt-[clamp(56px,7vw,96px)]">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-12">
          <div className="sm:col-span-3 lg:col-span-4">
            <a
              href={site.home}
              target="_blank"
              rel="noreferrer"
              aria-label="Calvin Institute of Technology"
              className="inline-block rounded-xl"
            >
              <Image
                src="/brand/cit-logo-white.png"
                alt="Calvin Institute of Technology"
                width={300}
                height={98}
                className="h-11 w-auto sm:h-12"
              />
            </a>
            <p className="mt-6 text-[clamp(26px,2.6vw,36px)] font-bold leading-tight tracking-[-0.03em]">
              Explore Calvin
            </p>
            <p className="mt-2 max-w-[36ch] text-[14px] leading-relaxed text-white/70">
              An editorial publication from Calvin Institute of Technology. Stories, questions and
              field guides from four initiatives.
            </p>
            <p className="mt-6 text-[12.5px] font-semibold text-gold">
              {site.tagline}
            </p>
          </div>

          <nav aria-label="Explore" className="lg:col-span-3">
            <p className="text-[12.5px] font-semibold text-white/55">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[14px] text-white/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/"
                  className="text-[14px] text-white/80 transition-colors hover:text-white"
                >
                  Explore Calvin home
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Calvin Institute of Technology" className="lg:col-span-3">
            <p className="text-[12.5px] font-semibold text-white/55">
              Calvin Institute of Technology
            </p>
            <ul className="mt-4 space-y-2.5">
              {calvinLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[14px] text-white/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Connect" className="lg:col-span-2">
            <p className="text-[12.5px] font-semibold text-white/55">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[14px] text-white/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://cit.to/askcalvin"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[14px] text-white/80 transition-colors hover:text-white"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[12.5px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Calvin Institute of Technology · {site.tagline}
          </p>
          <p className="max-w-[58ch]">
            Design mockup: stories and author names are illustrative editorial samples.
          </p>
          <a
            href={site.home}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-white"
          >
            calvin.ac.id <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
