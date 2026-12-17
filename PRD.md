# PRD.md — OrbitCash Product Requirements

## Scope & Target
- **Track:** Stellar Hacks: Full Orbit (Stellar Testnet Protocol 30)
- **Form Factor:** Mobile-First Web App + PWA deployed on Vercel HTTPS (`Revolut Dark` theme, English UI).
- **Non-Custodial Principle:** WebAuthn P-256 Passkey keys remain hardware-bound on user devices; Fee-Bump Relayer only sponsors gas for whitelisted OrbitCash contracts.

## Five Core User Flows
1. **Passkey Onboarding & Testnet Top-Up:** Create WebAuthn P-256 key -> sponsored `smart_account` deployment (0 XLM gas) -> `@handle` registration + real Friendbot XLM / Testnet USDC funding.
2. **Send (`@handle` / Address / Path Payment FX):** Preview Horizon SDEX `strictSend` / `strictReceive` quote, sign via Passkey, settle in ~5s.
3. **Yield-While-Pending Claim Links:** Sender locks USDC/XLM into Blend v2 `TestnetV2` with `sha256(secret)` and expiration; secret stays strictly in `#k=...` URL fragment; recipient claims principal + accrued yield via Passkey or sender reclaims after expiry.
4. **Savings Pockets (CAP-84 `W...` + Blend v2):** Multiple named savings pockets segregated via muxed `W...` accounting, earning real Blend v2 yield with instant deposit/withdraw and live on-chain APY.
5. **Account Protection & Guardian Recovery:** Enforce daily spend cap inside `smart_account::__check_auth`, require Guardian signature above threshold, and support primary Passkey rotation.
