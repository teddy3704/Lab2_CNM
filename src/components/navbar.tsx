"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";

const navItems = [
  { href: "/", label: "Trang chủ" },
  { href: "/about", label: "Giới thiệu" },
  { href: "/resume", label: "Hồ sơ" },
  { href: "/projects", label: "Dự án" },
  { href: "/blog", label: "Blog" },
];

export function Navbar() {
  const pathname = usePathname();
  const isActiveLink = (href: string) => {
    if (href === "/") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/45 bg-background/92 backdrop-blur-2xl">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 rounded-4xl border border-white/55 bg-white/46 px-4 py-4 shadow-[0_18px_46px_rgba(24,35,15,0.08)] lg:flex-row lg:items-center lg:justify-between lg:px-5">
          <div className="flex items-center justify-between gap-4 lg:min-w-[20rem]">
            <Link href="/" className="flex min-w-0 items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold tracking-[0.2em] text-white shadow-[0_14px_32px_rgba(31,95,81,0.3)]">
                {profile.initials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium uppercase tracking-[0.34em] text-primary/72">
                  MSSV {profile.studentId}
                </p>
                <p className="truncate text-xl font-semibold tracking-tight text-foreground">
                  {profile.name}
                </p>
              </div>
            </Link>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center rounded-full border border-primary/18 bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark lg:hidden"
            >
              Gửi brief
            </Link>
          </div>

          <nav className="grid w-full grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:w-auto lg:justify-center lg:rounded-full lg:border lg:border-foreground/10 lg:bg-white/72 lg:p-1.5 lg:shadow-[0_12px_32px_rgba(24,35,15,0.08)]">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActiveLink(item.href) ? "page" : undefined}
                className={`rounded-full border px-4 py-2 text-center text-sm font-medium transition ${
                  isActiveLink(item.href)
                    ? "border-foreground/10 bg-foreground text-white shadow-[0_14px_30px_rgba(24,35,15,0.18)] lg:border-transparent"
                    : "border-foreground/10 bg-white/75 text-foreground/75 hover:border-primary hover:bg-primary hover:text-white lg:border-transparent lg:bg-transparent"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className="hidden items-center rounded-full border border-primary/18 bg-primary px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(31,95,81,0.24)] transition hover:-translate-y-0.5 hover:bg-primary-dark lg:inline-flex"
          >
            Gửi brief / liên hệ
          </Link>
        </div>
      </div>
    </header>
  );
}