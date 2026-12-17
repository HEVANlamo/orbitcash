# ARCHITECTURE.md — OrbitCash System Architecture

## Verified Testnet Protocol 30 Addresses
- Soroban RPC: `https://soroban-testnet.stellar.org` (Protocol 30 verified)
- Horizon API: `https://horizon-testnet.stellar.org`
- Blend v2 Pool (`TestnetV2`): `CCEBVDYM32YNYCVNRXQKDFFPISJJCV557CDZEIRBEE4NCV4KHPQ44HGF`
- Blend Testnet USDC SAC: `CAQCFVLOBK5GIULPNZRGATJJMIZL5BSP7X5YJVMGCPTUEPFM4AVSRCJU`
- Native XLM SAC: `CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC`

## Contract Topology
1. `smart_account.wasm`: Implements `CustomAccountInterface::__check_auth` verifying WebAuthn `secp256r1` signatures (`rpIdHash`, `UV` bit, Soroban payload signature challenge), rolling/epoch daily spend cap, Guardian second-signer enforcement, and owner rotation.
2. `orbit_vault.wasm`: Manages `@handle -> Account`, CAP-84 `W...` muxed savings pocket balances, and Yield-While-Pending Claim Links keyed by `sha256(secret)`. Calls `blend_adapter` to put idle claimable/pocket funds to work in Blend v2.
3. `blend_adapter.wasm`: Wraps Blend v2 Pool `submit` / `get_reserve` / `get_positions` for supply, withdraw, and underlying balance calculation.
