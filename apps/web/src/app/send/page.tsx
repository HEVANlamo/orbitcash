"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Clock, Link2, Lock, RefreshCw } from "lucide-react";
import { DESIGN_ACCOUNT } from "@/lib/designData";

type SendMode = "handle" | "link";
type AssetCode = "USDC" | "XLM";

export default function SendPage() {
  const [mode, setMode] = useState<SendMode>("handle");
  const [asset, setAsset] = useState<AssetCode>("USDC");
  const [amount, setAmount] = useState("250.00");
  const [recipient, setRecipient] = useState("@tomas");
  const [expiryHours, setExpiryHours] = useState<24 | 48 | 168>(48);
  const [convertXlm, setConvertXlm] = useState(true);
  const [previewDone, setPreviewDone] = useState(false);

  const numericAmount = Number.parseFloat(amount) || 0;
  const xlmEquivalent = (numericAmount * 8.924).toFixed(2);
  const canSubmit =
    numericAmount > 0 && (mode === "link" || recipient.trim().length > 1);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-semibold tracking-tight text-white">Send</h1>
          <p className="mt-0.5 text-[13px] text-[#94A3B8]">
            Instant transfer or yield-earning claim link
          </p>
        </div>

        {/* Mode Segmented Control */}
        <div className="inline-flex shrink-0 rounded-full border border-white/[0.08] bg-[#14171F] p-1">
          <button
            type="button"
            onClick={() => {
              setMode("handle");
              setPreviewDone(false);
            }}
            className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
              mode === "handle" ? "bg-[#1C202B] text-white" : "text-[#94A3B8] hover:text-white"
            }`}
          >
            @handle
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("link");
              setPreviewDone(false);
            }}
            className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
              mode === "link" ? "bg-[#1C202B] text-white" : "text-[#94A3B8] hover:text-white"
            }`}
          >
            Claim link
          </button>
        </div>
      </header>

      {/* Main Amount Surface */}
      <section className="rounded-3xl border border-white/[0.08] bg-[#14171F] p-5 sm:p-6">
        <div className="flex items-center justify-between text-[12px] text-[#94A3B8]">
          <span>Amount</span>
          <span className="tabular-nums">
            Available ${DESIGN_ACCOUNT.checkingUsd.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex min-w-0 flex-1 items-baseline gap-1.5">
            {asset === "USDC" && (
              <span className="text-[28px] font-semibold text-[#64748B]">$</span>
            )}
            <input
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value.replace(/[^0-9.]/g, ""));
                setPreviewDone(false);
              }}
              aria-label="Send amount"
              className="w-full bg-transparent tabular-nums text-[38px] font-semibold tracking-tight text-white outline-none placeholder:text-[#475569] sm:text-[42px]"
              placeholder="0.00"
            />
          </div>

          <button
            type="button"
            onClick={() => setAsset((a) => (a === "USDC" ? "XLM" : "USDC"))}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.1] bg-[#1C202B] px-3.5 py-2 text-[13px] font-semibold text-white hover:bg-[#242938]"
          >
            <span>{asset}</span>
            <RefreshCw className="h-3.5 w-3.5 text-[#94A3B8]" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {["25.00", "100.00", "250.00", "500.00"].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setAmount(preset);
                setPreviewDone(false);
              }}
              className={`rounded-full border px-3 py-1 tabular-nums text-[12px] font-medium transition-colors ${
                amount === preset
                  ? "border-white/25 bg-[#1C202B] text-white"
                  : "border-white/[0.08] bg-[#0B0D11] text-[#94A3B8] hover:text-white"
              }`}
            >
              {asset === "USDC" ? `$${preset}` : `${preset} XLM`}
            </button>
          ))}
        </div>
      </section>

      {/* Recipient / Claim Link Parameters */}
      {mode === "handle" ? (
        <section className="space-y-4 rounded-3xl border border-white/[0.08] bg-[#14171F] p-5 sm:p-6">
          <div className="space-y-2">
            <label htmlFor="recipient-input" className="block text-[12px] font-medium text-[#94A3B8]">
              Recipient (@handle or Stellar address)
            </label>
            <input
              id="recipient-input"
              type="text"
              value={recipient}
              onChange={(e) => {
                setRecipient(e.target.value);
                setPreviewDone(false);
              }}
              className="w-full rounded-2xl border border-white/[0.08] bg-[#0B0D11] px-4 py-3 text-[14px] text-white outline-none focus:border-white/25"
              placeholder="@maya or G..."
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {["@maya", "@tomas", "@sofia"].map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setRecipient(h)}
                className={`rounded-full border px-3 py-1 text-[12px] font-medium ${
                  recipient === h
                    ? "border-white/25 bg-[#1C202B] text-white"
                    : "border-white/[0.08] bg-[#0B0D11] text-[#94A3B8] hover:text-white"
                }`}
              >
                {h}
              </button>
            ))}
          </div>

          {/* Path Payment Conversion Option */}
          <div className="flex items-center justify-between border-t border-white/[0.08] pt-4">
            <div>
              <div className="text-[13px] font-medium text-white">
                Recipient receives XLM via Path Payment
              </div>
              <div className="tabular-nums text-[12px] text-[#94A3B8]">
                {convertXlm
                  ? `${numericAmount.toFixed(2)} ${asset} → ~${xlmEquivalent} XLM · ~5s · $0 fee`
                  : `Send ${numericAmount.toFixed(2)} ${asset} directly`}
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={convertXlm}
              onClick={() => setConvertXlm((v) => !v)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                convertXlm ? "bg-[#10B981]" : "bg-[#1C202B]"
              }`}
            >
              <span
                className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                  convertXlm ? "translate-x-5.5" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>
        </section>
      ) : (
        <section className="space-y-4 rounded-3xl border border-white/[0.08] bg-[#14171F] p-5 sm:p-6">
          <div className="space-y-2">
            <label htmlFor="note-input" className="block text-[12px] font-medium text-[#94A3B8]">
              Recipient label (optional)
            </label>
            <input
              id="note-input"
              type="text"
              defaultValue="Maya Lin"
              className="w-full rounded-2xl border border-white/[0.08] bg-[#0B0D11] px-4 py-3 text-[14px] text-white outline-none focus:border-white/25"
              placeholder="e.g. Maya"
            />
          </div>

          <div className="space-y-2">
            <span className="block text-[12px] font-medium text-[#94A3B8]">Link expiry</span>
            <div className="grid grid-cols-3 gap-2">
              {([
                { hours: 24 as const, label: "24 hours" },
                { hours: 48 as const, label: "48 hours" },
                { hours: 168 as const, label: "7 days" },
              ]).map((opt) => (
                <button
                  key={opt.hours}
                  type="button"
                  onClick={() => setExpiryHours(opt.hours)}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-[13px] font-medium ${
                    expiryHours === opt.hours
                      ? "border-white/25 bg-[#1C202B] text-white"
                      : "border-white/[0.08] bg-[#0B0D11] text-[#94A3B8] hover:text-white"
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 border-t border-white/[0.08] pt-4 text-[12px] text-[#94A3B8]">
            <div className="flex items-center gap-2 text-[#10B981]">
              <Link2 className="h-3.5 w-3.5" />
              <span>Earns {DESIGN_ACCOUNT.blendApyPercent}% APY in Blend while unclaimed</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="h-3.5 w-3.5 text-[#94A3B8]" />
              <span>Claim key remains strictly inside the URL fragment (#k=...)</span>
            </div>
          </div>
        </section>
      )}

      {/* Primary Action */}
      <button
        type="button"
        disabled={!canSubmit}
        onClick={() => setPreviewDone(true)}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-[15px] font-semibold text-[#0B0D11] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span>{mode === "link" ? "Create claim link" : "Continue"}</span>
        <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
      </button>

      {previewDone && (
        <div className="flex items-start gap-3 rounded-2xl border border-[#10B981]/30 bg-[#14171F] p-4 text-[13px]">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
          <div className="space-y-1">
            <div className="font-medium text-white">
              {mode === "link"
                ? `Ready to lock $${numericAmount.toFixed(2)} ${asset} in Blend for ${expiryHours}h`
                : `Ready to send ${numericAmount.toFixed(2)} ${asset} to ${recipient}`}
            </div>
            <div className="text-[#94A3B8]">
              Passkey signature &amp; sponsored Testnet submission are wired in Phase 05.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
