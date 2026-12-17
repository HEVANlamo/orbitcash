"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Home, PiggyBank, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { DESIGN_ACCOUNT } from "@/lib/designData";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/send", label: "Send", icon: ArrowUpRight },
  { href: "/savings", label: "Savings", icon: PiggyBank },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#0F1115] text-[#F8FAFC]">
      <div className="mx-auto flex min-h-screen max-w-[1320px]">
        {/* Desktop Sidebar Rail */}
        <aside className="hidden md:flex md:w-[220px] md:shrink-0 md:flex-col md:justify-between md:border-r md:border-white/[0.07] md:px-4 md:py-6">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2.5 px-2.5">
              <span className="tactile-tile flex h-7 w-7 items-center justify-center rounded-xl bg-[#222631]">
                <span className="h-2.5 w-2.5 rounded-full bg-white" />
              </span>
              <span className="text-[15px] font-semibold tracking-tight text-white">
                OrbitCash
              </span>
            </Link>

            <nav className="space-y-1" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition-colors ${
                      active
                        ? "tactile-tile bg-[#222631] text-white"
                        : "text-[#94A3B8] hover:bg-[#181B22] hover:text-white"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-2 border-t border-white/[0.07] px-2 pt-4">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium text-white">{DESIGN_ACCOUNT.handle}</span>
              <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                Testnet
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-[#64748B]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#94A3B8]" />
              <span>$750 limit left</span>
            </div>
          </div>
        </aside>

        {/* Balanced Main Container */}
        <main className="min-w-0 flex-1 pb-24 md:pb-10">
          <div className="mx-auto w-full max-w-[1040px] px-4 pt-4 md:px-8 md:pt-8">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-white/[0.07] bg-[#0F1115]/95 backdrop-blur md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-3">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium ${
                  active ? "text-white" : "text-[#64748B]"
                }`}
              >
                <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.2 : 1.75} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
