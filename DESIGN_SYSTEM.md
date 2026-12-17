# DESIGN_SYSTEM.md — Revolut Dark Specification

## Visual Tokens
- App Canvas: `#0B0D11` (obsidian dark)
- Elevated Card Surface: `#14171F`
- Secondary / Interactive Control Surface: `#1C202B`
- Hairline Borders: `rgba(255, 255, 255, 0.08)` (1px, never thick boxes)
- Text Primary: `#F8FAFC`
- Text Secondary: `#94A3B8`
- Text Muted: `#64748B`
- Primary CTA: `#FFFFFF` background with `#0B0D11` text (crisp, zero neon glow)
- Accent Yield / Positive: `#10B981` (used strictly for earned yield & live status, zero decorative gradients)
- Danger / Limit Alert: `#EF4444`

## Typography & Layout Rules
- Font: Inter (`--font-sans`), JetBrains Mono (`--font-mono`) reserved strictly for optional technical receipt details.
- Numeric Amounts: Always `tabular-nums`, fractional cents subtly muted, never cramped.
- Navigation: `228px` sidebar rail on Desktop (`1440x900`); fixed bottom nav (`Home`, `Send`, `Savings`) on Mobile (`390x844`). Focused banking column (`max-w-[760px]`) on Desktop — never cluttered grids or landing-page marketing blocks.
- Microcopy: Action-only labels (`Send`, `Receive`, `Save`, `Create pocket`, `Continue`). Banned: "1 Tap", "journey", "seamless", "smart", "powerful", emojis, decorative gradients, or card-in-card nesting.
