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
  PiggyBank,
  Shield,
  X,
} from "lucide-react";
import {
  DESIGN_ACCOUNT,
  DESIGN_ACTIVITIES,
  splitUsdParts,
  type ActivityItem,
} from "@/lib/designData";

export default function HomePage() {
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);
  const [showReceive, setShowReceive] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showTech, setShowTech] = useState(false);

  const balance = splitUsdParts(DESIGN_ACCOUNT.totalBalanceUsd);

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
    <div className="space-y-8">
      {/* Top Bar */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2.5 md:hidden">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-[#14171F]">
            <span className="h-2.5 w-2.5 rounded-full bg-white" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-white">
            OrbitCash
          </span>
        </div>
        <div className="hidden text-[13px] font-medium text-[#94A3B8] md:block">
          Main account · USD &amp; XLM
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#14171F] px-3 py-1 text-[12px] font-medium text-[#94A3B8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            {DESIGN_ACCOUNT.handle}
          </span>
        </div>
      </header>

      {/* Hero Balance Directly on Dark Canvas */}
      <section className="space-y-5">
        <div className="space-y-1.5">
          <p className="text-[13px] font-medium text-[#94A3B8]">Total balance</p>
          <div className="tabular-nums text-[40px] font-semibold leading-none tracking-[-0.03em] text-white md:text-[48px]">
            {balance.whole}
            <span className="text-[#64748B]">{balance.cents}</span>
          </div>
          <p className="tabular-nums text-[13px] font-medium text-[#10B981]">
            +${DESIGN_ACCOUNT.totalYieldEarnedUsd.toFixed(2)} earned · {DESIGN_ACCOUNT.blendApyPercent}% APY on savings
          </p>
        </div>

        {/* 3 Primary Banking Actions */}
        <div className="grid grid-cols-3 gap-2.5 sm:max-w-[420px]">
          <Link
            href="/send"
            className="flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-[14px] font-semibold text-[#0B0D11] transition-opacity hover:opacity-90"
          >
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
            <span>Send</span>
          </Link>
          <button
            type="button"
            onClick={() => setShowReceive(true)}
            className="flex items-center justify-center gap-2 rounded-full border border-white/[0.1] bg-[#1C202B] px-4 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#242938]"
          >
            <ArrowDownLeft className="h-4 w-4" strokeWidth={2} />
            <span>Receive</span>
          </button>
          <Link
            href="/savings"
            className="flex items-center justify-center gap-2 rounded-full border border-white/[0.1] bg-[#1C202B] px-4 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#242938]"
          >
            <PiggyBank className="h-4 w-4" strokeWidth={2} />
            <span>Save</span>
          </Link>
        </div>
      </section>

      {/* Account Split + Daily Protection Summary */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.08] bg-[#14171F] p-4">
          <div className="flex items-center justify-between text-[12px] text-[#94A3B8]">
            <span>Available cash</span>
            <span>USD</span>
          </div>
          <div className="mt-1.5 tabular-nums text-[20px] font-semibold text-white">
            ${DESIGN_ACCOUNT.checkingUsd.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </div>
        </div>

        <Link
          href="/savings"
          className="rounded-2xl border border-white/[0.08] bg-[#14171F] p-4 transition-colors hover:border-white/[0.16]"
        >
          <div className="flex items-center justify-between text-[12px] text-[#94A3B8]">
            <span>Savings pockets</span>
            <span className="text-[#10B981]">{DESIGN_ACCOUNT.blendApyPercent}% APY</span>
          </div>
          <div className="mt-1.5 flex items-center justify-between">
            <span className="tabular-nums text-[20px] font-semibold text-white">
              ${DESIGN_ACCOUNT.savingsUsd.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </span>
            <ChevronRight className="h-4 w-4 text-[#64748B]" />
          </div>
        </Link>
      </section>

      {/* Pending Yield-While-Waiting Link Strip */}
      <section>
        <button
          type="button"
          onClick={() => setSelectedActivity(DESIGN_ACTIVITIES[0])}
          className="flex w-full items-center justify-between rounded-2xl border border-white/[0.08] bg-[#14171F] px-4 py-3.5 text-left transition-colors hover:border-white/[0.16]"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1C202B] text-[#10B981]">
              <Clock className="h-4 w-4" />
            </span>
            <div>
              <div className="text-[14px] font-medium text-white">
                $250.00 link waiting for Maya Lin
              </div>
              <div className="text-[12px] text-[#94A3B8]">
                Earning <span className="text-[#10B981]">4.82% APY</span> until opened · 41h left
              </div>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-[#64748B]" />
        </button>
      </section>

      {/* Activity Feed */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-white">Activity</h2>
          <span className="inline-flex items-center gap-1.5 text-[12px] text-[#94A3B8]">
            <Shield className="h-3.5 w-3.5" />
            ${DESIGN_ACCOUNT.dailyLimitUsd - DESIGN_ACCOUNT.spentTodayUsd} daily limit left
          </span>
        </div>

        <div className="divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#14171F]">
          {DESIGN_ACTIVITIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setShowTech(false);
                setSelectedActivity(item);
              }}
              className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-[#1C202B]/55"
            >
              <div className="min-w-0 pr-4">
                <div className="truncate text-[14px] font-medium text-white">
                  {item.title}
                </div>
                <div className="truncate text-[12px] text-[#94A3B8]">
                  {item.subtitle} · {item.timestamp}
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
                <div className="text-[11px] text-[#64748B]">{item.status}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Receive Modal */}
      {showReceive && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
          onClick={() => setShowReceive(false)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl border border-white/[0.1] bg-[#14171F] p-6 sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-semibold text-white">Receive</h3>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setShowReceive(false)}
                className="rounded-full p-1.5 text-[#94A3B8] hover:bg-[#1C202B] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0B0D11] p-4">
                <div className="text-[12px] text-[#94A3B8]">Your handle</div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-[18px] font-semibold text-white">
                    {DESIGN_ACCOUNT.handle}
                  </span>
                  <button
                    type="button"
                    onClick={copyHandle}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1C202B] px-3 py-1.5 text-[12px] font-medium text-white hover:bg-[#252A38]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#10B981]" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>
              <p className="text-[13px] text-[#94A3B8]">
                Anyone on Stellar can send USD or XLM to this handle in ~5 seconds with zero recipient fee.
              </p>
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
            className="w-full max-w-md rounded-t-3xl border border-white/[0.1] bg-[#14171F] p-6 sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-[#94A3B8]">Receipt</span>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setSelectedActivity(null)}
                className="rounded-full p-1.5 text-[#94A3B8] hover:bg-[#1C202B] hover:text-white"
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

            <div className="mt-5 space-y-3 border-t border-white/[0.08] pt-4 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Status</span>
                <span className="font-medium text-[#10B981]">{selectedActivity.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Time</span>
                <span className="text-white">{selectedActivity.timestamp}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Recipient / Source</span>
                <span className="text-white">{selectedActivity.counterparty}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Network fee</span>
                <span className="text-white">$0.00 (Sponsored)</span>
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
              <div className="mt-2 rounded-xl border border-white/[0.08] bg-[#0B0D11] p-3 font-mono text-[11px] text-[#94A3B8] break-all">
                TX: {selectedActivity.txHash}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
