# v0.18 Research Integration: first bounded adapter

> **Proposed private safeguard hardening (19 December 2026; not merged or published).** The historical pilot notes below describe its earlier local-preview behavior. The proposed hardened implementation refuses every self-declared `HUMAN_REVIEWED` state, keeps real input strictly non-publishing, disables the direct real `--contract` route, and allows only the two frozen synthetic projections or exact HOLD to leave the CLI. This is a reduced-authority pilot, not an authenticated reviewer system. See the latest addendum.

22 October 2026. **DRAFT / REVIEW_REQUIRED. Real BQ001 pilot: HOLD.**
Tracks #411; does not close it. No release, tag, merge, live Site update or source publication.

## What works

`research_integration_v018.py` imports the existing `akashicprism.framework-input.v1`
file export without network access or changing PRISM. It verifies the exact packet
SHA-256, revision, all table hashes/counts, primary keys, compound foreign keys,
assessment chains and current-assessment view. It checks the selected community
ID using the existing `tools/search_reddit.py` archive loader, preserving that
tool's metadata-only boundary. No new crawler or live Reddit connector is added.

The versioned closed source/review contract and separate public-export schema
use `0.18.0-pilot.1`, **an interface version, not a released software version**.
Native `source_url`, `record_id` and `assessment_id` remain unchanged. URLs are
locators; matching URLs never merge records, establish work families or count
independent studies. Duplicate primary IDs are errors. Work-family identity stays
unknown, and source relationships support only unadjudicated candidates.

The adapter preserves original URLs, observation dates, provenance, input
hashes, native assessment IDs, superseding history, reading depth, access scope,
evidence status, rationale, uncertainty, integration status, context visibility
and each assessment's five restriction categories. Integration status means
storage/workflow status, never evidence acceptance. Missing retrieval dates
remain null; observation dates are not relabelled retrieval dates. A primary
metadata row has `metadata_only` import depth, with its prior partial-read scope
retained separately; this import claims no additional reading.

OMNI output is a **pending manual-review worksheet**, with twelve perspective
dispositions, separate direct-evidence / interpretation / synthesis / hypothesis
sections, counter-evidence, missing information and uncertainty. It does not
implement the full OMNI method or assert human review occurred. Record substantive
appraisal only after reading the sources; keep outcomes unresolved where warranted.

## Reused work and exact pins

Base: `e342c8fea7ef6da7ffe2a5efa8fca17de72df6a4`. `input-lock.json` records the
Git blob and SHA-256 of source-status v0.16, OMNI public status, v0.17 gate document,
archive loader/dependency and both archive CSVs. The adapter refuses changed
foundation bytes; intentional upgrades require a reviewed new lock.

Inherited published v0.17.0 target: `677abddc472322621adf54697ac31c383be3b3c3`.
The v0.17 release remains a published prerelease, distinct from this planned work.
All exact-commit CI, independent review, human acceptance, seal and separate release
approval gates in #281/#411 and `docs/v017-combined-validation.md` remain required.
No sealed reference is retargeted.

Real packet: r190, SHA-256
`cbce536a124f0170b6d93ed8974cbe2c0110dc5409b986ddfb594cce91a7e71a`.
Its 14 table contracts are pinned; private packet/database bytes and selected
assessment text are **not committed**. The database hash is reported provenance,
not a claim to have rehashed the database. Obtain the authorized existing
`PRISM-Framework-Input-r190.json` from the curation bundle to replay the real run.

Earlier preparation reused: `AkashicNET-v018-Offline-Review-2026-10-22.zip`, version 2.
Its eight synthetic tests and unsigned candidate worksheet were preparation, not
real import or human acceptance. This adapter adds actual r190 import and native
integrity validation. Its OMNI retrieved-text checksum is retained in the lock as
representation-specific provenance. The follow-up [method provenance inventory](omni-method-provenance-v018.md)
pins the original HTTP manual, starter downloads and selected source blobs. The
registered Reddit originals/addenda remain unpinned; full component provenance
is still incomplete. The main-branch public-status document is a reference, not the
complete current manual. PR #367 remains separate, open, unreleased work.

