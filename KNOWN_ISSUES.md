# KNOWN_ISSUES.md — Transparent Limitations & Issues Log

- **Testnet APY Dynamics:** Blend v2 `TestnetV2` interest rates fluctuate independently of mainnet market rates depending on Testnet pool utilization; UI always reads raw on-chain values honestly.
- **Passkey `rpId` Scope:** Hardware WebAuthn credentials are scoped to their origin `rpId` (`localhost` in dev vs `.vercel.app` in staging/production); accounts created on `localhost` do not carry over to Vercel HTTPS.
- **Pending Vercel Setup:** Vercel CLI authentication will be completed cleanly at Staging (Phase 07) for live HTTPS deployment.
