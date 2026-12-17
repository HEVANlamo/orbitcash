# DESIGN_SYSTEM.md — Graphite Dark (Phantom-Inspired Tactile Rhythm)

## Visual Tokens
- App Canvas: `#0F1115` (rich graphite dark)
- Elevated Surface: `#181B22`
- Interactive Tile / Control Surface: `#222631` with subtle top sheen (`inset 0 1px 0 rgba(255,255,255,0.06)`)
- Hairline Borders: `rgba(255, 255, 255, 0.07)`
- Text Primary: `#F8FAFC`
- Text Secondary: `#94A3B8`
- Text Muted: `#64748B`
- Primary CTA: `#FFFFFF` background with `#0F1115` text
- Brand Accent: `#3B82F6` (blue asset/active accents — zero Phantom purple, zero neon glows)
- Positive Yield / Status: `#10B981`

## Typography, Balance & Copy Rules
- Numeric Amounts: Always `tabular-nums`, fractional cents subtly muted (`#64748B`).
- Desktop (`1440x900`): `220px` sidebar rail + `max-w-[1040px]` centered 2-column grid (`1.15fr / 0.85fr`) so screens feel full, structured, and balanced.
- Mobile (`390x844`): Tactile squircle quick actions (`Receive`, `Send`, `Link`, `Save`), concise 1–3 word subtitles with **zero** ellipsis (`...`) truncation.
- Zero protocol jargon (`Blend Yield`, `Path Payment`, `CAP-84`, raw XDR) on primary screens; technical transaction hashes live inside the expandable Receipt modal only.
