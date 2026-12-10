---
audience: Backend engineers designing or diagnosing concurrent reservations
purpose: Choose the reservation model, find what limits checkout, and decide when it is safe to switch stores
scope: Shopify checkout inventory holds, MySQL 8 InnoDB, and the migration from Redis for this operation
status: Research note; production results reported by Shopify
---

# How Shopify reserved the last unit without serializing every checkout

Two buyers want the last pair of shoes. **Reserve** holds it during payment; **claim** consumes the hold and deducts stock after payment succeeds. Neither buyer should be sold nonexistent stock or refused stock that can ship to them. A pair at an ineligible warehouse does not count.

Sources: [Gia Huy Code’s Vietnamese explainer](https://www.youtube.com/watch?v=QZTmX9b6cG8) (555 non-auto-generated cues, 00:00.600–16:16.527; `youtube-transcript-api` and `yt-dlp` matched) and [Emilie Noel’s Shopify Engineering account](https://shopify.engineering/scaling-inventory-reservations) (May 12, 2026). Times refer to narration; production results are Shopify’s.

## Which two writes must agree? · [03:50](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=230s)

Redis could reserve stock concurrently. The failure came later: clearing a Redis hold and deducting stock in MySQL were separate writes. Neither write order closed the crash window. A rebuildable cache has no such obligation. Moving the holds removed a separate cluster to operate, but made reservations compete with order creation for database capacity.

| If checkout stops after… | What the next buyer sees |
|---|---|
| The hold is removed, before the ledger deduction | A sold unit can appear available again: oversell. |
| The ledger is decremented, before the hold is removed | The same unit is still counted as held: legitimate stock can appear unavailable. |

At [07:02](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=422s), the narrator names the two writes Shopify could now commit together: **deduct stock and clear the hold**. This transaction runs at claim time, after payment; it does not stay open while the buyer pays. A useful design test is to stop between each pair of writes and ask what the next buyer could observe.

## When can a buyer skip a locked row? · [06:40](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=400s)

The earlier MySQL design serialized buyers of a hot item on one quantity row. The new schema distinguishes the ledger, outstanding holds and a pool of **available unit rows**. To reserve three, checkout moves three eligible rows into holds in one transaction. `FOR UPDATE SKIP LOCKED` lets another buyer take different shoes; skipping a specific seat the buyer chose would break the contract.

**An empty selection does not mean “sold out.”** Rows may be locked, or the pool may need refilling. [At 07:23](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=443s), the design trades a row for every unit of stock for a bounded pool. Shopify chose **1,000 per item/location** from observed bursts, scan cost and refill speed. A smaller pool means more buyers wait for its single refiller; a larger one costs storage and scan time. Outstanding holds stay unavailable during refill. Shopify describes holds lasting minutes; it does not specify an expiry algorithm.

Three details mattered in Shopify’s [lock tuning at 08:23](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=503s):

| Observation | Change and its limit |
|---|---|
| A secondary-index lookup also locked the clustered record. | The primary key `(shop_id, inventory_item_id, inventory_group_id, id)` matched the reserve lookup: two locks became one per row **on this path**. A wider primary key also [widens InnoDB secondary entries](https://dev.mysql.com/doc/refman/8.4/en/innodb-index-types.html). |
| At InnoDB’s default `REPEATABLE READ`, a locking scan over an empty range blocked refill inserts. | `READ COMMITTED` allowed replenishment. The team added [framework support for per-transaction isolation (09:50)](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=590s). Recheck the invariant before changing isolation; [range locks depend on the engine and access path](https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html). |
| Reserve and claim acquired locks in conflicting orders. | Deleting available units before inserting holds removed that cycle. A [later writer that reverses the order (14:08)](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=848s) can bring it back. |

**Two-session check:** [At 15:06](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=906s), Shopify’s small Ruby/MySQL experiment uses a second terminal to inspect locks before adding Rails. A [locking-read check](https://dev.mysql.com/doc/refman/8.4/en/innodb-locking-reads.html): lock one of two eligible rows in A; B can take the other. With only one row, B can see nothing until A rolls back. This check was not run here. For [37signals’ job queue](https://dev.37signals.com/introducing-solid-queue/), “nothing to run now” is a valid poll result.

## Which checkout operation held the connections? · [10:54](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=654s)

Reservation p90 was acceptable, yet checkout throughput flattened. MySQL threads queued and ProxySQL ran out of backend connections while CPU still had headroom. [At 10:29](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=629s), `UNION ALL` saves round trips [within one cart](../../../skills/database-engineering/references/raw-sql-bulk-and-native-operations.md#batch-reads-within-one-request). Batching *across checkouts* helped in a load test but added coordination; neither result identified who held the connections in production.

SQL tags exposed total connection hold time per business operation at the proxy. **Other checkout paths** held connections longer than necessary. Cleaning them up removed **50% of reads and 33% of transactions on the primary**. With queue and CPU measurements side by side, Shopify [raised a years-old InnoDB concurrency limit (12:20)](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=740s) and met its throughput target. Time holding a connection includes gaps between statements; a slow-query list misses them.

## How could they switch back? · [12:50](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=770s)

In shadow mode both stores received reservations, but only Redis decided what buyers saw. Shopify compared business outcomes and performance on live traffic, honored existing holds, then switched authority pod by pod, starting with lower-traffic pods. The [temporary dual write (13:27)](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=807s) kept Redis current enough to honor outstanding holds on switchback; Shopify does not report exercising it. Test a hold opened before the switch and claimed or released afterward. Short-lived holds could drain; [Stripe’s migration of durable subscriptions](https://stripe.com/blog/online-migrations) needed a backfill. Shadow writes alone do not create records that nobody touches.

## Where the lessons change engineering decisions

- [Revisit past decisions (14:51)](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=891s): the earlier test rejected **one counter row**. [Record what changed](../../../skills/architecture-design/references/adr-templates.md) and keep the [stock invariant](../../../skills/architecture-design/references/distributed-integrity-selection.md) fixed.
- Start small: [model the rows](../../../skills/database-engineering/references/schema-modeling.md), [observe competing transactions](../../../skills/database-engineering/references/concurrency-locking.md), then [repeat through the framework](../../../skills/investigation/references/define-and-debug.md).
- [Measure the whole path (15:22)](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=922s); [put correctness first (15:36)](https://www.youtube.com/watch?v=QZTmX9b6cG8&t=936s). Count valid checkouts in [load tests](../../../skills/architecture-design/references/workflows/performance-redesign.md) and follow a hold across [cutover](../../../skills/architecture-design/references/workflows/migration.md).
