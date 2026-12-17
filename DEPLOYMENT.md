# DEPLOYMENT.md — Build, Deploy & Recovery Guide

## Prerequisites (Verified on VPS)
- Rust `>= 1.91` with `wasm32v1-none` (`/opt/rust`, `/etc/profile.d/rust-stellar.sh`)
- Stellar CLI `v30.1.0` (`/usr/local/bin/stellar`)
- Node.js `22+` & npm workspaces

## Commands (Expanded during Phase 05–08)
- `cargo build --target wasm32v1-none --release`
- `cargo test`
- `node scripts/deploy-testnet.mjs`
- `npm run build`