The ambiguous collection-release label is explicitly **deprecated as an integration
release signal**. Dataset revision is used for replay. Neither conflicting historical
label is rewritten or treated as a software/evidence release.

## Retained bounded selection

- Primary: Stevenson, Pasricha and Samararatne's *Deception and Self-Deception in
  Cases of the Reincarnation Type: Seven Illustrative Cases in Asia* (1988), native
  ID equal to its original UVA `STE23.pdf` URL in the lock.
- Community citation: `PRISM-REDDIT-1tlcanb`, prior assessment 43, an N2N lecture
  synthesis. This is a contextual community citation; **no claim that it cites
  this particular primary paper** or concerns the same cases is made.

The earlier pair deliberately contrasts negative-case methodology with community
interpretation relevant to BQ001. It is a bounded engineering case, not a sample
representative of the literature. Exclude source bodies, participant files,
posting-account identities, comments, media and uninspected lectures. No same-case,
cohort-independence, cultural-authority or canonical identity conclusion follows.

The 22 October baseline records partial primary reading and a prior AI-assisted
visible-post read, not fresh full-source appraisal. Primary URL retrieval that day
again failed with 404; the prior bundle also records a direct 403. These responses
do not prove deletion. The community locator was found in the pinned archive;
current availability was not tested, respecting the live Reddit HOLD. Links are
not labelled currently verified. At that baseline, full primary text, rights/cultural
review, complete original component pins and a genuine human assessment were outstanding.

**30 October source-access reconciliation:** PR #416 at
`7625004ccbf4efc4e0b7ef0f457b5007fb3ac8a8` records recovery on 28 October of a
31-page archived representation of this same selected UVA publication, with a
byte checksum, full AI OCR reading and a bounded methodological draft. See the
[BQ001 human-review handoff](../references/integration/v018/bq001-source-recovery-2026-10-30.md)
for the exact representation, existing-contract field instructions and page-specific
review prompts. The earlier route failures and r190 metadata-only import remain
historical records. This resolves documented published-scan access, not reuse
permission, authenticated human appraisal, independent review or original-case
verification. The contextual community ID and history remain separate; no direct
citation or shared cases are established. No later real input is admitted, and the
adapter, input lock, source restrictions, public HOLD and 13 remaining historical
OMNI dependencies are unchanged.

## Public projection and corrections

The checked-in real-run result is `references/integration/v018/real-public-status.json`.
It is a status artifact, not a substantive research result: **HOLD, no source rows,
no review content**. The real sources are candidates for link-metadata review;
they are not cleared public records. The adapter does not infer disclosure permission
from public visibility, a URL, an existing reading record or user selection.

Projection requires an actual `HUMAN_REVIEWED` record with reviewer identity,
exact source/history bindings and latest-observation disclosures, explicit `LINK_METADATA_ONLY` decisions for
both sources, public visibility and all five inherited restrictions cleared for
scope. A sidecar decision cannot override unknown/held upstream restrictions.
Independent decisions must first be recorded upstream with their evidence. A
fixture uses `SIMULATED_REVIEW` and always exports `SYNTHETIC_NOT_FOR_PUBLICATION`.
This tool trusts authored review/disclosure records; it does **not** authenticate
reviewer identities or independently verify permissions. Deployment would need
an authenticated, governed review service and its own approval.

The export is an allowlist: source IDs, original/current locators, source role,
recorded reading/evidence status (this pilot accepts unassessed only), hashes, dated observation-chain identifiers,
review ID/hash/date and explicit limits. It excludes all private narrative,
reviewer identity, claim text, restriction explanations and raw records. A blocked
pair emits no IDs, input fingerprint, review, or private failure details. Missing
sources fail validation. Failed CLI validation removes the previous output, so
stale cleared projections cannot survive that run. Runtime outputs must be outside
the repository; private output uses mode 0600. Caller-controlled output directories
must themselves be trusted; this is a local tool, not a hardened multi-user service.

