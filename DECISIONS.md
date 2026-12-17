# DECISIONS.md — Architectural & Product Decisions

1. **2026-12-17 — Execution Environment:** Build on Linux VPS `/srv/workspace/orbitcash` with `agypool` multi-agent workers and publish to `HEVANlamo/orbitcash` (public).
2. **2026-12-17 — UI Language:** English default UI targeting Stellar international judges; Vietnamese used for internal coordination and reporting.
3. **2026-12-17 — Visual Theme:** **Revolut Dark** (`#0B0D11` canvas, `#14171F` surfaces, crisp white primary CTAs, `#10B981` reserved strictly for yield/status).
4. **2026-12-17 — Scope Boundary:** **100% Web / PWA on Vercel HTTPS**; Android APK / TWA explicitly excluded to focus all quality on Passkey WebAuthn and Testnet completeness.
5. **2026-12-17 — Blend Testnet Asset:** Standardize on `CAQCFVLOBK5GIULPNZRGATJJMIZL5BSP7X5YJVMGCPTUEPFM4AVSRCJU` (Blend Testnet USDC) and `CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC` (Native XLM SAC) matching Blend `TestnetV2`.
