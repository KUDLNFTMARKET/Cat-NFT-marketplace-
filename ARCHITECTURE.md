# Architecture

```text
Browser / Wallet
      |
Next.js UI ---- wallet adapters (EVM / TRON)
      |
Express REST API
      |------ PostgreSQL (users, NFTs, listings, transactions)
      |------ IPFS pinning provider (media + metadata)
      |------ Indexers (BNB logs / TRON events)
      |
BNB marketplace contract (BEP-20 USDT + ERC-721)
TRON marketplace contract (TRC-20 USDT + TRC-721; separate build)
```

## Trust boundaries
- Wallet signs all user transactions. The server must never request or store seed phrases/private keys.
- The chain is authoritative for ownership, listing state, payment and fees.
- PostgreSQL is an indexed read model, not the source of truth.
- API draft creation does not mint an NFT; wallet transaction + confirmed chain event is required.
- IPFS URIs should be pinned and content validated. Never trust arbitrary uploaded metadata.
