# Generic tenant/event contracts — 0.1.0

Clean-room educational subset published independently of the private commercial
eluna-platform-kit. No billing rules, pricing, entitlements or private adapters
are included. Import `tenantKey` and `projectEvent` from `index.mjs` in this
checked-out repository; no npm registry release or dependency install is needed.

`tenantKey(platform,store)` distinguishes platform and stable store identity.
`projectEvent(event,trustedContext)` validates version/ID and refuses a tenant
mismatch. The trusted context must be derived from a server-verified session or
installation, never from request JSON. This library does not authenticate HTTP
requests, persist deduplication, establish event order, revoke tokens or grant
access. An idempotency key is not a transaction or delivery guarantee.

Examples and boundary tests: `../../tests/demos.test.mjs`. Run from the repo root:
`node --test tests/*.test.mjs`. MIT covers this new example implementation;
commercial implementation remains private. `private:true` only prevents an
accidental npm publish; the source itself is public on GitHub.
