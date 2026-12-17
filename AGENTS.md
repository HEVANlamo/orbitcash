# AGENTS.md — OrbitCash Multi-Agent Rules

## Workspace & Environment
- Root: `/srv/workspace/orbitcash` on Ubuntu VPS (`HEVANlamo/orbitcash`).
- Toolchain: Rust + `wasm32v1-none` (`/opt/rust`), Stellar CLI `v30.1.0` (`soroban-sdk = "=30.0.0"`), Node 22 + `@stellar/stellar-sdk@17.5.0`.
- Target platform: **100% Web / PWA on Vercel HTTPS** (no Android `.apk` / TWA).
- UI language: **English default**. Internal planning/reporting: Vietnamese.

## Directory Ownership (7 Parallel Agents)
1. Agent 1: `contracts/smart_account/` (`secp256r1` Passkey `__check_auth`, daily limit, Guardian co-sign & recovery)
2. Agent 2: `contracts/orbit_vault/` (CAP-84 `W...` pockets, Yield-While-Pending Claim Links, `@handle` registry)
3. Agent 3: `contracts/blend_adapter/` (Blend v2 `TestnetV2` integration, `supply`/`withdraw`/live APY, `extend_ttl`)
4. Agent 4: `packages/sdk/` & `apps/web/src/app/api/` (Stellar/WebAuthn SDK, Fee-Bump Relayer, Horizon quote proxy)
5. Agent 5: `apps/web/` UI & PWA (`Revolut Dark` Design System, strictly locked after Gate 3 approval)
6. Agent 6: `scripts/` & `docs/EVIDENCE.md` (build, deploy Testnet, `demo.mjs` E2E verification, `deployments.testnet.json`)
7. Agent 7: `tests/e2e/`, `docs/SECURITY.md`, `README.md` (adversarial security & Playwright E2E)

## Non-Negotiable Rules
- Zero fake buttons, zero mock APY/balances in Staging/Production, zero swallowed RPC errors.
- Always call `extend_ttl` on Soroban persistent/instance entries.
- Never leak Claim Link `#k=...` preimages to API routes, server logs, or Soroban transactions.
- Never expose `RELAYER_SECRET_KEY` to client bundles or commit secrets.
