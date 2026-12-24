# State Integration, Sync, Consensus, and Recovery

Operate an already-chosen storage/sync/consensus system through documented interfaces. Establish [run-contract.md](run-contract.md) first; see [sources.md](sources.md).

## 1. Ambiguity and concurrency

- Bind credentials/config to verified cluster/chain identity. Separate reader, writer, operator, and signer privileges; keep admin/signing APIs off untrusted workers/logs.
- Use stable operation IDs and conditional writes/transactions. On timeout, query authoritative identity/effect before retry—client error ≠ rollback.
- Choose read semantics per decision: stale replicas cannot silently serve membership, quotas, or coordination (etcd serializable reads/watches differ from default KV [S1]).
- For snapshot + watch: bind snapshot to revision, resume watch per documented rule, handle disconnect/duplicates/compaction (full relist when compacted—never silently skip).
- Expired lease/lock ≠ stopped former holder. Require sink-enforced fencing (monotonic token/epoch rejected when stale) or conditional-write protocol; worker-only checks cannot fence paused workers.

## 2. Replication and sync

- **Files/objects:** Define writer ownership, conditional writes, conflict/deletion propagation, retention, immutable snapshots. Dry-run sync/delete (sync copies corruption/deletions too). Keep an independent retained recovery copy and test restore.
- **Content addressing/IPFS:** Verify bytes against trusted manifest CID. Inspect actual pin holders across surviving failure domains (`ipfs add` pins recursively on one node—not a backup SLA [S2]). Keep sensitive bytes/metadata off public tests.
- **CRDTs/local-first:** Test concurrent/offline edits with actual merge rules [S3] for semantic conflicts, resurrections, duplicates, auth, and history growth. Convergence cannot prevent two legal offline edits from jointly violating quotas/exclusivity. Gate compaction with version-specific evidence.

## 3. Membership and quorum

- **etcd:** Needs a functioning majority; change sequentially and verify health/catch-up between steps. Adding a voter changes denominator immediately. Add as learner/nonvoter and promote after catch-up [S4].
- Count configured **voters** (Raft majority = `floor(N/2)+1`), not pingable processes. Spread across required failure domains. Check disk/replication latency and leader churn before tuning timeouts or adding voters.
- Before maintenance: verify target/member IDs, healthy majority, backups, compatibility, operator authority, and abort conditions. Never force a new cluster, remove members, rotate identities, or restart user services to fix a client symptom.

## 4. Backup and restore

Record snapshot ID, revision/height, integrity hash, key/config deps, retention, and RPO/RTO. Restore first into an authorized isolated target and validate app state + client behavior.

**etcd v3.6 [S5]:**
- Online backup: `etcdctl snapshot save`; restore: `etcdutl snapshot restore`. Copying `snap/db` omits WAL data and integrity hashes—never bypass integrity checks.
- Restore creates a new logical cluster/member identity; all members use the same snapshot/topology. Isolate/fence old members and client routes before cutover.
- Bump revision and mark compaction for watch/cache consumers (e.g., K8s informers) so they relist; pick a bump above prior observed revisions.
- `--force-new-cluster` is a dangerous last resort, not routine repair. Unknown survivor state, missing snapshot, or unclear cutover owner = STOP.

## 5. Ledger, validator, and transparency discovery gates

| Surface | Establish before acting |
|---|---|
| Transactions | Chain/genesis/network, signer, destination, method/params, fee cap, nonce/sequence, simulation, approval. Persist IDs; reconcile on timeout before replacing. |
| Finality/indexers | Finality/reorg rules, pending vs. included vs. finalized, cursor, dedup, rollback/replay (tx hash ≠ finality). |
| Validators | Voting weight, quorum/fault model, upgrade policy, peer trust, key custody, slashing/double-sign rules. Never run two active copies of one signer. |
| Untrusted compute/storage | Result verification, confidentiality, retrieval/repair, proof assumptions, availability, cost bounds (payment ≠ correctness/privacy). |
| Transparency logs | Artifact/signature binding, trusted roots/checkpoints, inclusion/consistency, witness coverage (inclusion ≠ truth or split-view exclusion [S6]). |

Keep large/private bytes off public ledgers/logs unless approved.

## Failure triage

Separate app conflict, auth, storage fullness/corruption, connectivity, lagging replica, leader churn, quorum loss, and unsafe client assumptions. Collect sanitized evidence; avoid blind restarts (partial connectivity + recovery automation prolonged the Cloudflare outage—an omission fault, not proof BFT is required [S7]). Stop writes or enter declared degraded mode rather than inventing split-brain merge policies mid-incident.
