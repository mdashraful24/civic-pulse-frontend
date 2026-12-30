"use client";

import { LayoutDashboard, LogOut, Menu, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/components/auth-provider";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar } from "@/components/ui/avatar";
import { Button, buttonStyles } from "@/components/ui/button";
import { getApiErrorMessage } from "@/lib/api";
import { roleLabels } from "@/lib/constants";
import { cn } from "@/lib/format";
import { PUBLIC_PAGES } from "@/lib/public-pages";
import type { AuthUser } from "@/lib/types";

const links = [
  ...PUBLIC_PAGES.map((page) => ({ href: page.href, label: page.label })),
];

function isLinkActive(href: string, current: string) {
  if (href.startsWith("/#")) {
    return (
      current === "" &&
      typeof window !== "undefined" &&
      window.location.hash === href.slice(1)
    );
  }
  if (href === "") return current === "";
  return current === href || current.startsWith(`${href}/`);
}

export function SiteHeader() {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const current = pathname?.replace(/\/$/, "") || "";

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setLoggingOut(false);
    }
  };

  useEffect(() => {
    if (pathname) setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const handlePointer = (event: MouseEvent | TouchEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("touchstart", handlePointer);
    document.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("touchstart", handlePointer);
      document.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-line/80 bg-paper/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 w-full max-w-312 items-center justify-between gap-3 sm:gap-4 px-4 lg:px-0">
        <Logo />

        <nav className="hidden items-center gap-0.5 lg:flex">
          {links.map((link) => {
            const href = link.href.replace(/\/$/, "");
            const active = isLinkActive(href, current);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-[1rem] font-medium transition",
                  active
                    ? "bg-brand-soft text-brand"
                    : "hover:bg-ink/5 hover:text-ink dark:text-slate-300",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {loading ? (
            <div className="h-10 w-36 animate-pulse rounded-xl bg-stone-200/70" />
          ) : user ? (
            <>
              <Link href="/dashboard" className={buttonStyles({ size: "xs" })}>
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
              <UserAccountMenu
                user={user}
                onLogout={() => void handleLogout()}
                loggingOut={loggingOut}
              />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={buttonStyles({ variant: "ghost", size: "xs" })}
              >
                Log in
              </Link>
              <Link href="/register" className={buttonStyles({ size: "xs" })}>
                Report an issue
              </Link>
            </>
          )}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="site-mobile-nav"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open ? (
        <div
          id="site-mobile-nav"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-paper px-4 pb-5 pt-3 shadow-lg shadow-black/5 sm:px-6 lg:hidden"
        >
          <nav className="grid gap-1">
            {links.map((link) => {
              const href = link.href.replace(/\/$/, "");
              const active = isLinkActive(href, current);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-[1rem] font-medium",
                    active
                      ? "bg-brand-soft text-brand"
                      : "text-stone-700 hover:bg-ink/5",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 grid gap-2 border-t border-line pt-3">
            {loading ? (
              <div className="grid gap-2">
                <div className="h-11 animate-pulse rounded-xl bg-stone-200/70" />
                <div className="h-10 animate-pulse rounded-xl bg-stone-200/70" />
              </div>
            ) : user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setOpen(false)}
                  className={buttonStyles({})}
                >
                  Open dashboard
                </Link>
                <UserAccountMenu
                  user={user}
                  onLogout={() => void handleLogout()}
                  loggingOut={loggingOut}
                  mobile
                />
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className={buttonStyles({ variant: "outline", size: "md" })}
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className={buttonStyles({ size: "md" })}
                >
                  Create an account
                </Link>
              </>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}

function UserAccountMenu({
  user,
  onLogout,
  loggingOut,
  mobile = false,
}: {
  user: AuthUser;
  onLogout: () => void;
  loggingOut: boolean;
  mobile?: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pathname) setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const handlePointer = (event: MouseEvent | TouchEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("touchstart", handlePointer);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("touchstart", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div ref={menuRef} className={cn("relative", mobile && "w-full")}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={`Account menu for ${user.name}`}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          "flex cursor-pointer items-center transition hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20",
          mobile
            ? "w-full gap-2 rounded-xl px-1 py-2 text-left"
            : "h-10 w-10 justify-center rounded-full",
        )}
      >
        <Avatar
          name={user.name}
          src={user.imageUrl}
          size={mobile ? "xs" : "md"}
          className="shrink-0"
        />
        {mobile ? (
          <>
            <span className="min-w-0 flex-1 truncate text-sm font-semibold">
              {user.name}
            </span>
            <span className="shrink-0 text-xs text-stone-500">
              {roleLabels[user.role]}
            </span>
          </>
        ) : null}
      </button>

      {open ? (
        <div
          role="menu"
          className={cn(
            "z-50 mt-2 overflow-hidden rounded-xl border border-line bg-surface p-1 shadow-xl shadow-black/10",
            mobile ? "relative w-full" : "absolute right-0 w-60",
          )}
        >
          <div className="border-b border-line px-3 py-2.5">
            <p className="truncate text-[0.9rem] font-semibold text-ink">
              {user.name}
            </p>
            <p className="mt-0.5 text-[0.8rem]">
              {roleLabels[user.role]}
            </p>
          </div>
          <Link
            href="/dashboard/profile"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-semibold text-stone-600 transition hover:bg-ink/5 hover:text-ink"
          >
            <UserRound className="h-4 w-4" />
            Profile &amp; security
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onLogout();
            }}
            disabled={loggingOut}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" />
            {loggingOut ? "Signing out…" : "Log out"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
