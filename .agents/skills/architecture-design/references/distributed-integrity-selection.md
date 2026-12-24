# Distributed Storage, Sync and Integrity Selection

Source-backed provisional selection brief — not a deployment recipe, security certification, or publication approval.

## 1. Define the guarantee first

Clarify: what must remain true, who can write/lie, what can fail, offline edit needs, partition visibility, replica trust/operators, data sensitivity, retention/deletion, scale, latency, failure domains, RPO, and RTO. Unknown trust/privacy boundaries block concrete deployment recommendations.

Do not collapse: **Integrity** (detect tampering vs trusted ref ≠ original truth) · **Availability/durability** (replication ≠ backup; distinct deletion/corruption/restore policies) · **Convergence** (eventual compatibility ≠ global order) · **Consensus** (agreed under stated failure/trust model) · **Provenance** (links artifact to key/process ≠ uncompromised execution or scientific truth).

## 2. Select by requirement

| Requirement | Candidate | Does NOT supply automatically |
|---|---|---|
| Atomic update of two authoritative records | Single transactional DB local transaction [S6] | Cross-shard or external payment atomicity |
| Copy files/objects across controlled sites | Storage replication/sync + snapshots/backups | Concurrent-edit semantics, deletion protection, tested restore |
| Detect tampering / reproduce runs | Cryptographic digests in manifests (+ signatures for origin) | Mutable hash beside file can be swapped; trust manifest via authenticated channel |
| Content-addressed immutable storage | IPFS / CID storage [S1] | Author trust, durable hosting, retention, access control |
| Offline concurrent collaborative edits | CRDT (e.g. Automerge [S2]) | Arbitrary invariant preservation (e.g. shared quota), auth, transport |
| Agreed coordination among non-malicious nodes | Raft (e.g. etcd [S3]) | Byzantine protection, bulk blob store, backup, linearizable reads by default |
| Auditable artifact/signature history | Signed append-only log (e.g. Rekor [S4]) | Truth, availability, anti-equivocation without monitoring/witnessing |
| Shared ordered state across distrustful orgs | BFT / permissioned ledger (candidate) | Membership, fault threshold, finality, governance, oracle truth |
| Open membership + Sybil resistance | Public ledger (only if genuinely required) | Fees, privacy, finality, validator concentration, oracle trust |

Store bulk bytes in approved object/file storage; record digest + minimal metadata in audit systems (hashes/timestamps/links can still leak; public logging needs explicit approval).

## 3. Costly mistakes

- **Split writes:** Trace crash after each first write; prefer one local transaction boundary over extra coordination services [S6].
- **IPFS:** Single pinned node ≠ network durability; if last holder disappears, a valid CID cannot retrieve bytes [S1].
- **etcd:** Serializable reads may be stale; watches have separate guarantees [S3]. Raft requires majority of configured voters (2 nodes ≠ 2-failure-domain HA).
- **CRDTs:** Merging offline edits doesn't enforce global quotas/invariants [S2].
- **Signed logs:** Verify signer identity, artifact binding, trusted roots/checkpoints; inclusion proof alone doesn't exclude equivocation [S4].
- **Ledger:** Recording a value ≠ verifying its truth. Never replace a controlled DB with a chain just for checksums.
- **Replication:** Consensus faithfully propagates authorized mistakes; always test independent restore/retrieval.

## 4. Incident lesson & handoff

- **Cloudflare 2020-11-02 outage [S5]:** Partial network failure → repeated etcd elections + replica-rebuild bug. Corrected from "Byzantine" to an **omission fault** (tolerable without BFT). Examine asymmetric connectivity and recovery automation before reaching for BFT.
- **Boundary conflict:** Disconnected writers demanding immediate global agreement hit partition trade-offs; clarify which ops wait and which conflicts are acceptable.
- **Handoff:** Return invariant/threat model, operator/writer trust, candidate & rejected alternative, provided/missing guarantees, privacy/deletion impact, failure behavior, required verification, and next authorized synthetic check (one-byte tamper, missing content, concurrent edits, stale reads, restore).

Sources: [S1 IPFS](https://docs.ipfs.tech/how-to/pin-files/) · [S2 Automerge](https://automerge.org/docs/hello/) · [S3 etcd v3.5](https://etcd.io/docs/v3.5/learning/api_guarantees/) · [S4 Rekor](https://docs.sigstore.dev/logging/overview/) · [S5 Cloudflare](https://blog.cloudflare.com/a-byzantine-failure-in-the-real-world/) · [S6 Shopify](https://shopify.engineering/scaling-inventory-reservations)
