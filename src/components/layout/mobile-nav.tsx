"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ExternalLink, Menu, Settings, UserRound, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Member } from "@/lib/data/types";
import { cn } from "@/lib/utils";
import { groupsFor, isActivePath } from "./sidebar";

/**
 * Navigasi CMS di ponsel: bilah bawah berisi menu utama + tombol "Lainnya"
 * yang membuka lembar berisi menu sisanya, pengaturan, dan profil.
 */
export function MobileNav({ member }: { member: Member }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const groups = groupsFor(member.role);
  const all = groups.flatMap((g) => g.items);
  const main = all.slice(0, 4);
  const rest = all.slice(4);
  const restActive =
    rest.some((i) => isActivePath(pathname, i.href)) ||
    isActivePath(pathname, "/settings") ||
    pathname.startsWith("/profile");

  const extra = [
    ...rest,
    { href: "/settings", label: "Pengaturan", icon: Settings },
    { href: "/profile", label: "Profil saya", icon: UserRound },
    { href: "/", label: "Lihat website", icon: ExternalLink, external: true },
  ];

  return (
    <>
      <nav
        aria-label="Menu Humas Eksyar"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-foreground/[0.08] bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <ul className="mx-auto flex max-w-md items-stretch justify-around px-1">
          {main.map(({ href, label, icon: Icon }) => {
            const active = isActivePath(pathname, href);
            return (
              <li key={href} className="flex-1">
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-14 flex-col items-center justify-center gap-0.5 text-[12px] font-medium transition-colors",
                    active ? "text-brand-600 dark:text-brand-300" : "text-foreground/60",
                  )}
                >
                  <Icon className="size-5" strokeWidth={active ? 2.2 : 1.75} />
                  {label}
                </Link>
              </li>
            );
          })}
          <li className="flex-1">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              className={cn(
                "flex min-h-14 w-full flex-col items-center justify-center gap-0.5 text-[12px] font-medium transition-colors",
                restActive ? "text-brand-600 dark:text-brand-300" : "text-foreground/60",
              )}
            >
              <Menu className="size-5" strokeWidth={1.75} />
              Lainnya
            </button>
          </li>
        </ul>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Tutup menu"
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/30 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              role="dialog"
              aria-label="Menu lainnya"
              className="fixed inset-x-0 bottom-0 z-50 rounded-t-3xl bg-background px-4 pb-[calc(env(safe-area-inset-bottom)+16px)] pt-3 shadow-2xl lg:hidden"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
            >
              <div className="flex items-center justify-between px-1 pb-2">
                <span className="text-[15px] font-semibold">Menu lainnya</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup"
                  className="grid size-10 place-items-center rounded-full text-foreground/60 hover:bg-foreground/[0.05]"
                >
                  <X className="size-5" />
                </button>
              </div>
              <ul className="grid gap-1">
                {extra.map(({ href, label, icon: Icon, ...r }) => {
                  const external = "external" in r && r.external;
                  const active = !external && isActivePath(pathname, href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        target={external ? "_blank" : undefined}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex min-h-12 items-center gap-3 rounded-xl px-3 text-[15px] transition-colors",
                          active ? "bg-foreground/[0.06] font-medium" : "hover:bg-foreground/[0.04]",
                        )}
                      >
                        <Icon className="size-5 text-foreground/60" strokeWidth={1.75} />
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
