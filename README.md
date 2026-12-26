# @humonics/api

The public-facing REST API gateway for the Humonics protocol. Wraps `@humonics/sdk` for consumers who prefer REST over the TypeScript SDK.

---

## Authentication

All endpoints except `/health` require a Bearer API key validated against SHA-256 hashed keys in Redis:

```
Authorization: Bearer <your_api_key>
```

| Tier | Rate limit |
|---|---|
| Free | 100 req / min |
| Paid | 1,000 req / min |

---

## Endpoints

### `GET /v1/verify/:contentHash`

Verify whether a 64-char SHA-256 hex `contentHash` has a valid certificate on-chain.

### `POST /v1/verify/c2pa`

Verify both an on-chain certificate and a C2PA provenance manifest binding.

```jsonc
// Request
{
  "contentHash": "<64-char sha256 hex>",
  "manifest": {
    "claimGenerator": "humonics-sdk/0.1.0",
    "contentHash": "<64-char sha256 hex>",
    "creatorDid": "did:stellar:G...",
    "createdAt": 1700000000,
    "assertions": [{ "label": "c2pa.actions", "data": {} }]
  }
}

// 200
{
  "certified": true,
  "certificate": { ... },
  "c2paValid": true
}
```

### `GET /v1/certificates/:certId`

Look up a certificate by its 64-char hex ID (`app.sdk.getCertificate(certId)`).

### `GET /health`

Health check (`{ "status": "ok", "network": "testnet" }`).

---

## Setup & Development

```bash
cp .env.example .env
# Testnet contract IDs are pre-populated in .env.example

npm install
npm run build
npm test
npm start
```

## License

MIT License — see [LICENSE](./LICENSE).
