# Changelog

## [Unreleased]

## 0.1.9 - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## 0.1.8 - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## 0.1.7 - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## 0.1.6 - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## 0.1.5 — 2026-11-14

- Synced `31-DS-C` (C-11 reserved-ID table), `32-DS-R`, `33-DS-G`, and `35` to canonical dsh-standards 1.6.12.
- Reserved-ID semantics: C-11.1 accepts reserved IDs (no FAIL), C-11.5 records NA for them, C-11.2 unchanged (FAIL surface not widened).
- Publish workflow: added an idempotency guard for already-published versions and a `concurrency` group.

## 2026-11-14 — 0.1.4: sync to dsh-standards 1.6.11 / DSH 0.2.2-rc.3

- Synced the three-level clause texts (`31-DS-C` C-1–C-22, `32-DS-R`, `33-DS-G`, `35`) to the canonical dsh-standards 1.6.11 release.
- Baseline now records DSH 0.2.2-rc.3 / Cordis 4.1.0 / Node >=24.9.0; the alpha.3 notes remain as history.
- The canonical rule source is https://github.com/PerryLink/dsh-standards; this package ships the clause text snapshot.

## 2026-11-04 — 0.2.2-alpha.3 baseline in the three-level docs

- Mirror the standards update: `31`/`32`/`33` baseline notes and `35` §七 evidence gates.

## 2026-11-02 — P0–P2, Apache-2.0, and attestation migration

- Renamed certificate → attestation (`dsh-attestation/1`, `DSH-ATT-*`,
  `publish/attestations/`); historical docs carry a migration banner.
- Added the gap ledger (43), role governance (44), and three-purpose kits (45).
- Added `scheme/`, `spec/clauses.json`, `spec/reference-suite.json`,
  `spec/schemas/report.schema.json`, `evidence/` hash chain.
- Added G4 static check, clause-map, stale-check, surveillance, dashboard.
- Added developer/official/market kits and `publish/verify.mjs` / `verify.html`.
- CI: governance checks, 73 tests, attestation verify, shell syntax, cross-platform matrix.
- License: text CC BY 4.0 with a required Change Notice; code Apache-2.0 (D-013); marks separate.
- Cross-repo: portal `f882144`, guide `e75cd9f`, kit `9897213`, catalog `a272d06`, certification `2f27666`, cert-mcp `4f0cf72`.
