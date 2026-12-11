# TRON integration boundary

TRON is a separate deployment/integration target; do not reuse BNB addresses or assume EVM chain IDs apply.

1. Develop a TRC-721 + TRC-20 USDT marketplace build using the TRON-compatible Solidity compiler and TronBox/TronWeb toolchain.
2. Configure Nile testnet USDT contract address from official TRON testnet resources; never guess or hard-code an address.
3. Preserve the same business rules: USDT-only settlement and 500 basis points (5%) fee.
4. Test approval, transferFrom, fee routing, listing cancellation, ownership changes, and event indexing on Nile.
5. Store TRON transaction hashes and addresses separately from EVM values in the API.
6. Add a chain adapter using TronWeb; do not send TRON transactions through viem/MetaMask EVM code.

This repository intentionally leaves TRON deployment artifacts unimplemented rather than shipping an unverified contract/address as if it were production-ready.
