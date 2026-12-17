"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Plus, X } from "lucide-react";
import {
  DESIGN_ACCOUNT,
  INITIAL_POCKETS,
  splitUsdParts,
  type PocketItem,
} from "@/lib/designData";

export default function SavingsPage() {
  const [pockets, setPockets] = useState<PocketItem[]>(INITIAL_POCKETS);
  const [modal, setModal] = useState<{
    kind: "deposit" | "withdraw" | "create";
    pocket?: PocketItem;
  } | null>(null);
  const [amountInput, setAmountInput] = useState("250");
  const [newName, setNewName] = useState("");
  const [newGoal, setNewGoal] = useState("2000");

  const totalSaved = pockets.reduce((acc, p) => acc + p.balanceUsd, 0);
  const totalYield = pockets.reduce((acc, p) => acc + p.yieldEarnedUsd, 0);
  const heroParts = splitUsdParts(totalSaved);

  const handleConfirm = () => {
    const val = Number.parseFloat(amountInput) || 0;
    if (!modal) return;
    if (modal.kind === "create") {
      if (!newName.trim()) return;
      const goalVal = Math.max(100, Number.parseFloat(newGoal) || 1000);
      setPockets((prev) => [
        ...prev,
        {
          id: `pkt-${Date.now()}`,
          name: newName.trim(),
          balanceUsd: 0,
          goalUsd: goalVal,
          yieldEarnedUsd: 0,
          apyPercent: DESIGN_ACCOUNT.blendApyPercent,
          tag: "Custom goal",
        },
      ]);
      setNewName("");
      setModal(null);
      return;
    }

    if (val <= 0 || !modal.pocket) return;
    setPockets((prev) =>
      prev.map((p) => {
        if (p.id !== modal.pocket?.id) return p;
        const nextBal =
          modal.kind === "deposit"
            ? p.balanceUsd + val
            : Math.max(0, p.balanceUsd - val);
        return { ...p, balanceUsd: Number(nextBal.toFixed(2)) };
      }),
    );
    setModal(null);
  };

  return (
    <div className="space-y-7">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-semibold tracking-tight text-white">Savings</h1>
          <p className="mt-0.5 text-[13px] text-[#94A3B8]">
            Segregated goal pockets earning live yield on Blend
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModal({ kind: "create" })}
          className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#0B0D11] transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" strokeWidth={2.2} />
          <span>New pocket</span>
        </button>
      </header>

      {/* Hero Savings Balance */}
      <section className="space-y-1.5">
        <p className="text-[13px] font-medium text-[#94A3B8]">Total saved</p>
        <div className="tabular-nums text-[40px] font-semibold leading-none tracking-[-0.03em] text-white md:text-[46px]">
          {heroParts.whole}
          <span className="text-[#64748B]">{heroParts.cents}</span>
        </div>
        <p className="tabular-nums text-[13px] font-medium text-[#10B981]">
          {DESIGN_ACCOUNT.blendApyPercent}% APY · +${totalYield.toFixed(2)} earned across {pockets.length} pockets
        </p>
      </section>

      {/* Pockets List */}
      <section className="space-y-3">
        {pockets.map((pocket) => {
          const pct = Math.min(100, Math.round((pocket.balanceUsd / pocket.goalUsd) * 100));
          return (
            <div
              key={pocket.id}
              className="rounded-3xl border border-white/[0.08] bg-[#14171F] p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-[16px] font-semibold text-white">{pocket.name}</h2>
                  <p className="text-[12px] text-[#94A3B8]">
                    {pocket.tag} · {pocket.apyPercent}% APY
                  </p>
                </div>
                <div className="text-right">
                  <div className="tabular-nums text-[20px] font-semibold text-white">
                    ${pocket.balanceUsd.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </div>
                  <div className="tabular-nums text-[12px] font-medium text-[#10B981]">
                    +${pocket.yieldEarnedUsd.toFixed(2)} yield
                  </div>
                </div>
              </div>

              {/* Clean Progress Track */}
              <div className="mt-4 space-y-1.5">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1C202B]">
                  <div
                    className="h-full rounded-full bg-white transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex justify-between tabular-nums text-[11px] text-[#64748B]">
                  <span>{pct}% of ${pocket.goalUsd.toLocaleString("en-US")} goal</span>
                  <span>Instant withdraw</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setAmountInput("250");
                    setModal({ kind: "deposit", pocket });
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-full bg-[#1C202B] py-2.5 text-[13px] font-medium text-white hover:bg-[#242938]"
                >
                  <ArrowDownLeft className="h-3.5 w-3.5" />
                  <span>Add funds</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAmountInput("250");
                    setModal({ kind: "withdraw", pocket });
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0B0D11] py-2.5 text-[13px] font-medium text-[#94A3B8] hover:text-white"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  <span>Withdraw</span>
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Pocket Action Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
          onClick={() => setModal(null)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl border border-white/[0.1] bg-[#14171F] p-6 sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-semibold text-white">
                {modal.kind === "create"
                  ? "New savings pocket"
                  : modal.kind === "deposit"
                  ? `Add to ${modal.pocket?.name}`
                  : `Withdraw from ${modal.pocket?.name}`}
              </h3>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setModal(null)}
                className="rounded-full p-1.5 text-[#94A3B8] hover:bg-[#1C202B] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {modal.kind === "create" ? (
              <div className="mt-5 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[12px] text-[#94A3B8]">Pocket name</label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Home Deposit"
                    className="w-full rounded-2xl border border-white/[0.08] bg-[#0B0D11] px-4 py-3 text-[14px] text-white outline-none focus:border-white/25"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[12px] text-[#94A3B8]">Goal target (USD)</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={newGoal}
                    onChange={(e) => setNewGoal(e.target.value.replace(/[^0-9.]/g, ""))}
                    className="w-full rounded-2xl border border-white/[0.08] bg-[#0B0D11] px-4 py-3 tabular-nums text-[14px] text-white outline-none focus:border-white/25"
                  />
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div className="rounded-2xl border border-white/[0.08] bg-[#0B0D11] p-4">
                  <label className="text-[12px] text-[#94A3B8]">Amount (USDC)</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value.replace(/[^0-9.]/g, ""))}
                    className="mt-1 w-full bg-transparent tabular-nums text-[30px] font-semibold text-white outline-none"
                  />
                </div>
                <div className="flex gap-2">
                  {["100", "250", "500"].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setAmountInput(p)}
                      className="rounded-full border border-white/[0.08] bg-[#0B0D11] px-3 py-1 tabular-nums text-[12px] text-[#94A3B8] hover:text-white"
                    >
                      ${p}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleConfirm}
              className="mt-6 w-full rounded-full bg-white py-3 text-[14px] font-semibold text-[#0B0D11] hover:opacity-90"
            >
              {modal.kind === "create"
                ? "Create pocket"
                : modal.kind === "deposit"
                ? "Confirm deposit"
                : "Confirm withdrawal"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