Synthetic `before.json` -> `after-awaiting-review.json` -> `after.json` demonstrates
an appended, dated locator correction with the original stable source ID retained.
The old approval becomes stale and yields HOLD. Only a new simulated review bound
to the new observation restores the synthetic projection. The original observation
and prior review remain in the file; evidence status and BQ001 do not change.
Native assessment chains are also validated. The follow-up below adds bounded
reconciliation between two complete, trusted pinned input snapshots.

## Reproduce offline

Install `pytest==8.3.5` and `jsonschema==4.23.0` once. Execution makes no network calls.
The dependency versions are fixed; a transitive dependency hash lock is not included.
From the repository root, use an output directory outside the repository:

```bash
python -m pytest -q tests/test_research_integration_v018.py tests/test_search_reddit_archive.py tests/test_bq001_public_status_boundary.py
python scripts/research_integration_v018.py --contract tests/fixtures/research_integration_v018/before.json --public-out /tmp/v018-before.json
python scripts/research_integration_v018.py --contract tests/fixtures/research_integration_v018/after.json --public-out /tmp/v018-after.json
cmp /tmp/v018-before.json tests/fixtures/research_integration_v018/before-public.json
cmp /tmp/v018-after.json tests/fixtures/research_integration_v018/after-public.json
# Private authorized input, absolute path supplied by its holder:
python scripts/research_integration_v018.py --packet /path/to/PRISM-Framework-Input-r190.json --private-out /tmp/v018-private.json --public-out /tmp/v018-real-status.json
```

Local validation: **59 passed** (43 pilot cases and 16 inherited cases); real-packet
import and byte-for-byte correction replay also passed. See `validation-receipt.json`.

Tests cover deterministic replay, missing sources, duplicate identity versus shared
URL, all restriction categories, context visibility, source/review correction chains,
stale approval, PK/FK failures, native history cycles, current-view inconsistency,
private-text sentinels, credential/query locators, output path aliasing, foundation
pins and unchanged inherited archive/BQ001 boundaries. CI records and checks out the
exact PR head, then compares the synthetic exports byte-for-byte. Public fixtures
are invented `example.invalid` records, not sanitized real PRISM rows.

Rollback: remove this additive pilot or discard generated previews; retain pinned
inputs and earlier observations. No database, accepted graph edge, source evidence
label, live Site, release tag or sealed checkpoint is changed. Offline green tests
prove bounded mechanical behavior, not scientific validity or release readiness.

## Follow-up: append-only input revision history

The optional `--previous-contract`, `--previous-sha256` and `--recorded-on` arguments
continue from an exact prior private contract. All three are required together.
The checksum pins exact prior bytes; it does not authenticate their author. The
new snapshot must advance the dataset revision and input digest and retain the same
source identities, contract version, source kinds and relationship decisions. A new
URL-based primary key or work-family decision requires separate adjudication; the
importer never silently matches, merges or remaps it. Production packet import still
requires the committed r190 lock. No later real packet has been admitted; adopting
a later revision requires a reviewed lock update and rerun.

Reconciliation preserves every old observation and review byte-for-byte as JSON
values. Unchanged sources do not acquire duplicate observations just because the
packet revision changed. Changed primary metadata appends an observation. Community
assessment IDs must extend the previous ordered chain, preserving all mapped old
assessment values and observation fingerprints; removal, reorder or rewrite fails.
Restrictions remain attached to the actual observation. Visibility is taken from
the incoming context, so a newly restricted source stays blocked.

Each revision creates a deterministic, dated **PENDING_HUMAN_REVIEW** record, bound
to the complete reconciled histories, with no reviewer identity, permissions or
scientific findings copied from a prior review. The earlier review
record is retained as history; the tool does not imply its acceptance of the new
input. Current imports with pre-existing approval or drafted scientific findings
are rejected by reconciliation; this entry point accepts a fresh adapter worksheet.

The checked-in `revision-*` examples are **invented synthetic revisions 1 and 2**,
not an r191 export or any new scientific result. Their checksum manifest pins the
prior/current/merged fixture bytes. The example appends a primary metadata scope
correction and native community assessment 2, keeps assessment 1 and the previous
simulated review, then returns HOLD pending a new review. CI reproduces both the
private merged contract and public status byte-for-byte.

