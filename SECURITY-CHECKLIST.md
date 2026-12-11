# Security and launch checklist

- [ ] Replace all test configuration with verified official network/token data only after testnet validation.
- [ ] Independent audit of marketplace and token interactions.
- [ ] Test malicious/rebasing/fee-on-transfer token behavior; current contract assumes standard USDT semantics.
- [ ] Add pausing/emergency response and documented admin governance before mainnet.
- [ ] Add listing expiry, marketplace event reconciliation, and stale-listing handling.
- [ ] Add rate limits, request validation, authentication/signature verification, and admin RBAC.
- [ ] Validate file type/size and metadata JSON; scan uploads before IPFS pinning.
- [ ] Add monitoring, alerting, database backups, key management and incident response.
- [ ] Verify fee accounting and rounding with tests; fee is 500 bps.
- [ ] Add automated unit, integration, and end-to-end tests.
- [ ] Obtain legal review for marketplace terms, tax, sanctions, KYC/AML obligations where applicable.
- [ ] Never commit `.env`, private keys, seed phrases, or production credentials.
