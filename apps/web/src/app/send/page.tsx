"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Clock, Lock, RefreshCw } from "lucide-react";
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

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("mode") === "link") setMode("link");
    }
  }, []);

  const numericAmount = Number.parseFloat(amount) || 0;
  const xlmEquivalent = (numericAmount * 8.924).toFixed(2);
  const canSubmit =
    numericAmount > 0 && (mode === "link" || recipient.trim().length > 1);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[24px] font-semibold tracking-tight text-white">Send</h1>

        <div className="inline-flex shrink-0 rounded-full border border-white/[0.07] bg-[#181B22] p-1">
          <button
            type="button"
            onClick={() => {
              setMode("handle");
              setPreviewDone(false);
            }}
            className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
              mode === "handle" ? "bg-[#222631] text-white" : "text-[#94A3B8] hover:text-white"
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
              mode === "link" ? "bg-[#222631] text-white" : "text-[#94A3B8] hover:text-white"
            }`}
          >
            Claim link
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
        {/* Left: Amount & Recipient */}
        <div className="space-y-4">
          <section className="rounded-2xl border border-white/[0.07] bg-[#181B22] p-5">
            <div className="flex items-center justify-between text-[12px] text-[#94A3B8]">
              <span>Amount</span>
              <button
                type="button"
                onClick={() => {
                  setAmount("3370.02");
                  setPreviewDone(false);
                }}
                className="tabular-nums text-[#94A3B8] hover:text-white"
              >
                Max ${DESIGN_ACCOUNT.checkingUsd.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </button>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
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
                  className="w-full bg-transparent tabular-nums text-[38px] font-semibold tracking-tight text-white outline-none placeholder:text-[#475569]"
                  placeholder="0.00"
                />
              </div>

              <button
                type="button"
                onClick={() => setAsset((a) => (a === "USDC" ? "XLM" : "USDC"))}
                className="tactile-tile inline-flex shrink-0 items-center gap-2 rounded-full bg-[#222631] px-3.5 py-2 text-[13px] font-semibold text-white hover:bg-[#2B303E]"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB] text-[10px] font-bold">
                  {asset === "USDC" ? "$" : "X"}
                </span>
                <span>{asset}</span>
                <RefreshCw className="h-3 w-3 text-[#94A3B8]" />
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
                      ? "border-white/25 bg-[#222631] text-white"
                      : "border-white/[0.07] bg-[#0F1115] text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {asset === "USDC" ? `$${preset}` : `${preset} XLM`}
                </button>
              ))}
            </div>
          </section>

          {mode === "handle" ? (
            <section className="space-y-4 rounded-2xl border border-white/[0.07] bg-[#181B22] p-5">
              <div className="space-y-2">
                <label htmlFor="recipient-input" className="block text-[12px] font-medium text-[#94A3B8]">
                  To
                </label>
                <input
                  id="recipient-input"
                  type="text"
                  value={recipient}
                  onChange={(e) => {
                    setRecipient(e.target.value);
                    setPreviewDone(false);
                  }}
                  className="w-full rounded-xl border border-white/[0.07] bg-[#0F1115] px-4 py-3 text-[14px] text-white outline-none focus:border-white/25"
                  placeholder="@handle or Stellar address"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {["@maya", "@tomas", "@sofia"].map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setRecipient(h)}
                    className={`inline-flex items-center gap-1.5 rounded-full border py-1 pl-1.5 pr-3 text-[12px] font-medium ${
                      recipient === h
                        ? "border-white/25 bg-[#222631] text-white"
                        : "border-white/[0.07] bg-[#0F1115] text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#3B82F6]/25 text-[10px] text-[#60A5FA]">
                      {h.charAt(1).toUpperCase()}
                    </span>
                    <span>{h}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.07] pt-3.5">
                <div>
                  <div className="text-[13px] font-medium text-white">Convert to XLM</div>
                  <div className="tabular-nums text-[12px] text-[#94A3B8]">
                    {convertXlm ? `≈ ${xlmEquivalent} XLM` : "Direct asset transfer"}
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={convertXlm}
                  onClick={() => setConvertXlm((v) => !v)}
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    convertXlm ? "bg-[#10B981]" : "bg-[#222631]"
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
            <section className="space-y-4 rounded-2xl border border-white/[0.07] bg-[#181B22] p-5">
              <div className="space-y-2">
                <label htmlFor="note-input" className="block text-[12px] font-medium text-[#94A3B8]">
                  Recipient name (optional)
                </label>
                <input
                  id="note-input"
                  type="text"
                  defaultValue="Maya Lin"
                  className="w-full rounded-xl border border-white/[0.07] bg-[#0F1115] px-4 py-3 text-[14px] text-white outline-none focus:border-white/25"
                  placeholder="Maya"
                />
              </div>

              <div className="space-y-2">
                <span className="block text-[12px] font-medium text-[#94A3B8]">Expires in</span>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { hours: 24 as const, label: "24h" },
                    { hours: 48 as const, label: "48h" },
                    { hours: 168 as const, label: "7d" },
                  ]).map((opt) => (
                    <button
                      key={opt.hours}
                      type="button"
                      onClick={() => setExpiryHours(opt.hours)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-[13px] font-medium ${
                        expiryHours === opt.hours
                          ? "border-white/25 bg-[#222631] text-white"
                          : "border-white/[0.07] bg-[#0F1115] text-[#94A3B8] hover:text-white"
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" />
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.07] pt-3.5 text-[12px]">
                <span className="text-[#10B981]">Earns 4.82% while unclaimed</span>
                <span className="inline-flex items-center gap-1 text-[#94A3B8]">
                  <Lock className="h-3 w-3" />
                  Client key only
                </span>
              </div>
            </section>
          )}

          <button
            type="button"
            disabled={!canSubmit}
            onClick={() => setPreviewDone(true)}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-[15px] font-semibold text-[#0F1115] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>{mode === "link" ? "Create link" : "Continue"}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
          </button>

          {previewDone && (
            <div className="flex items-center gap-3 rounded-2xl border border-[#10B981]/30 bg-[#181B22] p-4 text-[13px]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
              <div className="text-white">
                {mode === "link"
                  ? `Ready: $${numericAmount.toFixed(2)} ${asset} link (${expiryHours}h)`
                  : `Ready: ${numericAmount.toFixed(2)} ${asset} to ${recipient}`}
              </div>
            </div>
          )}
        </div>

        {/* Right: Clean Summary Card (fills Desktop cleanly, concise below on Mobile) */}
        <aside className="rounded-2xl border border-white/[0.07] bg-[#181B22] p-5">
          <h2 className="text-[13px] font-medium text-[#94A3B8]">Summary</h2>
          <div className="mt-4 space-y-3 text-[13px]">
            <div className="flex justify-between">
              <span className="text-[#94A3B8]">Send</span>
              <span className="tabular-nums font-medium text-white">
                {numericAmount.toFixed(2)} {asset}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#94A3B8]">Recipient gets</span>
              <span className="tabular-nums font-medium text-white">
                {mode === "handle" && convertXlm
                  ? `~${xlmEquivalent} XLM`
                  : `${numericAmount.toFixed(2)} ${asset}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#94A3B8]">Network fee</span>
              <span className="font-medium text-[#10B981]">$0.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#94A3B8]">Settlement</span>
              <span className="text-white">~5 seconds</span>
            </div>
            <div className="flex justify-between border-t border-white/[0.07] pt-3">
              <span className="text-[#94A3B8]">Daily limit left</span>
              <span className="tabular-nums text-white">$750.00</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