```bash
python scripts/research_integration_v018.py --contract tests/fixtures/research_integration_v018/revision-current.json --previous-contract tests/fixtures/research_integration_v018/revision-previous.json --previous-sha256 a145a99ee2538448ac1da6b2478456ad36bad60c133c9d2e74056249c265f2e2 --recorded-on 2026-10-22 --private-out /tmp/v018-revision-private.json --public-out /tmp/v018-revision-public.json
```

This is a consistency checker over trusted local contracts, not authenticated
review, full-corpus historical reconciliation or a permissive merge engine. Primary
metadata reverting to an older identical observation ID is held for manual review
rather than assigned a new identity automatically. Historical URL rewrites across
existing assessments are also rejected. Original source observation dates remain
unchanged; the new review records the reconciliation date. No claim, rights or
canonical relationship is promoted, and no release requirement changes.

Follow-up validation: **74 local tests passed**, including 15 new revision-history
cases. The synthetic merged private contract and public HOLD status replay
byte-for-byte. CI evidence for the updated commit is tracked in draft PR #413.

## Follow-up: verified manual provenance, incomplete component bundles

The [method provenance review](omni-method-provenance-v018.md) compares the current
public manual with this exact pilot baseline. Its checksum-bound inventory includes
11 independently retrieved first-party HTTP bodies and 15 independently rehashed
Sites source blobs. Four HTTP bodies (manual and starter files) are bundled for
offline replay. The original HTML pin is complete for this dated representation;
`components_individually_pinned` and the complete method-pin gate remain **false**.

The new offline verifier checks the manifest binding, captured bytes, original
component/version/URL register and the twelve perspective identities. Fourteen new
adversarial cases cover drift, missing bytes, false gate completion, incorrect
component versions, path escape and immutable Git commit selection. The existing
74 tests and correction/revision fixtures remain the engineering baseline. New
exact-head CI is required for this change; earlier green checks do not transfer.

This adds provenance validation without changing the adapter, trusted review model,
real input packet, foundation bytes, historical text hash or real public HOLD output.
The old GitHub ACTC role description differs from the current manual and remains
a dated reference; it is not silently substituted for the current specification.
No full OMNI execution, genuine human appraisal or independent validation follows.


## Proposed safeguard hardening — 19 December 2026 (private development only)

The bounded pilot has no trusted review-attestation issuer, reviewer credential store, or external disclosure authority. A caller-supplied `HUMAN_REVIEWED` state and nonempty reviewer string do not authenticate anyone. The private schema retains the historical representation, but the executable validator rejects that review state anywhere in a contract history. A real, validated pending contract always projects the exact historical empty-source HOLD. The CLI accepts real data only through the exact current locked `--packet` route; direct real `--contract` and real revision reconciliation are disabled until a separately governed route exists. Private review work remains pending, not completed by software.

`project()` is an in-memory synthetic testing interface, not an external publication API. `validate_export_projection()` / `export_projection()` are the stricter CLI output boundary and accept only canonical HOLD or the exact SHA-256-pinned contents of the two historical invented fixture projections. Arbitrary caller-labelled synthetic previews may be tested in memory but are rejected for CLI export. The public projection schema no longer admits human-cleared status or human review state. Strict CLI contract JSON parsing rejects duplicate object members and non-JSON numeric constants. Existing input/output inode aliases are rejected; output files are atomically replaced from fresh mode-0600 temporary files rather than truncating linked inodes. The CLI removes a stale public output only after confirming it is not an alias of a protected input/private path. Both the resolved output target and the actual parent-resolved entry must be outside the repository; the atomic write helper checks this again. All existing frozen fixture and real HOLD bytes are preserved. No production attestation, key material, authenticated reviewer, rights clearance, revised corpus, release or change to the original input lock is implied. The local program still assumes its code, lock, runtime, filesystem and output destination are trusted; it is not a security sandbox against arbitrary code execution or filesystem tampering. The future disclosure design requires independent authorisation with exact candidate/input/history/permissions binding and explicit revocation.
