"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Link2,
  PiggyBank,
  Shield,
  X,
} from "lucide-react";
import {
  DESIGN_ACCOUNT,
  DESIGN_ACTIVITIES,
  DESIGN_ASSETS,
  splitUsdParts,
  type ActivityItem,
} from "@/lib/designData";

export default function HomePage() {
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);
  const [showReceive, setShowReceive] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showTech, setShowTech] = useState(false);

  const balance = splitUsdParts(DESIGN_ACCOUNT.totalBalanceUsd);
  const limitUsedPct = Math.round(
    (DESIGN_ACCOUNT.spentTodayUsd / DESIGN_ACCOUNT.dailyLimitUsd) * 100,
  );

  const copyHandle = async () => {
    try {
      await navigator.clipboard.writeText(DESIGN_ACCOUNT.handle);
    } catch {
      // Clipboard may be restricted in headless contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Compact Wallet Top Bar */}
      <header className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={copyHandle}
          className="tactile-tile inline-flex items-center gap-2.5 rounded-full bg-[#181B22] py-1.5 pl-1.5 pr-3.5 text-left transition-colors hover:bg-[#222631]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2563EB] text-[12px] font-semibold text-white">
            A
          </span>
          <span className="text-[13px] font-medium text-white">
            {DESIGN_ACCOUNT.handle}
          </span>
          {copied ? (
            <Check className="h-3.5 w-3.5 text-[#10B981]" />
          ) : (
            <Copy className="h-3.5 w-3.5 text-[#64748B]" />
          )}
        </button>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-[#181B22] px-3 py-1.5 text-[12px] font-medium text-[#94A3B8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          Testnet
        </span>
      </header>

      {/* Balanced 2-Column Desktop / Stacked Mobile */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:items-start">
        {/* Left Column: Balance + 4 Tactile Squircle Actions + Assets */}
        <div className="space-y-6">
          {/* Hero Balance */}
          <section className="flex flex-col items-center py-2 text-center lg:items-start lg:text-left">
            <div className="tabular-nums text-[42px] font-semibold leading-none tracking-[-0.03em] text-white sm:text-[48px]">
              {balance.whole}
              <span className="text-[#64748B]">{balance.cents}</span>
            </div>
            <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/12 px-2.5 py-1 tabular-nums text-[12px] font-medium text-[#10B981]">
              <span>+${DESIGN_ACCOUNT.totalYieldEarnedUsd.toFixed(2)}</span>
              <span className="text-[#10B981]/60">·</span>
              <span>{DESIGN_ACCOUNT.blendApyPercent}% APY</span>
            </div>
          </section>

          {/* 4 Phantom-Style Tactile Squircle Actions */}
          <section className="grid grid-cols-4 gap-2.5">
            <button
              type="button"
              onClick={() => setShowReceive(true)}
              className="tactile-tile flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#181B22] py-3.5 text-[12px] font-medium text-[#F8FAFC] transition-colors hover:bg-[#222631]"
            >
              <ArrowDownLeft className="h-[18px] w-[18px] text-[#3B82F6]" strokeWidth={2} />
              <span>Receive</span>
            </button>

            <Link
              href="/send"
              className="tactile-tile flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#181B22] py-3.5 text-[12px] font-medium text-[#F8FAFC] transition-colors hover:bg-[#222631]"
            >
              <ArrowUpRight className="h-[18px] w-[18px] text-[#3B82F6]" strokeWidth={2} />
              <span>Send</span>
            </Link>

            <Link
              href="/send?mode=link"
              className="tactile-tile flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#181B22] py-3.5 text-[12px] font-medium text-[#F8FAFC] transition-colors hover:bg-[#222631]"
            >
              <Link2 className="h-[18px] w-[18px] text-[#10B981]" strokeWidth={2} />
              <span>Link</span>
            </Link>

            <Link
              href="/savings"
              className="tactile-tile flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#181B22] py-3.5 text-[12px] font-medium text-[#F8FAFC] transition-colors hover:bg-[#222631]"
            >
              <PiggyBank className="h-[18px] w-[18px] text-[#10B981]" strokeWidth={2} />
              <span>Save</span>
            </Link>
          </section>

          {/* Assets Card */}
          <section className="space-y-2.5">
            <h2 className="px-1 text-[13px] font-medium text-[#94A3B8]">Assets</h2>
            <div className="divide-y divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.07] bg-[#181B22]">
              {DESIGN_ASSETS.map((asset) => {
                const row = (
                  <div className="flex items-center justify-between px-4 py-3.5 transition-colors hover:bg-[#222631]/65">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold ${asset.tint}`}
                      >
                        {asset.symbol}
                      </span>
                      <div>
                        <div className="text-[14px] font-medium text-white">
                          {asset.name}
                        </div>
                        <div className="tabular-nums text-[12px] text-[#94A3B8]">
                          {asset.sublabel}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="tabular-nums text-[14px] font-semibold text-white">
                        {asset.usdValue}
                      </div>
                      <div
                        className={`tabular-nums text-[12px] ${
                          asset.metaTone === "positive"
                            ? "text-[#10B981]"
                            : "text-[#64748B]"
                        }`}
                      >
                        {asset.meta}
                      </div>
                    </div>
                  </div>
                );

                return asset.id === "savings" ? (
                  <Link key={asset.id} href="/savings" className="block">
                    {row}
                  </Link>
                ) : (
                  <div key={asset.id}>{row}</div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Column: Pending Link + Concise Activity + Daily Limit */}
        <div className="space-y-5">
          {/* Pending Link Tile */}
          <button
            type="button"
            onClick={() => {
              setShowTech(false);
              setSelectedActivity(DESIGN_ACTIVITIES[0]);
            }}
            className="tactile-tile flex w-full items-center justify-between rounded-2xl border border-white/[0.07] bg-[#181B22] px-4 py-3.5 text-left transition-colors hover:bg-[#222631]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#10B981]/15 text-[#10B981]">
                <Clock className="h-4 w-4" />
              </span>
              <div>
                <div className="text-[14px] font-medium text-white">
                  Pending · Maya Lin
                </div>
                <div className="text-[12px] text-[#94A3B8]">
                  41h left · <span className="text-[#10B981]">4.82% APY</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="tabular-nums text-[14px] font-semibold text-white">
                $250.00
              </span>
              <ChevronRight className="h-4 w-4 text-[#64748B]" />
            </div>
          </button>

          {/* Activity List (Ultra-concise, zero ellipsis) */}
          <section className="space-y-2.5">
            <h2 className="px-1 text-[13px] font-medium text-[#94A3B8]">Activity</h2>
            <div className="divide-y divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.07] bg-[#181B22]">
              {DESIGN_ACTIVITIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setShowTech(false);
                    setSelectedActivity(item);
                  }}
                  className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[#222631]/65"
                >
                  <div className="flex min-w-0 items-center gap-3 pr-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#222631] text-[12px] font-semibold text-[#94A3B8]">
                      {item.title.charAt(0)}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[14px] font-medium text-white">
                        {item.title}
                      </div>
                      <div data-activity-sub className="text-[12px] text-[#94A3B8]">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div
                      className={`tabular-nums text-[14px] font-semibold ${
                        item.direction === "yield" || item.direction === "in"
                          ? "text-[#10B981]"
                          : "text-white"
                      }`}
                    >
                      {item.amount}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Compact Security / Daily Limit Card */}
          <section className="rounded-2xl border border-white/[0.07] bg-[#181B22] p-4">
            <div className="flex items-center justify-between text-[13px]">
              <span className="inline-flex items-center gap-2 font-medium text-white">
                <Shield className="h-4 w-4 text-[#3B82F6]" />
                Daily limit
              </span>
              <span className="tabular-nums text-[#94A3B8]">
                ${DESIGN_ACCOUNT.spentTodayUsd} / ${DESIGN_ACCOUNT.dailyLimitUsd.toLocaleString("en-US")}
              </span>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#222631]">
              <div
                className="h-full rounded-full bg-white"
                style={{ width: `${limitUsedPct}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#64748B]">
              <span>Passkey active</span>
              <span>Guardian required above $1,000</span>
            </div>
          </section>
        </div>
      </div>

      {/* Receive Modal */}
      {showReceive && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
          onClick={() => setShowReceive(false)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl border border-white/[0.1] bg-[#181B22] p-6 sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-semibold text-white">Receive</h3>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setShowReceive(false)}
                className="rounded-full p-1.5 text-[#94A3B8] hover:bg-[#222631] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-5 rounded-2xl border border-white/[0.07] bg-[#0F1115] p-4">
              <div className="text-[12px] text-[#94A3B8]">Handle</div>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[18px] font-semibold text-white">
                  {DESIGN_ACCOUNT.handle}
                </span>
                <button
                  type="button"
                  onClick={copyHandle}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#222631] px-3 py-1.5 text-[12px] font-medium text-white hover:bg-[#2C3140]"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#10B981]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      {selectedActivity && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
          onClick={() => setSelectedActivity(null)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl border border-white/[0.1] bg-[#181B22] p-6 sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-[#94A3B8]">Receipt</span>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setSelectedActivity(null)}
                className="rounded-full p-1.5 text-[#94A3B8] hover:bg-[#222631] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 space-y-1">
              <div className="tabular-nums text-[28px] font-semibold text-white">
                {selectedActivity.amount}
              </div>
              <div className="text-[14px] text-[#94A3B8]">{selectedActivity.title}</div>
            </div>
            <div className="mt-5 space-y-3 border-t border-white/[0.07] pt-4 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Status</span>
                <span className="font-medium text-[#10B981]">{selectedActivity.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Time</span>
                <span className="text-white">{selectedActivity.timestamp}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Details</span>
                <span className="text-white">{selectedActivity.counterparty}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Fee</span>
                <span className="text-white">$0.00</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowTech((v) => !v)}
              className="mt-4 text-[12px] font-medium text-[#94A3B8] hover:text-white"
            >
              {showTech ? "Hide technical details" : "Technical details"}
            </button>
            {showTech && (
              <div className="mt-2 break-all rounded-xl border border-white/[0.07] bg-[#0F1115] p-3 font-mono text-[11px] text-[#94A3B8]">
                TX: {selectedActivity.txHash}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
