# Messaging and Event-Driven Architecture Interview Questions and Answers

Questions for senior and lead roles on asynchronous messaging: queues, topics, streams, delivery guarantees, and the AWS, Kafka, and RabbitMQ services that implement them. Answers state the trade-off, give the mechanism, and show the failure mode, since interviewers at this level probe what breaks. Code samples use Node.js and AWS SDK for JavaScript v3. The logic parts were run against in-memory fakes (`aws-sdk-client-mock`), not a real AWS account.

Service limits change often. Numbers below were checked against AWS documentation and announcements in December 2026. Where a figure is marked "check current quotas", confirm it on the service quotas page before relying on it.

Related: [Microservices](../microservices/README.md), [AWS](../aws/README.md), [System Design](../system-design/README.md), [Design Patterns](../design-patterns/README.md), [Payments](../payments/README.md), [Redis and Caching](../redis-caching/README.md), [Study Guide](../study-guide/README.md).

## Table of Contents

- [Basic Level](#basic-level)
  - [1. Why use asynchronous messaging instead of direct HTTP calls?](#1-why-use-asynchronous-messaging-instead-of-direct-http-calls)
  - [2. What is the difference between a queue, a topic, and a stream?](#2-what-is-the-difference-between-a-queue-a-topic-and-a-stream)
  - [3. What is point-to-point versus publish/subscribe?](#3-what-is-point-to-point-versus-publishsubscribe)
  - [4. What is the difference between push and pull delivery?](#4-what-is-the-difference-between-push-and-pull-delivery)
  - [5. What is the difference between a command, an event, and a document message?](#5-what-is-the-difference-between-a-command-an-event-and-a-document-message)
  - [6. What are at-most-once, at-least-once, and exactly-once delivery, and what is an acknowledgement?](#6-what-are-at-most-once-at-least-once-and-exactly-once-delivery-and-what-is-an-acknowledgement)
  - [7. Why is exactly-once delivery mostly "effectively once"?](#7-why-is-exactly-once-delivery-mostly-effectively-once)
  - [8. What ordering guarantees do brokers give?](#8-what-ordering-guarantees-do-brokers-give)
  - [9. How should retries work? What are exponential backoff and jitter?](#9-how-should-retries-work-what-are-exponential-backoff-and-jitter)
  - [10. What is a dead-letter queue, and what is a poison message?](#10-what-is-a-dead-letter-queue-and-what-is-a-poison-message)
  - [11. What are competing consumers and fan-out?](#11-what-are-competing-consumers-and-fan-out)
  - [12. How do you handle large messages? What is the claim-check pattern?](#12-how-do-you-handle-large-messages-what-is-the-claim-check-pattern)
  - [13. What is the difference between event notification and event-carried state transfer?](#13-what-is-the-difference-between-event-notification-and-event-carried-state-transfer)
  - [14. What should you monitor on a messaging system?](#14-what-should-you-monitor-on-a-messaging-system)
  - [15. How do you handle eventual consistency in the user experience?](#15-how-do-you-handle-eventual-consistency-in-the-user-experience)
- [Intermediate Level: Patterns](#intermediate-level-patterns)
  - [16. What is the difference between orchestration and choreography?](#16-what-is-the-difference-between-orchestration-and-choreography)
  - [17. How do you build an idempotent consumer and deduplicate messages?](#17-how-do-you-build-an-idempotent-consumer-and-deduplicate-messages)
  - [18. How do you publish events reliably from a database transaction, and where do event sourcing and CQRS fit?](#18-how-do-you-publish-events-reliably-from-a-database-transaction-and-where-do-event-sourcing-and-cqrs-fit)
  - [19. How do you evolve message schemas safely?](#19-how-do-you-evolve-message-schemas-safely)
  - [20. What is backpressure, and how do you apply it?](#20-what-is-backpressure-and-how-do-you-apply-it)
  - [21. How do you implement delayed messages and priority queues?](#21-how-do-you-implement-delayed-messages-and-priority-queues)
  - [22. How do you do request/reply over a queue?](#22-how-do-you-do-requestreply-over-a-queue)
  - [23. How do you replay or reprocess messages?](#23-how-do-you-replay-or-reprocess-messages)
- [Intermediate Level: AWS Messaging](#intermediate-level-aws-messaging)
  - [24. What is the difference between SQS standard and FIFO queues?](#24-what-is-the-difference-between-sqs-standard-and-fifo-queues)
  - [25. How do message groups and deduplication IDs work in SQS FIFO?](#25-how-do-message-groups-and-deduplication-ids-work-in-sqs-fifo)
  - [26. How do you write a robust SQS consumer in Node.js? What is long polling?](#26-how-do-you-write-a-robust-sqs-consumer-in-nodejs-what-is-long-polling)
  - [27. How does the SQS visibility timeout work, and how do you tune it?](#27-how-does-the-sqs-visibility-timeout-work-and-how-do-you-tune-it)
  - [28. How do SQS DLQs and redrive work?](#28-how-do-sqs-dlqs-and-redrive-work)
  - [29. How does Lambda scale when it reads from SQS, and how do you control it?](#29-how-does-lambda-scale-when-it-reads-from-sqs-and-how-do-you-control-it)
  - [30. What is partial batch failure reporting for Lambda and SQS?](#30-what-is-partial-batch-failure-reporting-for-lambda-and-sqs)
  - [31. What are SNS topics, and how do standard and FIFO topics differ?](#31-what-are-sns-topics-and-how-do-standard-and-fifo-topics-differ)
  - [32. How do SNS filter policies work?](#32-how-do-sns-filter-policies-work)
  - [33. What is SNS to SQS fan-out, and why use raw message delivery?](#33-what-is-sns-to-sqs-fan-out-and-why-use-raw-message-delivery)
  - [34. What is EventBridge, and what are buses, rules, pipes, and schedules?](#34-what-is-eventbridge-and-what-are-buses-rules-pipes-and-schedules)
  - [35. How does Kinesis Data Streams work? What are shards and enhanced fan-out?](#35-how-does-kinesis-data-streams-work-what-are-shards-and-enhanced-fan-out)
  - [36. What are DynamoDB Streams, and how do you use them for events?](#36-what-are-dynamodb-streams-and-how-do-you-use-them-for-events)
  - [37. Where does "exactly once" on AWS break down?](#37-where-does-exactly-once-on-aws-break-down)
  - [38. How do you secure SQS and SNS (IAM, KMS, cross-account)?](#38-how-do-you-secure-sqs-and-sns-iam-kms-cross-account)
  - [39. What is the cost model of SQS, SNS, EventBridge, and Kinesis?](#39-what-is-the-cost-model-of-sqs-sns-eventbridge-and-kinesis)
  - [40. Which serverless messaging patterns should you know?](#40-which-serverless-messaging-patterns-should-you-know)
- [Advanced Level: Kafka and RabbitMQ](#advanced-level-kafka-and-rabbitmq)
  - [41. How is Apache Kafka architected?](#41-how-is-apache-kafka-architected)
  - [42. What are ISR, leader election, and `min.insync.replicas`?](#42-what-are-isr-leader-election-and-mininsyncreplicas)
  - [43. How do Kafka producers work? Explain acks, idempotence, batching, and compression.](#43-how-do-kafka-producers-work-explain-acks-idempotence-batching-and-compression)
  - [44. How do Kafka consumer groups, offsets, rebalancing, and commit strategies work?](#44-how-do-kafka-consumer-groups-offsets-rebalancing-and-commit-strategies-work)
  - [45. How does Kafka exactly-once semantics work, and what are its limits?](#45-how-does-kafka-exactly-once-semantics-work-and-what-are-its-limits)
  - [46. What are log retention and log compaction in Kafka?](#46-what-are-log-retention-and-log-compaction-in-kafka)
  - [47. How do you design partition keys and choose a partition count?](#47-how-do-you-design-partition-keys-and-choose-a-partition-count)
  - [48. How do you tune Kafka throughput and monitor lag?](#48-how-do-you-tune-kafka-throughput-and-monitor-lag)
  - [49. What are Kafka Connect, Kafka Streams, ksqlDB, and the Schema Registry?](#49-what-are-kafka-connect-kafka-streams-ksqldb-and-the-schema-registry)
  - [50. How do Kafka, RabbitMQ, SQS, and Pulsar compare?](#50-how-do-kafka-rabbitmq-sqs-and-pulsar-compare)
  - [51. How do you use Kafka from Node.js?](#51-how-do-you-use-kafka-from-nodejs)
  - [52. What are the RabbitMQ exchange types, queues, and bindings?](#52-what-are-the-rabbitmq-exchange-types-queues-and-bindings)
  - [53. How do you make RabbitMQ consumption reliable?](#53-how-do-you-make-rabbitmq-consumption-reliable)
- [Advanced Level: Scenarios](#advanced-level-scenarios)
  - [54. Messages are being processed twice. How do you investigate and fix it?](#54-messages-are-being-processed-twice-how-do-you-investigate-and-fix-it)
  - [55. The queue backlog keeps growing. What do you do?](#55-the-queue-backlog-keeps-growing-what-do-you-do)
  - [56. Order is needed per customer, but you need high throughput. What do you do?](#56-order-is-needed-per-customer-but-you-need-high-throughput-what-do-you-do)
  - [57. A poison message is blocking a FIFO message group. What do you do?](#57-a-poison-message-is-blocking-a-fifo-message-group-what-do-you-do)
  - [58. Design a notification system (email, SMS, push) with SNS, SQS, and Lambda.](#58-design-a-notification-system-email-sms-push-with-sns-sqs-and-lambda)
  - [59. Design an order processing pipeline with SNS, SQS, and Lambda.](#59-design-an-order-processing-pipeline-with-sns-sqs-and-lambda)
  - [60. How do you choose between SQS, SNS, EventBridge, Kinesis, and Kafka?](#60-how-do-you-choose-between-sqs-sns-eventbridge-kinesis-and-kafka)

---

## Basic Level

### 1. Why use asynchronous messaging instead of direct HTTP calls?

Messaging decouples producer and consumer in time, load, and failure.

- **Temporal decoupling.** The consumer can be down or slow. The broker holds the message.
- **Load leveling.** A queue absorbs a spike so the consumer works at its own pace.
- **Failure isolation.** A failing downstream does not fail the user request. The message is retried later.
- **Fan-out.** One event can feed many consumers without the producer knowing them.

The costs are eventual consistency, duplicate delivery, harder debugging (no single call stack), and a new component to operate. Use synchronous calls when the caller needs the answer now, and messaging when the work can finish later or must survive failures. For the broader microservices view see [asynchronous communication](../microservices/README.md).

### 2. What is the difference between a queue, a topic, and a stream?

| | Queue | Topic (pub/sub) | Stream (log) |
|---|---|---|---|
| Delivery | Each message to one consumer | Each message to every subscriber | Each consumer group reads every record |
| After consumption | Message deleted | Message gone once delivered | Record stays until retention expires |
| Replay | No (unless you keep a copy) | No | Yes, by resetting the offset |
| Ordering | Best effort or per group | Usually none | Per partition or shard |
| Consumer position | Broker tracks per message | Broker tracks per subscription | Consumer tracks an offset |
| AWS | SQS | SNS | Kinesis Data Streams, MSK |
| Others | RabbitMQ queue | RabbitMQ fanout/topic exchange | Kafka, Pulsar, RabbitMQ streams |

A queue is a work buffer. A topic is a broadcast. A stream is a durable, replayable log. Real systems combine them: SNS topic fanning out to SQS queues, or a Kafka topic read by several consumer groups.

### 3. What is point-to-point versus publish/subscribe?

Point-to-point sends each message to exactly one consumer, even when several consumers listen on the queue (competing consumers). It fits task distribution. Publish/subscribe sends a copy to every subscriber, which fits notifications of facts ("OrderPlaced") where several services react independently.

The two combine: each subscriber owns a private queue bound to the topic, so it gets every event and can scale its own competing consumers. Kafka consumer groups give the same effect: pub/sub between groups, point-to-point inside a group.

### 4. What is the difference between push and pull delivery?

In pull, the consumer asks for messages (SQS `ReceiveMessage`, Kafka `poll`). The consumer controls its rate, so backpressure is natural. In push, the broker sends messages to the consumer (SNS to HTTPS or Lambda, RabbitMQ consumers with prefetch). Push gives lower latency but needs a flow-control mechanism, such as RabbitMQ's prefetch count, or the consumer is overwhelmed.

Lambda with SQS looks like push but is pull underneath: the Lambda service runs pollers that call `ReceiveMessage` and invoke your function with batches.

### 5. What is the difference between a command, an event, and a document message?

- **Command**: a request to do something ("ChargeCustomer"). Addressed to one handler, may be rejected, named in the imperative.
- **Event**: a fact that already happened ("OrderPlaced"). Published without knowing who listens, cannot be rejected, named in the past tense.
- **Document**: a data payload passed along ("CustomerProfile v7") with no implied action.

The distinction drives coupling. A service that publishes commands knows the receiver. A service that publishes events does not. Use commands over a queue, events over a topic or stream. Mixing them (an "event" that really instructs a specific consumer) recreates tight coupling with extra latency.

### 6. What are at-most-once, at-least-once, and exactly-once delivery, and what is an acknowledgement?

| Guarantee | Mechanism | Failure result |
|---|---|---|
| At-most-once | Send or acknowledge without retry | Message can be lost, never duplicated |
| At-least-once | Retry until acknowledged | Never lost, can be duplicated |
| Exactly-once | At-least-once plus deduplication or transactions | Appears processed once, under conditions |

Most brokers default to at-least-once: SQS standard, SNS, EventBridge, Kinesis, RabbitMQ with acks, Kafka with default consumer settings. The duplicate arises when the consumer processes a message but fails (crash, timeout) before the acknowledgement reaches the broker. At-most-once fits metrics or telemetry where loss is tolerable.

An acknowledgement (ack) tells the broker the message is done and can be removed or the offset advanced. Send it after the work and its side effects are durable. Acking first gives at-most-once (a crash loses the message). Acking after gives at-least-once (a crash causes redelivery). SQS uses an explicit `DeleteMessage`, RabbitMQ uses `basic.ack`/`nack`/`reject`, and Kafka commits an offset. Kafka and Kinesis checkpoints are cumulative (one offset covers everything before it), so one failed record needs separate handling (retry topic or DLQ) or it blocks the partition.

### 7. Why is exactly-once delivery mostly "effectively once"?

A network cannot tell a lost request from a lost response (the Two Generals problem). If an acknowledgement is lost, the sender must either resend (duplicate) or give up (loss). So the transport cannot promise one delivery.

What systems offer is exactly-once effect: duplicates may be delivered, but processing them changes state once. Three ways to get that:

1. **Idempotent operations**: setting a value, upserting by key. See [question 17](#17-how-do-you-build-an-idempotent-consumer-and-deduplicate-messages).
2. **Deduplication by ID**: a unique constraint or conditional write on a message ID (inbox table). See [question 17](#17-how-do-you-build-an-idempotent-consumer-and-deduplicate-messages).
3. **Atomic read-process-write inside one system**: Kafka transactions, where consumed offsets and produced records commit together. This does not cover side effects outside Kafka, such as sending an email. See [question 45](#45-how-does-kafka-exactly-once-semantics-work-and-what-are-its-limits).

Say this in the interview: "I design for at-least-once and make every consumer idempotent."

### 8. What ordering guarantees do brokers give?

Global ordering across a whole system does not scale, since it forces a single writer and reader. Brokers give ordering inside a smaller scope:

- **Kafka**: order within a partition. Records with the same key go to the same partition.
- **Kinesis**: order within a shard, selected by partition key.
- **SQS FIFO**: order within a message group (`MessageGroupId`). Different groups are processed in parallel.
- **SQS standard, SNS standard, EventBridge**: best effort or none.
- **RabbitMQ**: order within one queue with a single consumer. Competing consumers, requeues, and redelivery break it.

Design rule: pick the entity that needs order (customer, order, account), use its ID as the partition key or group ID, and accept no ordering between entities. Retries also break order. A failed message that is retried later arrives after its successors unless the broker blocks the group (SQS FIFO does, which creates the poison-message problem in [question 57](#57-a-poison-message-is-blocking-a-fifo-message-group-what-do-you-do)).

### 9. How should retries work? What are exponential backoff and jitter?

Retrying immediately at a fixed interval hammers a struggling dependency, and many clients retrying together create a retry storm. Exponential backoff doubles the wait each attempt up to a cap. Jitter randomizes the wait so clients do not retry in lockstep. "Full jitter" picks a random delay between zero and the exponential ceiling, which AWS's architecture guidance found spreads load best.

Also: retry only transient errors (timeouts, 5xx, throttling), not validation errors. Cap attempts and send exhausted messages to a DLQ. Make the operation idempotent, since a retry after a timeout may repeat work that succeeded.

```js
// Retry with exponential backoff and full jitter.
export async function retry(fn, {
  retries = 5,
  baseMs = 100,
  capMs = 10_000,
  isRetryable = () => true,
  sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  random = Math.random,
} = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      if (attempt >= retries || !isRetryable(err)) throw err;
      // Full jitter: wait a random time between 0 and the exponential ceiling.
      const ceiling = Math.min(capMs, baseMs * 2 ** attempt);
      await sleep(Math.floor(random() * ceiling));
    }
  }
}
```

For queue consumers, the broker usually does the waiting: raise the message's visibility timeout on each failure (shown in [question 26](#26-how-do-you-write-a-robust-sqs-consumer-in-nodejs-what-is-long-polling)) or use delay queues and retry topics.

### 10. What is a dead-letter queue, and what is a poison message?

A dead-letter queue (DLQ) is where the broker moves a message after it fails a set number of delivery attempts (SQS `maxReceiveCount`, RabbitMQ `x-delivery-limit` plus a dead-letter exchange, Kafka via an application-level retry/dead-letter topic). A poison message is one that can never succeed: malformed JSON, a schema the consumer cannot parse, a reference to deleted data, or a bug triggered by one payload. Without a DLQ it is redelivered forever and wastes capacity (or blocks an ordered partition or FIFO group).

Operating a DLQ: alarm on its depth (any message is a signal), keep the original message and failure reason, set its retention longer than the source queue, fix the cause, then redrive. Redrive only after the bug is fixed, otherwise the messages bounce back. A DLQ is not a place to forget messages.

### 11. What are competing consumers and fan-out?

Competing consumers are several instances reading the same queue so each message is handled once by one of them. It is the standard way to scale processing horizontally. Messages may complete out of order, so it suits independent work.

Fan-out delivers one message to many independent consumers. On AWS: SNS topic to several SQS queues (see [question 33](#33-what-is-sns-to-sqs-fan-out-and-why-use-raw-message-delivery)). On Kafka: several consumer groups on one topic. In RabbitMQ: a fanout exchange bound to several queues. Each consumer then scales on its own.

### 12. How do you handle large messages? What is the claim-check pattern?

Brokers cap message size: SQS and EventBridge allow 1 MiB (SQS raised from 256 KiB in August 2025, EventBridge payloads were raised in 2026; check current quotas), SNS defaults to 256 KiB and can be raised to 1 MiB per topic, Kinesis records up to 10 MiB, Kafka defaults to about 1 MB (`message.max.bytes`, `max.request.size`). Large payloads also slow brokers and raise cost.

Claim-check: store the payload in object storage (S3), and send a small message containing the pointer (bucket, key, version, checksum) plus the metadata consumers need for routing. The consumer fetches the object when it processes the message. Points to cover:

- Write the object before publishing the message.
- Set an S3 lifecycle rule so orphaned objects expire, and never delete the object until all consumers are done (or let lifecycle handle it).
- Grant consumers read access to the prefix.
- Since the limit moved to 1 MiB, many payloads no longer need S3. Use the claim check only for payloads that are genuinely large, rarely read, or contain data you want under separate access control.

### 13. What is the difference between event notification and event-carried state transfer?

An **event notification** is thin: it says something happened and carries an ID ("OrderShipped, orderId 17"). Consumers call back to the source for details. It keeps events small and the source authoritative, but adds load and temporal coupling on the source API.

**Event-carried state transfer** puts the data consumers need in the event ("OrderShipped" with address and items). Consumers keep a local copy and never call back, which gives autonomy and resilience, at the price of larger events, duplicated data, and a contract that is harder to change.

Choose notification when data is large, sensitive, or changes constantly. Choose state transfer when consumers need to run while the source is down, or when you build read models (see [CQRS](../design-patterns/README.md#29-cqrs-command-query-responsibility-segregation)). A middle path is a notification with a versioned resource URL.

### 14. What should you monitor on a messaging system?

| Signal | Why it matters | AWS source |
|---|---|---|
| Age of oldest message | Real latency of the queue. Best signal for "are we keeping up" | SQS `ApproximateAgeOfOldestMessage`, Kinesis `GetRecords.IteratorAgeMilliseconds`, Lambda `IteratorAge` |
| Queue depth | Backlog size. Alone it is misleading, since depth can be normal at a low drain rate | SQS `ApproximateNumberOfMessagesVisible` |
| In-flight messages | Messages being processed. Near the limit means stuck consumers | SQS `ApproximateNumberOfMessagesNotVisible` |
| DLQ depth | Any value above zero means failures to investigate | SQS on the DLQ |
| Consumer lag | Kafka distance between log end and committed offset | Kafka, MSK `MaxOffsetLag`, Burrow |
| Publish and delivery failures | Messages not reaching subscribers | SNS `NumberOfNotificationsFailed`, EventBridge `FailedInvocations` |
| Processing errors and duration | Handler health | Lambda `Errors`, `Duration`, `Throttles` |
| Redelivery count | Rate of duplicates and retries | `ApproximateReceiveCount` |

Alarm on age of oldest message and DLQ depth first. Add a trace or correlation ID to every message so one request can be followed across services.

### 15. How do you handle eventual consistency in the user experience?

Asynchronous processing means the UI may not see the result at once. Options:

- **Optimistic UI**: show the expected result immediately and reconcile if it fails.
- **Pending state**: return `202 Accepted` with a status resource, and show "processing".
- **Push the result**: WebSocket, server-sent events, or push notification when the event completes. This fits the candidate's MERN stack: Node emits status over SSE.
- **Polling with backoff** for simple cases.
- **Read-your-writes**: after a command, route that user's next read to the write model or wait for the projection to reach the event's version.

Design failure paths too: the user needs a clear message if a later saga step fails and compensates. The correlation ID returned with `202` is what lets the client find the outcome.

---

## Intermediate Level: Patterns

### 16. What is the difference between orchestration and choreography?

| | Choreography | Orchestration |
|---|---|---|
| Control | Each service reacts to events | A central coordinator tells services what to do |
| Coupling | Low between services, but flow is implicit | Services depend on the coordinator, flow is explicit |
| Visibility | Hard to see the whole process | One place shows state and history |
| Changes | Adding a step touches several services | Change the workflow definition |
| Failure handling | Each service compensates itself | Coordinator drives compensation |
| Examples | SNS/EventBridge reactions | Step Functions, Temporal, Camunda |

Use choreography for simple flows with few steps and independent teams. Use orchestration when a process has many steps, branching, timeouts, human approval, or needs an audit trail. Long choreographed chains become "event spaghetti" where nobody knows the full flow. Saga details are in [Saga Pattern](../design-patterns/README.md#33-saga-pattern) and [the microservices saga answer](../microservices/README.md#12-what-is-the-saga-pattern).

### 17. How do you build an idempotent consumer and deduplicate messages?

Assume every message may arrive more than once, and make the effect of processing happen once. Choose by the operation:

1. **Naturally idempotent**: `SET status = 'SHIPPED'`, upsert by key, delete by ID. Prefer these.
2. **Version check**: apply an event only if its version is greater than the stored one. This also discards stale, out-of-order events.
3. **Dedup record (inbox)**: store the message ID in the same transaction as the business change, under a unique constraint. A second attempt fails the constraint and is acknowledged. This is the strongest option when the state lives in one database. See the inbox half of [Outbox Pattern](../design-patterns/README.md#34-outbox-pattern) and [microservices idempotency](../microservices/README.md#14-what-is-idempotency-and-how-do-you-build-idempotent-consumers-and-apis).
4. **Idempotency key to the downstream**: pass the message ID as the `Idempotency-Key` to a payment provider ([payments](../payments/README.md#13-how-do-you-make-a-payment-api-safe-to-retry-idempotency-keys)).

When state lives outside one database (an email, a call to a third party), a dedup table cannot be atomic with the effect. Claim the ID first, run the effect, mark it done, and accept that a crash between effect and mark may repeat the effect once. The DynamoDB version below uses a conditional write with a lock that expires, so a crashed attempt can be taken over.

```js
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { PutCommand, UpdateCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';

const LOCK_SECONDS = 120;           // longer than the worst-case processing time
const KEEP_SECONDS = 7 * 24 * 3600; // dedup window; enable TTL on attribute "expiresAt"

export async function processOnce(ddb, table, messageId, work, now = () => Math.floor(Date.now() / 1000)) {
  const t = now();
  try {
    // Claim the message. Succeeds if it was never seen, or a previous attempt
    // crashed and its lock expired.
    await ddb.send(new PutCommand({
      TableName: table,
      Item: { messageId, status: 'IN_PROGRESS', lockedUntil: t + LOCK_SECONDS, expiresAt: t + KEEP_SECONDS },
      ConditionExpression: 'attribute_not_exists(messageId) OR (#s = :inProgress AND lockedUntil < :now)',
      ExpressionAttributeNames: { '#s': 'status' },
      ExpressionAttributeValues: { ':inProgress': 'IN_PROGRESS', ':now': t },
      ReturnValuesOnConditionCheckFailure: 'ALL_OLD',
    }));
  } catch (err) {
    if (!(err instanceof ConditionalCheckFailedException)) throw err;
    if (err.Item?.status?.S === 'DONE' || err.Item?.status === 'DONE') return 'duplicate';
    throw new Error(`message ${messageId} is being processed elsewhere; retry later`);
  }

  try {
    await work();
  } catch (err) {
    // Release the claim so the redelivery can run immediately.
    await ddb.send(new DeleteCommand({ TableName: table, Key: { messageId } }));
    throw err;
  }

  await ddb.send(new UpdateCommand({
    TableName: table,
    Key: { messageId },
    UpdateExpression: 'SET #s = :done',
    ExpressionAttributeNames: { '#s': 'status' },
    ExpressionAttributeValues: { ':done': 'DONE' },
  }));
  return 'processed';
}
```

The `ConditionExpression` is the core: `attribute_not_exists(messageId) OR (#s = :inProgress AND lockedUntil < :now)`. It admits the first attempt, or a retry after a crashed attempt's lock expired, and rejects completed or actively locked messages. Enable DynamoDB TTL on `expiresAt` so the table does not grow forever, and keep the dedup window longer than the maximum redelivery period (SQS retention, Kafka retention). Use the producer-assigned event ID, not the broker's per-delivery ID, since a republished event gets a new SQS `MessageId`.

Deduplication happens at three layers, each with limits:

- **Producer side**: assign a stable event ID. SQS FIFO and SNS FIFO drop messages with the same `MessageDeduplicationId` within a 5-minute window. Kafka's idempotent producer removes duplicates caused by its own retries within a session, not duplicates your application sends twice.
- **Broker side**: windows are finite (5 minutes on SQS FIFO). After that, duplicates pass.
- **Consumer side**: the only layer that gives a lasting guarantee, because only the consumer knows when its effect committed.

Content-based deduplication (SQS FIFO hashes the body with SHA-256) is risky: two legitimate messages with identical bodies, such as two "add one item" commands, collapse into one. Prefer explicit IDs.

### 18. How do you publish events reliably from a database transaction, and where do event sourcing and CQRS fit?

Writing to the database and publishing to a broker are two operations with no shared transaction (the dual-write problem). If the process dies between them, state and events diverge. The transactional outbox writes the event into an `outbox` table in the same transaction as the business change. A relay (a poller, or change data capture such as Debezium) publishes rows to the broker. Delivery is at-least-once, so consumers use an inbox or idempotent handling.

On AWS with DynamoDB, the equivalent is to write the item (and an outbox item in the same `TransactWriteItems`) and let DynamoDB Streams trigger a publisher ([question 36](#36-what-are-dynamodb-streams-and-how-do-you-use-them-for-events)). Full explanation, SQL, and code are in [Outbox Pattern](../design-patterns/README.md#34-outbox-pattern) and [the microservices answer](../microservices/README.md#13-what-is-the-transactional-outbox-pattern).

Event sourcing stores state as an append-only sequence of events, and CQRS separates the write model from one or more read models. They are independent patterns, but both lean on messaging: events published from the write side update read-model projections asynchronously, which is why read models are eventually consistent. A durable log such as Kafka suits projection rebuilds, since a new projection replays from offset zero. Event sourcing (events are the system of record, internal to a service) is not the same as publishing integration events (notifications to other services). See [event sourcing](../microservices/README.md#21-what-is-event-sourcing), [CQRS](../microservices/README.md#22-what-is-cqrs), and [CQRS in design patterns](../design-patterns/README.md#29-cqrs-command-query-responsibility-segregation).

### 19. How do you evolve message schemas safely?

Producers and consumers deploy independently, so old and new versions of a schema coexist. Rules:

- Add optional fields with defaults. Do not remove, rename, or change the type of a field in place.
- Never reuse a Protobuf field number or an Avro field name for a different meaning.
- Consumers ignore unknown fields (tolerant reader).
- For a breaking change, publish a new event type or version (`OrderPlaced.v2`) alongside the old one, migrate consumers, then retire the old one (expand and contract).

| Format | Strengths | Notes |
|---|---|---|
| JSON | Human-readable, no tooling | Large, no enforced contract unless paired with JSON Schema |
| JSON Schema | Validation for JSON | Compatibility rules are weaker than Avro or Protobuf |
| Avro | Compact, rich evolution rules, schema stored separately | Reader needs the writer's schema, so use a registry |
| Protobuf | Compact, field-number evolution, strong code generation | Required-field removal and number reuse cause bugs |

A schema registry (Confluent Schema Registry, AWS Glue Schema Registry) stores versions and enforces a compatibility mode: backward (new schema reads old data), forward (old schema reads new data), or full (both). Producers register or look up a schema ID and embed it in the message. The EventBridge schema registry is for discovery and code bindings of events on a bus, not for compatibility enforcement. Add a contract test in CI that checks the proposed schema against the registry.

### 20. What is backpressure, and how do you apply it?

Backpressure is the mechanism by which a slow consumer signals the producer to slow down, so queues and memory do not grow without bound. With pull-based brokers a queue absorbs the difference, but a queue only delays the problem when the arrival rate stays above the drain rate.

Techniques: bound concurrency in the consumer (a worker pool, RabbitMQ prefetch, Lambda maximum concurrency); stop polling while busy; use bounded queues or rate-limit producers (return `429`); shed or sample low-value work; scale consumers on queue age or backlog per instance; protect downstream systems with a circuit breaker; and cap the DLQ-and-retry loop so retries do not add to the flood. In Node.js, also avoid unbounded `Promise.all` over a large batch of messages.

### 21. How do you implement delayed messages and priority queues?

**Delay.** SQS supports delay per queue or per message up to 15 minutes (`DelaySeconds`, not on FIFO per-message). For longer delays use EventBridge Scheduler (one-time schedules to any target), a Step Functions `Wait` state, or DynamoDB TTL as a weak timer (expiry is best effort and can lag by minutes to hours, check current behavior). RabbitMQ uses per-queue TTL with a dead-letter exchange, or the delayed-message plugin. Kafka has no native delay: use a retry topic with a consumer that waits until a timestamp, or a scheduler service.

**Priority.** SQS has no priority queue. Use separate queues per priority and have consumers poll high priority first (or give high priority more consumers). RabbitMQ supports per-message priority in classic queues and a limited form in quorum queues, check the current version. Kafka has no priority: use separate topics. Prefer separate queues, because in-queue priority starves low-priority work and complicates scaling.

### 22. How do you do request/reply over a queue?

The requester sends a message with a correlation ID and a reply-to address, then waits for the response on its own response queue. The responder copies the correlation ID into the reply. In RabbitMQ this is the RPC pattern with an exclusive reply queue. On SQS use a response queue per instance (or a temporary queue via the SQS Temporary Queue Client for Java) and match by correlation ID.

Use it sparingly. It turns an asynchronous system back into a synchronous one with extra latency, timeouts, and orphaned replies. Prefer an asynchronous flow (command, then event, then notification to the user) or a plain HTTP call if the caller truly needs the answer.

### 23. How do you replay or reprocess messages?

Streams (Kafka, Kinesis) keep records until retention ends, so replay means moving the consumer's offset or creating a new consumer group. Queues delete on ack, so replay needs a copy:

- **EventBridge archive and replay** re-sends archived events from a time range to a bus. Replayed events carry a replay marker and are delivered to the rules' targets, so consumers must be idempotent.
- **SNS FIFO topics** support message archiving and replay (check current region and feature support).
- **S3 archive**: a Firehose or Lambda subscriber writes every event to S3, then a job republishes.
- **DLQ redrive** replays only the failed messages.

Reprocessing rules: make consumers idempotent, throttle the replay so it does not starve live traffic, tag replayed messages, and reprocess to a new output (a shadow table) when the logic changed and you want to compare. When the schema has changed since the events were written, keep the upcasting code for old versions.


---

## Intermediate Level: AWS Messaging

### 24. What is the difference between SQS standard and FIFO queues?

| | Standard | FIFO |
|---|---|---|
| Delivery | At least once | Exactly-once processing within the dedup window, in practice at least once for a consumer that fails after processing |
| Ordering | Best effort | Strict per message group |
| Throughput | Nearly unlimited | 300 API calls/s per action per partition by default (3,000 messages/s with batches of 10). High-throughput mode raises this, up to 70,000 TPS per API action in selected Regions (check current quotas) |
| Deduplication | None | `MessageDeduplicationId` or content-based, 5-minute window |
| Group semantics | None | `MessageGroupId` required. One group is processed by one consumer at a time |
| In-flight limit | 120,000 per queue (check current quotas) | 20,000 per queue (check current quotas) |
| Name | any | must end in `.fifo` |
| Per-message delay | Yes | No (queue-level only) |
| Lambda batch size | Up to 10,000 with a batching window | Up to 10 |

Shared limits: message size up to 1 MiB (raised from 256 KiB in August 2025), retention 60 seconds to 14 days (default 4 days), visibility timeout 0 seconds to 12 hours (default 30 seconds), batch calls up to 10 messages, long polling wait up to 20 seconds, delay up to 15 minutes. Check current quotas before capacity planning.

Choose standard by default, because it scales without effort and a correct consumer is idempotent anyway. Choose FIFO when order matters per entity, or when you want broker-side dedup for retried publishes. FIFO costs more per request and parallelism is limited to the number of active message groups.

### 25. How do message groups and deduplication IDs work in SQS FIFO?

`MessageGroupId` defines the ordering scope. SQS delivers messages of one group in order, and while a message of a group is in flight (not yet deleted or timed out), it does not hand out later messages of that group. Different groups run in parallel, so parallelism equals the number of groups with messages. Use the entity ID (customer, order, account), not a constant, or the whole queue serializes into one lane. Too many distinct hot groups is fine. One hot group is a bottleneck: at about 300 messages per second per group per API action, a single group caps throughput.

`MessageDeduplicationId` identifies a send. A second send with the same ID within 5 minutes is accepted but not delivered. The ID can be explicit or derived from the body (content-based deduplication, which is risky as described in [question 17](#17-how-do-you-build-an-idempotent-consumer-and-deduplicate-messages)). With high-throughput FIFO, you set the deduplication scope and throughput limit to per message group (`DeduplicationScope=messageGroup`, `FifoThroughputLimit=perMessageGroupId`), which lets throughput scale with the number of groups.

```js
import { SQSClient, SendMessageBatchCommand } from '@aws-sdk/client-sqs';

const sqs = new SQSClient({});

// Send events for one customer in order. Different customers use different
// groups and are processed in parallel.
export async function sendCustomerEvents(queueUrl, customerId, events) {
  const res = await sqs.send(new SendMessageBatchCommand({
    QueueUrl: queueUrl,                          // must end in .fifo
    Entries: events.slice(0, 10).map((e) => ({
      Id: e.eventId,
      MessageBody: JSON.stringify(e),
      MessageGroupId: customerId,                // ordering scope
      MessageDeduplicationId: e.eventId,         // 5-minute dedup window
    })),
  }));
  if (res.Failed?.length) throw new Error(`failed entries: ${JSON.stringify(res.Failed)}`);
  return res.Successful;
}
```

If the consumer fails and the message returns after the visibility timeout, it is redelivered before later messages of the same group, so order is preserved. That same behavior means one poison message blocks its group. See [question 57](#57-a-poison-message-is-blocking-a-fifo-message-group-what-do-you-do).

### 26. How do you write a robust SQS consumer in Node.js? What is long polling?

Short polling (`WaitTimeSeconds=0`) queries a subset of servers and can return empty responses even when messages exist. Long polling (`WaitTimeSeconds` up to 20) waits for a message and queries all servers, so it returns sooner when work arrives and cuts empty receives, which lowers cost. Use 20 seconds by default.

A robust consumer: long-polls, receives up to 10 messages, processes with bounded concurrency, deletes only after success, backs off failed messages through the visibility timeout, relies on a DLQ for exhausted messages, and shuts down gracefully (stop polling, finish in-flight work, then exit). The sample resolves when the `AbortSignal` fires, which cancels the pending long poll.

```js
import {
  SQSClient,
  ReceiveMessageCommand,
  DeleteMessageCommand,
  ChangeMessageVisibilityCommand,
} from '@aws-sdk/client-sqs';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Long-polling consumer. Resolves after the abort signal fires and in-flight work is done.
export async function runConsumer({
  queueUrl,
  handler,                       // async (body, message) => void; throw to fail
  signal,                        // AbortSignal used for graceful shutdown
  client = new SQSClient({}),
  log = console,
}) {
  while (!signal.aborted) {
    let messages;
    try {
      const res = await client.send(
        new ReceiveMessageCommand({
          QueueUrl: queueUrl,
          MaxNumberOfMessages: 10,
          WaitTimeSeconds: 20,        // long polling: fewer empty receives, lower cost
          VisibilityTimeout: 60,      // must exceed worst-case handler time
          MessageSystemAttributeNames: ['ApproximateReceiveCount'],
          MessageAttributeNames: ['All'],
        }),
        { abortSignal: signal },
      );
      messages = res.Messages ?? [];
    } catch (err) {
      if (signal.aborted) break;      // the abort cancelled the in-progress poll
      log.error('receive failed', err);
      await sleep(1000);
      continue;
    }

    // Finish the whole batch before checking the signal again.
    await Promise.all(messages.map(async (message) => {
      try {
        await handler(JSON.parse(message.Body), message);
        await client.send(new DeleteMessageCommand({
          QueueUrl: queueUrl,
          ReceiptHandle: message.ReceiptHandle,
        }));
      } catch (err) {
        log.error('handler failed', message.MessageId, err);
        // Back off by making the message visible again later. The DLQ's
        // maxReceiveCount decides when it stops being retried.
        const receives = Number(message.Attributes?.ApproximateReceiveCount ?? 1);
        await client.send(new ChangeMessageVisibilityCommand({
          QueueUrl: queueUrl,
          ReceiptHandle: message.ReceiptHandle,
          VisibilityTimeout: Math.min(900, 10 * 2 ** receives),
        })).catch(() => {});
      }
    }));
  }
}

// Wiring for a real process:
//   const ac = new AbortController();
//   process.once('SIGTERM', () => ac.abort());
//   process.once('SIGINT', () => ac.abort());
//   await runConsumer({ queueUrl, handler, signal: ac.signal });
```

Details to mention: set the visibility timeout above the worst-case handler time, and for long jobs extend it with `ChangeMessageVisibility` as a heartbeat; handle `ReceiptHandle` expiry (deleting after the timeout fails or removes a message another consumer now holds); run several consumer processes for throughput; and use the same code for any worker, container, or Lambda replacement.

### 27. How does the SQS visibility timeout work, and how do you tune it?

When a consumer receives a message, SQS hides it for the visibility timeout. If the consumer deletes the message in that time, it is gone. If not, the message becomes visible and is delivered again. This is SQS's acknowledgement mechanism.

Too short: messages reappear while still being processed, giving duplicate work. Too long: after a crash the message sits invisible and the retry is late. Set it to a little above the p99 or maximum processing time. For variable jobs, keep the default short and extend it with `ChangeMessageVisibility` while working (heartbeat), up to the 12-hour total maximum. For Lambda consumers, AWS recommends at least six times the function timeout, so retries after throttling or errors do not start while a batch is still running. A failure handler can also set the visibility timeout to a larger value to implement backoff, as the consumer sample does.

### 28. How do SQS DLQs and redrive work?

Attach a redrive policy to the source queue:

```json
{
  "deadLetterTargetArn": "arn:aws:sqs:eu-west-1:123456789012:orders-dlq",
  "maxReceiveCount": 5
}
```

When a message's receive count exceeds `maxReceiveCount`, SQS moves it to the DLQ. Rules:

- A FIFO queue needs a FIFO DLQ, and a standard queue a standard DLQ.
- The DLQ and source must be in the same account and Region.
- The message keeps its original enqueue timestamp, so a DLQ with the same retention as the source can expire messages quickly. Set the DLQ retention longer (14 days).
- Receiving a message increments the count, even if the consumer did not process it. A Lambda consumer throttled several times can push healthy messages to the DLQ, so use a `maxReceiveCount` of at least 5 with Lambda.
- Redrive moves messages back to the source (or another queue) with a message move task, for example:

```bash
aws sqs start-message-move-task \
  --source-arn arn:aws:sqs:eu-west-1:123456789012:orders-dlq \
  --destination-arn arn:aws:sqs:eu-west-1:123456789012:orders \
  --max-number-of-messages-per-second 50
```

Throttle redrive so it does not flood the source, and redrive only after the bug is fixed. Alarm on `ApproximateNumberOfMessagesVisible` of the DLQ. Keep the failure reason by writing it in a message attribute from your consumer before sending to a custom parking queue, if you need more than the automatic move gives.

### 29. How does Lambda scale when it reads from SQS, and how do you control it?

A Lambda event source mapping runs pollers that long-poll the queue and invoke the function with a batch. For standard queues it starts with a small number of concurrent invocations (five) and adds up to 300 more per minute while the queue has messages, up to 1,250 concurrent invocations per mapping, bounded by account concurrency (check current quotas). For FIFO, concurrency is bounded by the number of active message groups.

Controls:

- **Maximum concurrency** on the event source mapping (`ScalingConfig.MaximumConcurrency`, minimum 2, maximum 1,000) caps concurrent invocations for that queue. Use this to protect a database. Excess messages stay in the queue.
- **Reserved concurrency** on the function also caps it, but the pollers keep receiving messages and the throttled invocations count as receives, which can move messages to the DLQ. Prefer maximum concurrency on the mapping.
- **Provisioned mode** lets you set minimum and maximum pollers for faster scale-out and higher ceilings (documented up to 20,000 concurrent executions at launch, with the poller limit raised later, check current quotas). It has an extra cost.
- **Batch size and batching window**: standard queues allow up to 10,000 messages per batch with `MaximumBatchingWindowInSeconds` of up to 300, FIFO is limited to 10. The payload sent to the function is limited to 6 MB.

```yaml
# AWS SAM
Events:
  Orders:
    Type: SQS
    Properties:
      Queue: !GetAtt OrdersQueue.Arn
      BatchSize: 10
      MaximumBatchingWindowInSeconds: 5
      FunctionResponseTypes: [ReportBatchItemFailures]
      ScalingConfig:
        MaximumConcurrency: 20
```

Set the queue visibility timeout to at least six times the function timeout.

### 30. What is partial batch failure reporting for Lambda and SQS?

By default, if the handler throws, the whole batch returns to the queue, so messages that succeeded are processed again. With `ReportBatchItemFailures` enabled on the event source mapping, the function returns the IDs of the messages that failed, and Lambda deletes the rest:

```json
{ "batchItemFailures": [ { "itemIdentifier": "message-id-of-failed-record" } ] }
```

Return an empty list for full success. Returning a malformed response, a null ID, or an ID not in the batch makes Lambda treat the whole batch as failed. For FIFO queues, stop at the first failure and report it plus every later record, otherwise later messages are deleted ahead of the failed one and order breaks:

```js
// Lambda handler for an SQS event source mapping with
// FunctionResponseTypes: ["ReportBatchItemFailures"].
export function createHandler({ processRecord, fifo = false }) {
  return async (event) => {
    const batchItemFailures = [];
    const records = event.Records;

    for (let i = 0; i < records.length; i++) {
      try {
        await processRecord(records[i]);
      } catch (err) {
        console.error('record failed', records[i].messageId, err);
        if (fifo) {
          // Keep order: report the failed record and every record after it,
          // so none of them is deleted ahead of the failed one.
          for (let j = i; j < records.length; j++) {
            batchItemFailures.push({ itemIdentifier: records[j].messageId });
          }
          break;
        }
        batchItemFailures.push({ itemIdentifier: records[i].messageId });
      }
    }
    // Only the listed messages return to the queue. An empty list means success.
    return { batchItemFailures };
  };
}
```

Process records inside the handler with bounded concurrency for standard queues, make the work idempotent, and catch errors per record. Also see the same option for Kinesis and DynamoDB Streams event source mappings, where the identifier is the record's sequence number.

### 31. What are SNS topics, and how do standard and FIFO topics differ?

SNS is a pub/sub service: publishers send to a topic and SNS delivers a copy to each subscription (SQS, Lambda, HTTP(S), Firehose, email, SMS, mobile push).

| | Standard topic | FIFO topic |
|---|---|---|
| Delivery | At least once | Ordered per message group, deduplicated within 5 minutes |
| Ordering | Best effort | Per `MessageGroupId` |
| Throughput | Very high, per-Region quotas | 3,000 messages/s or 10 MB/s per topic, 300/s per group (check current quotas) |
| Subscribers | All protocols | SQS queues (FIFO and standard), Lambda, Firehose (check current support) |
| Topic names | any | end in `.fifo` |
| Archive and replay | No | Yes |

Message size defaults to 256 KiB per publish, and a topic attribute (`MaximumMessageSize`) raises it up to 1 MiB (check current quotas and which endpoints support large messages). Failed deliveries to SQS and Lambda are retried by SNS. HTTP(S) endpoints follow a delivery policy. Each subscription can have its own redrive policy that sends undeliverable messages to an SQS DLQ.

```js
import { SNSClient, PublishCommand, SubscribeCommand } from '@aws-sdk/client-sns';

const sns = new SNSClient({});

export function publishOrderEvent(topicArn, order) {
  return sns.send(new PublishCommand({
    TopicArn: topicArn,
    Message: JSON.stringify({ orderId: order.id, total: order.total }),
    MessageAttributes: {
      eventType: { DataType: 'String', StringValue: 'OrderPlaced' },
      region:    { DataType: 'String', StringValue: order.region },
      total:     { DataType: 'Number', StringValue: String(order.total) },
    },
  }));
}

// Subscribe a queue that only wants large EU orders.
export function subscribeQueue(topicArn, queueArn) {
  return sns.send(new SubscribeCommand({
    TopicArn: topicArn,
    Protocol: 'sqs',
    Endpoint: queueArn,
    ReturnSubscriptionArn: true,
    Attributes: {
      RawMessageDelivery: 'true',                // no SNS envelope around the body
      FilterPolicyScope: 'MessageAttributes',
      FilterPolicy: JSON.stringify({
        eventType: ['OrderPlaced'],
        region: ['eu-west-1', 'eu-central-1'],
        total: [{ numeric: ['>=', 100] }],
      }),
    },
  }));
}

// FIFO topic: group id preserves order per customer, dedup id drops publisher retries.
export function publishFifo(topicArn, event) {
  return sns.send(new PublishCommand({
    TopicArn: topicArn,                          // must end in .fifo
    Message: JSON.stringify(event),
    MessageGroupId: event.customerId,
    MessageDeduplicationId: event.eventId,
  }));
}
```

### 32. How do SNS filter policies work?

A subscription can carry a filter policy so it receives only matching messages, and SNS drops the rest before delivery. This moves routing out of the consumer and avoids paying to deliver, invoke, and discard. By default the policy matches message attributes. With `FilterPolicyScope=MessageBody` it matches fields inside a JSON body. Operators include exact match, prefix, suffix, `anything-but`, numeric ranges, `exists`, and `$or` across fields. Multiple fields are ANDed and multiple values per field are ORed.

```json
{
  "eventType": ["OrderPlaced"],
  "region": [{ "prefix": "eu-" }],
  "total": [{ "numeric": [">=", 100] }]
}
```

Test the policy: a message that matches no subscription is silently dropped, and a typo in an attribute name is a common cause of "my queue gets nothing". Publishers must set attributes the policy refers to. Limits apply to policy complexity and the number of policies per topic or account (check current quotas). EventBridge rules give richer patterns when you need them.

### 33. What is SNS to SQS fan-out, and why use raw message delivery?

One SNS topic with one SQS queue per consumer service. The publisher sends once. Each consumer gets a durable copy in its own queue, with its own retry, DLQ, scaling, and backlog. This gives pub/sub with queue-grade reliability, and a slow or failing consumer does not affect others. Add a filter policy per subscription so each queue receives only the events it needs.

Setup points:

- The queue's access policy must allow `sns.amazonaws.com` to `sqs:SendMessage`, restricted to the topic with `aws:SourceArn`:

```json
{
  "Effect": "Allow",
  "Principal": { "Service": "sns.amazonaws.com" },
  "Action": "sqs:SendMessage",
  "Resource": "arn:aws:sqs:eu-west-1:123456789012:billing-queue",
  "Condition": { "ArnEquals": { "aws:SourceArn": "arn:aws:sns:eu-west-1:123456789012:orders" } }
}
```

- By default SNS wraps the payload in a JSON envelope (`Type`, `MessageId`, `Message` as a string, `Timestamp`, `Signature`). With `RawMessageDelivery=true` the SQS body is your original payload and message attributes map to SQS message attributes. Raw delivery removes a parse step and a layer of escaping, but the envelope's `TopicArn` and SNS `MessageId` are lost, so put your own event ID and type in the payload or attributes.
- If the topic or queue is encrypted with a customer managed KMS key, the key policy must allow SNS to use it ([question 38](#38-how-do-you-secure-sqs-and-sns-iam-kms-cross-account)).
- Duplicates are still possible, since SNS delivery is at least once.

### 34. What is EventBridge, and what are buses, rules, pipes, and schedules?

EventBridge is a serverless event router.

- **Event bus**: receives events. Every account has a default bus (AWS service events), and you can create custom buses and receive partner SaaS events.
- **Rules**: match events with JSON patterns (content filtering on any field, prefix, numeric, `exists`, `anything-but`) and route to up to five targets per rule (Lambda, SQS, SNS, Step Functions, API destinations, another bus, and many more). Each target can have a retry policy and a DLQ.
- **Pipes**: point-to-point integration from a source (SQS, Kinesis, DynamoDB Streams, MSK, Kafka, MQ) through optional filtering and enrichment (Lambda, API Gateway, Step Functions) to a target. It replaces glue Lambdas.
- **Scheduler**: one-time or recurring invocations at scale, with time zones and flexible windows. It replaces cron rules and long delays beyond the SQS 15-minute limit.
- **Archive and replay**: store events from a bus and replay a time range to it.
- **Schema registry and discovery**: stores event schemas and generates code bindings.

Characteristics: at-least-once delivery, no ordering guarantee, per-event cost, and per-account throughput quotas that you can raise (check current quotas). Cross-account and cross-Region delivery works by targeting another bus with a resource policy. EventBridge fits event routing between many producers and consumers with low volume per event. It is not a high-throughput stream. Do not use it for 100,000 events per second of telemetry.

Against SNS: SNS is cheaper per message and faster, EventBridge is richer (content filtering, many target types, archive and replay, schema discovery, transformation) and costs more per event. A common layout is services publishing domain events to EventBridge, rules routing to one SQS queue per consumer (not straight to Lambda), and Lambda reading the queue for buffering and DLQs. [question 60](#60-how-do-you-choose-between-sqs-sns-eventbridge-kinesis-and-kafka) compares all the options.

### 35. How does Kinesis Data Streams work? What are shards and enhanced fan-out?

A stream is divided into shards. Each shard accepts writes up to 1 MB/s or 1,000 records/s and supports reads up to 2 MB/s shared by all consumers, with five read calls per second. The partition key is hashed (MD5) to select a shard, and records within a shard are strictly ordered. Retention is 24 hours by default and extendable up to 365 days. Records can be up to 10 MiB since October 2025, with throttling that bursts above the sustained rate (check current quotas).

Capacity modes: provisioned (you pick the shard count and resize) and on-demand (automatic scaling, billed per data volume). A hot partition key overloads one shard (`WriteProvisionedThroughputExceeded`), so choose a high-cardinality key or add a random suffix when order is not needed.

**Shared (polling) consumers** split the 2 MB/s per shard, so several consumers slow each other. **Enhanced fan-out** gives each registered consumer a dedicated 2 MB/s per shard, pushed over HTTP/2 (`SubscribeToShard`), with lower latency (around 70 ms), at extra cost. Use it with more than two or three consumers on one stream or when latency matters.

Consumers: the Kinesis Client Library (KCL) handles shard leasing and checkpoints (in DynamoDB), and Lambda polls shards with a parallelization factor of up to 10 batches per shard (ordering is kept per partition key). For Lambda on Kinesis or DynamoDB Streams, a failing batch blocks its shard until success or record expiry, so enable `BisectBatchOnFunctionError`, `MaximumRetryAttempts`, `ReportBatchItemFailures`, and an on-failure destination.

### 36. What are DynamoDB Streams, and how do you use them for events?

DynamoDB Streams is an ordered log of item changes per table, retained for 24 hours. Each record carries the key and, depending on the view type, `NEW_IMAGE`, `OLD_IMAGE`, `NEW_AND_OLD_IMAGES`, or `KEYS_ONLY`. Order is guaranteed per item (per key), not across items. Lambda reads shards through an event source mapping with filtering and batch failure reporting. TTL deletions appear in the stream.

Uses: the outbox relay (the write and an outbox item commit in one `TransactWriteItems`, and the stream publishes to SNS/EventBridge, see [question 18](#18-how-do-you-publish-events-reliably-from-a-database-transaction-and-where-do-event-sourcing-and-cqrs-fit)), keeping a search index or cache current, audit trails, and cross-Region copies. Limits: 24-hour retention and a small number of concurrent readers per shard (check current quotas). Kinesis Data Streams for DynamoDB is the alternative when you need longer retention, more consumers, or enhanced fan-out. Streams are at-least-once, so consumers are idempotent. EventBridge Pipes can connect the stream to a target without code.

### 37. Where does "exactly once" on AWS break down?

- **SQS standard**: at least once. Duplicates are documented behavior.
- **SQS FIFO**: exactly-once means the broker accepts one copy of a send within 5 minutes and does not deliver a message while earlier ones in the group are in flight. A consumer that processes and then fails before `DeleteMessage` sees the message again. The dedup window is also finite.
- **SNS, EventBridge**: at least once.
- **Lambda**: retries on error and asynchronous invokes can run a function more than once. A timeout after the side effect repeats the effect.
- **Kinesis, DynamoDB Streams**: a failed or restarted consumer re-reads from its checkpoint.
- **Step Functions**: a Standard workflow execution runs once, and an execution name is unique among open and recent executions, which gives dedup at start. Task states such as Lambda invocations can still run more than once after a retry. Express workflows are at least once (asynchronous) or at most once (synchronous).

So "exactly once" on AWS is: dedup at publish where available, plus an idempotent consumer, as in [question 17](#17-how-do-you-build-an-idempotent-consumer-and-deduplicate-messages). Lambda Powertools for TypeScript offers an idempotency utility backed by DynamoDB that implements the same pattern.

### 38. How do you secure SQS and SNS (IAM, KMS, cross-account)?

- **IAM**: give producers `sqs:SendMessage` or `sns:Publish` on specific ARNs and consumers `sqs:ReceiveMessage`, `sqs:DeleteMessage`, `sqs:ChangeMessageVisibility`, `sqs:GetQueueAttributes`. Do not use `*` resources. Use a role per service.
- **Resource policies**: queue and topic policies control cross-account and service access (SNS to SQS, S3 to SQS, EventBridge to SQS). Always add `aws:SourceArn` or `aws:SourceAccount` conditions to avoid the confused deputy problem.
- **Encryption at rest**: SQS has SSE-SQS (default for new queues, no key management) and SSE-KMS. SNS supports SSE with KMS. With a customer managed key, producers need `kms:GenerateDataKey` and `kms:Decrypt`, and a service that writes into an encrypted queue (SNS, EventBridge, S3) needs permission in the key policy. The AWS managed key (`alias/aws/sqs`) cannot grant those service principals or other accounts, so use a customer managed key for SNS-to-SQS with encryption and for cross-account use. The data key reuse period (1 minute to 24 hours) reduces KMS calls and cost.
- **In transit**: TLS only (`aws:SecureTransport` condition). Use VPC interface endpoints for private networks.
- **Cross-account**: either the queue policy names the other account's role as principal (the caller also needs IAM permission), or an SNS topic grants `sns:Subscribe` to the other account, or an EventBridge bus policy accepts events from the other account, then rules route inside the account. Subscribing a queue to a topic across accounts needs both the topic and queue policies.
- **Data**: do not put secrets or unencrypted personal data in messages. Use a claim check with S3 and tight bucket policy for sensitive payloads.

### 39. What is the cost model of SQS, SNS, EventBridge, and Kinesis?

Prices vary by Region and change, so verify on the pricing pages. The structure is stable:

| Service | Unit billed | Cost levers |
|---|---|---|
| SQS | Requests (every send, receive, delete, and so on). A request covers up to 64 KB of payload, so larger payloads count as several. FIFO costs slightly more per request. A monthly free tier exists | Batch up to 10, use long polling, avoid empty receives, delete in batches, avoid many consumers polling one quiet queue, KMS calls if SSE-KMS |
| SNS | Publishes, plus deliveries by protocol. Delivery to SQS and Lambda has no per-delivery fee, HTTP, SMS, email, and mobile push cost extra | Filter policies, batch publish |
| EventBridge | Custom events published (per million, 64 KB chunks), plus archive, replay, pipes, and scheduler invocations | Publish fewer, larger events, filter early |
| Kinesis provisioned | Shard-hours plus PUT payload units (25 KB), enhanced fan-out per consumer-shard hour and data | Right-size shards, aggregate records with KPL |
| Kinesis on-demand | Stream-hours plus data in and out | Good for spiky or unknown load, costly for steady high volume |
| Lambda consumers | Invocations and duration | Larger batches and batching window reduce invocations |

Rule of thumb: for steady high volume of simple messages, SQS and SNS are the cheapest, and EventBridge costs the most per message. A polling consumer on an empty queue with short polling can generate millions of billable requests per month, which long polling fixes.

### 40. Which serverless messaging patterns should you know?

- **Queue-based load leveling**: API Gateway or Lambda writes to SQS, workers drain at a controlled rate (maximum concurrency) so a database is not overwhelmed by a burst. The API returns `202`.
- **SNS to SQS fan-out**: see [question 33](#33-what-is-sns-to-sqs-fan-out-and-why-use-raw-message-delivery).
- **Scatter-gather**: a coordinator publishes a request to many workers (SNS or parallel Step Functions `Map`) and aggregates replies by correlation ID in DynamoDB, with a timeout for stragglers. Step Functions' parallel and distributed map states do this with less custom code.
- **Claim check with S3**: store the large payload in S3, put the key in the message. See [question 12](#12-how-do-you-handle-large-messages-what-is-the-claim-check-pattern). An S3 event notification can also feed SQS directly.
- **Idempotent consumer with DynamoDB conditional writes**: see [question 17](#17-how-do-you-build-an-idempotent-consumer-and-deduplicate-messages).
- **DLQ plus redrive** for operations. **Circuit breaker** by disabling the event source mapping or lowering maximum concurrency when a downstream is down.
- **Saga with Step Functions**: orchestrate steps and compensation. See [Saga Pattern](../design-patterns/README.md#33-saga-pattern).
- **Transactional outbox with DynamoDB Streams**: see [question 18](#18-how-do-you-publish-events-reliably-from-a-database-transaction-and-where-do-event-sourcing-and-cqrs-fit).

---


## Advanced Level: Kafka and RabbitMQ

### 41. How is Apache Kafka architected?

Kafka is a distributed, partitioned, replicated commit log.

- **Broker**: a server that stores partitions and serves clients. A cluster has several.
- **Topic**: a named log, split into **partitions**. Each partition is an ordered, append-only sequence of records with increasing offsets. A record is key, value, headers, and timestamp.
- **Replication**: each partition has a replication factor (typically 3). One replica is the leader and serves reads and writes, and the others follow.
- **Producers** append to partition leaders. **Consumers** pull records and track their own offsets, stored in the internal `__consumer_offsets` topic.
- **Consumer groups**: partitions of a topic are divided among the group's members, so each partition is read by one member of a group. Different groups read independently.
- **Retention**: records are kept by time (default 7 days) or size, or compacted by key, regardless of whether they were consumed.
- **Controller and metadata**: ZooKeeper held cluster metadata in older versions. KRaft mode replaces it with a Raft quorum of controllers inside Kafka. ZooKeeper support was removed in Kafka 4.0, so new clusters use KRaft.

Throughput comes from sequential disk writes, the OS page cache, batching, zero-copy transfer, and partition parallelism. The partition is the unit of ordering, parallelism, and replication.

### 42. What are ISR, leader election, and `min.insync.replicas`?

The in-sync replica set (ISR) is the leader plus the followers that are caught up (within `replica.lag.time.max.ms`). A write is committed when all ISR members have it, and only committed records are visible to consumers. If the leader fails, the controller elects a new leader from the ISR, so no committed data is lost.

Durability settings work together:

| Setting | Recommended for durability |
|---|---|
| `replication.factor` | 3 |
| `min.insync.replicas` | 2 |
| Producer `acks` | `all` |
| `unclean.leader.election.enable` | `false` |

With these, a write succeeds only if at least two replicas have it, and the cluster tolerates one broker failure with no data loss. If fewer than two replicas are in sync, producers get `NotEnoughReplicas` errors: the cluster chooses consistency over availability. Allowing unclean leader election (a non-ISR replica becomes leader) restores availability but can lose committed records. Spread replicas across racks or availability zones with `broker.rack`.

### 43. How do Kafka producers work? Explain acks, idempotence, batching, and compression.

Producers batch records per partition and send them to the partition leader.

- **`acks`**: `0` does not wait (can lose data), `1` waits for the leader only (loses data if the leader dies before replication), `all` waits for the ISR (with `min.insync.replicas`). Use `all` for important data.
- **Idempotent producer** (`enable.idempotence=true`, the default in recent Java clients): the broker deduplicates retries using a producer ID and per-partition sequence numbers, so a retried batch is not written twice and order within a partition is kept. It covers one producer session and one partition, not duplicates your application creates.
- **Batching**: `linger.ms` (wait to fill a batch) and `batch.size` raise throughput at the cost of a little latency.
- **Compression**: `compression.type` of `lz4`, `zstd`, `snappy`, or `gzip` compresses whole batches. `zstd` and `lz4` are usual choices.
- **Retries and timeouts**: `delivery.timeout.ms` bounds total send time. Use `max.in.flight.requests.per.connection` of 5 or less with idempotence to keep order.
- **Key and partitioner**: a keyed record goes to `hash(key) % partitions`. Without a key, the sticky partitioner fills one partition batch at a time.

See the KafkaJS sketch in [question 51](#51-how-do-you-use-kafka-from-nodejs).

### 44. How do Kafka consumer groups, offsets, rebalancing, and commit strategies work?

Members of a consumer group share the topic's partitions. A partition is assigned to one member of a group at a time, so parallelism is capped by the partition count (extra consumers sit idle). The group's committed offset per partition is the position to resume from.

**Rebalancing** reassigns partitions when members join, leave, or time out (`session.timeout.ms`, or no `poll` within `max.poll.interval.ms`). The classic eager protocol stops all consumers during a rebalance. Mitigations: the cooperative sticky assignor (incremental rebalances), static membership (`group.instance.id`) so restarts do not trigger rebalances, shorter and bounded processing per poll, and the newer consumer group protocol (KIP-848, available in Kafka 4.0, check client support). Slow handlers that exceed `max.poll.interval.ms` cause a rebalance storm and duplicate processing.

**Commit strategies**:

| Strategy | Behavior | Risk |
|---|---|---|
| Auto commit (`enable.auto.commit`) | Commits on a timer | Can commit offsets before processing finishes (loss), or after (duplicates). Fine for tolerant workloads |
| Manual commit after processing | Commit the offset of the last processed record plus one | At-least-once. Use batched commits for speed |
| Manual commit before processing | Commit first | At-most-once |
| Transactional (read-process-write) | Offsets commit with produced records | Exactly-once within Kafka ([question 45](#45-how-does-kafka-exactly-once-semantics-work-and-what-are-its-limits)) |

Commit the next offset to read (last processed plus one). Kafka has no per-message ack: one failed record cannot be skipped without moving past it, so implement a retry topic with backoff and a dead-letter topic, and keep the main partition flowing. `auto.offset.reset` (`earliest` or `latest`) only applies when the group has no committed offset or the offset is out of range.

### 45. How does Kafka exactly-once semantics work, and what are its limits?

Three parts:

1. **Idempotent producer**: no duplicates from producer retries ([question 43](#43-how-do-kafka-producers-work-explain-acks-idempotence-batching-and-compression)).
2. **Transactions**: a producer with a `transactional.id` writes to several partitions and topics atomically and can include the consumed offsets in the same transaction (`sendOffsetsToTransaction`). Either all writes and the offset commit become visible, or none do. The `transactional.id` fences zombie instances.
3. **Consumers with `isolation.level=read_committed`** see only committed transactional records.

This gives exactly-once for the consume-transform-produce loop where input and output are both Kafka. Kafka Streams enables it with `processing.guarantee=exactly_once_v2`. Limits: it does not cover side effects outside Kafka (database writes, HTTP calls, emails), where you still need idempotent writes or a transactional outbox/inbox. Transactions add latency and coordinator load. Consumers reading with `read_uncommitted` (the default) see aborted records. For a database sink, the usual answer is at-least-once plus an idempotent upsert keyed by topic, partition, and offset (or a business key).

### 46. What are log retention and log compaction in Kafka?

**Retention** (`cleanup.policy=delete`) removes old segments by age (`retention.ms`) or size (`retention.bytes`). Consumers that fall behind past retention lose the data (offset out of range). Tiered storage moves old segments to object storage for cheaper long retention (check availability in your Kafka distribution).

**Compaction** (`cleanup.policy=compact`) keeps at least the latest record for each key and removes older ones in the background. A record with a key and a null value (a tombstone) marks deletion, and is removed after `delete.retention.ms`. The latest-per-key log works as a changelog for a table: restore a cache or state store by reading the topic from the start. Compaction does not run on the active segment and ordering of kept records is preserved. It is not a guarantee that no duplicates remain at read time. Set `cleanup.policy=compact,delete` for both.

Use compaction for state topics (customer profiles, config, Kafka Streams changelogs, `__consumer_offsets`), and time retention for event streams.

### 47. How do you design partition keys and choose a partition count?

The key decides ordering scope and load spread. Choose the entity whose events must stay ordered (account ID, order ID). Problems:

- **Hot keys**: one very active key overloads a partition. Remedies: a composite key such as `tenant:shard-n` when strict order across the whole tenant is not needed, or a separate topic for the big tenant.
- **Skew**: a low-cardinality key (country) gives uneven partitions.
- **Changing the partition count**: adding partitions changes `hash(key) % n`, so a key may move partitions and per-key order is broken across the change. Partitions cannot be reduced. Plan the count up front, and for a change create a new topic and migrate.

Sizing: partitions should be at least the larger of (target throughput / throughput one partition sustains on the producer side) and (target throughput / throughput one consumer sustains), and at least the maximum number of parallel consumers you want. Too many partitions add open file handles, longer leader elections and rebalances, and memory use. A few dozen per topic is common, and thousands per broker is a warning sign (check guidance for your Kafka version). The same partition-key thinking applies to Kinesis shards and SQS FIFO group IDs.

### 48. How do you tune Kafka throughput and monitor lag?

Producer: raise `linger.ms` (5 to 20 ms) and `batch.size`, enable compression, use `acks=all` with enough partitions rather than lowering `acks`, and avoid synchronous sends for each record. Consumer: raise `fetch.min.bytes` and `max.poll.records` within `max.poll.interval.ms`, process in parallel per partition only when order allows, and add consumers up to the partition count. Broker: fast disks, enough page cache, network bandwidth, and balanced partition leaders.

Monitor:

- **Consumer lag** = log end offset minus committed offset, per partition. `kafka-consumer-groups.sh --describe --group <g>` shows it. Burrow, Kafka Exporter with Prometheus, Confluent Control Center, and MSK's `MaxOffsetLag` and `EstimatedMaxTimeLag` metrics are common sources. Alert on growing lag and on time lag, since a stable lag number may be normal at high volume.
- Under-replicated partitions, offline partitions, ISR shrink rate, request latency, disk usage, and rebalance frequency.

Lag that grows on one partition points to a hot key or a stuck message. Lag that grows on all partitions points to slow consumers or too few of them.

### 49. What are Kafka Connect, Kafka Streams, ksqlDB, and the Schema Registry?

- **Kafka Connect**: a framework to move data in and out of Kafka with configuration only. Source connectors (Debezium CDC from PostgreSQL, MySQL, MongoDB) and sink connectors (S3, Elasticsearch, JDBC). It handles offsets, scaling, and retries. Single message transforms do small changes. This is the standard way to implement an outbox relay with Debezium.
- **Kafka Streams**: a Java library (not a cluster) for stateful stream processing: filters, joins, windowed aggregations, with local state stores backed by changelog topics and optional exactly-once. It runs inside your application. There is no first-party Node.js equivalent, so a Node team often uses Java services or a managed Flink or ksqlDB for this.
- **ksqlDB**: a SQL layer over Kafka Streams, run as a separate server, for continuous queries and materialized views.
- **Schema Registry**: stores Avro, Protobuf, and JSON Schema versions, enforces compatibility, and lets messages carry a small schema ID instead of the schema ([question 19](#19-how-do-you-evolve-message-schemas-safely)).

On AWS: MSK Connect runs Connect, and the AWS Glue Schema Registry is an alternative registry.

### 50. How do Kafka, RabbitMQ, SQS, and Pulsar compare?

| | Kafka | RabbitMQ | SQS | Pulsar |
|---|---|---|---|---|
| Model | Partitioned log | Broker with exchanges and queues (plus streams) | Managed queue | Log with queue-style subscriptions |
| Consumption | Pull, offset-based, replayable | Push with prefetch, ack removes message | Pull, delete after processing | Push or pull, subscription cursors, replay |
| Ordering | Per partition | Per queue (single consumer) | FIFO per group, standard none | Per partition, or per key (Key_Shared) |
| Routing | Topic and key only | Rich: direct, topic, fanout, headers | None (use SNS or EventBridge) | Topics, subscription types |
| Throughput | Very high (millions of records/s per cluster) | Moderate (tens of thousands/s per node) | Very high, managed | Very high |
| Retention | Time or size, replay | Until acked (streams keep a log) | Up to 14 days | Time, size, tiered storage |
| Per-message features | None (no per-message ack, delay, priority) | TTL, priority, DLX, per-message ack | Delay, visibility timeout, DLQ | Ack, negative ack, delay, DLQ |
| Operations | Heavy to self-host (or use MSK, Confluent) | Moderate | None | Heavy to self-host (BookKeeper), managed options exist |
| Typical use | Event streaming, CDC, analytics, event sourcing, very high volume | Task queues, complex routing, RPC, low latency | Decoupling and buffering on AWS | Multi-tenant streaming and queuing, geo-replication |

Choose Kafka when you need replay, high throughput, many independent consumers, or stream processing. Choose RabbitMQ for flexible routing and per-message semantics at moderate scale. Choose SQS when you are on AWS and want no operations. Kafka's share groups (KIP-932) add queue-like consumption, so check the current release status before treating "Kafka has no queue semantics" as true.

### 51. How do you use Kafka from Node.js?

Common clients: KafkaJS (pure JavaScript, simple API), and Confluent's JavaScript client `@confluentinc/kafka-javascript` (built on librdkafka, with a KafkaJS-compatible API and better performance). KafkaJS has had slow release activity, so check its current maintenance status and consider the Confluent client for new work. The sketch below uses KafkaJS: an idempotent producer with `acks: -1` and a key for ordering, and a consumer that commits manually after processing.

```js
import { Kafka, CompressionTypes, logLevel } from 'kafkajs';

const kafka = new Kafka({ clientId: 'orders-service', brokers: ['localhost:9092'], logLevel: logLevel.WARN });

export async function runProducer() {
  const producer = kafka.producer({ idempotent: true, maxInFlightRequests: 1 });
  await producer.connect();
  await producer.send({
    topic: 'orders',
    acks: -1,                                    // all in-sync replicas
    compression: CompressionTypes.GZIP,
    messages: [{ key: 'customer-42', value: JSON.stringify({ orderId: 'o-1' }) }], // same key, same partition
  });
  return producer;
}

export async function runConsumer(handle) {
  const consumer = kafka.consumer({ groupId: 'billing' });
  await consumer.connect();
  await consumer.subscribe({ topics: ['orders'], fromBeginning: false });
  await consumer.run({
    autoCommit: false,                           // commit only after the work is done
    eachMessage: async ({ topic, partition, message }) => {
      await handle(JSON.parse(message.value.toString()));
      await consumer.commitOffsets([
        { topic, partition, offset: (BigInt(message.offset) + 1n).toString() }, // next offset to read
      ]);
    },
  });
  return consumer;
}
```

Notes: keep processing time per message below `max.poll.interval.ms` (KafkaJS has `heartbeat()` inside the handler for long jobs), handle `SIGTERM` with `consumer.disconnect()` so the group rebalances quickly, and send failed messages to a retry or dead-letter topic rather than throwing, since an uncaught error makes KafkaJS retry the same offset and eventually restart the consumer. In tests, use Testcontainers or a Redpanda container, or an in-memory fake of your own producer interface.

### 52. What are the RabbitMQ exchange types, queues, and bindings?

Producers publish to an **exchange**, not directly to a queue. The exchange routes to **queues** according to **bindings**.

| Exchange | Routing |
|---|---|
| Direct | Exact match of routing key to binding key |
| Topic | Pattern match on dot-separated keys: `*` is one word, `#` is zero or more (`order.*.created`) |
| Fanout | Copy to every bound queue, ignoring the key |
| Headers | Match on message headers instead of the key |
| Default | A nameless direct exchange that routes to the queue named by the key |

Consumers read from queues. Queue types: **classic** (single node, no replication in RabbitMQ 4.x, since mirroring was removed), **quorum** (Raft-replicated, the recommended replicated queue), and **streams** (replicated append-only log with non-destructive, offset-based reads, for replay and high fan-out). Queues can be durable, exclusive, or auto-delete. Messages must be marked persistent and queues durable to survive a restart.

Compared with Kafka: RabbitMQ pushes to consumers, deletes on ack, routes richly, and supports per-message TTL, priority, and acks. It scales per queue rather than by partition, and has no built-in replay except in streams. RabbitMQ 4 also supports AMQP 1.0 natively.

### 53. How do you make RabbitMQ consumption reliable?

- **Publisher confirms**: the broker confirms a message was accepted (and persisted or replicated for quorum queues). Without them, a publish can be lost silently. Add the `mandatory` flag to detect unroutable messages.
- **Consumer acks**: manual ack after processing. `nack` or `reject` with `requeue` returns it, and `requeue=false` sends it to the dead-letter exchange.
- **Prefetch** (`basic.qos`): limits unacked messages per consumer. Too high gives uneven work and memory growth, `1` gives fairness but low throughput. Start with 10 to 50 and tune.
- **Dead-letter exchange (DLX)**: set `x-dead-letter-exchange` on a queue. Messages that are rejected, expire, or exceed a queue length limit go there. Quorum queues add `x-delivery-limit` to stop poison messages looping. Retry with delay: dead-letter into a TTL queue that dead-letters back to the main queue.
- **TTL**: per queue (`x-message-ttl`) or per message (`expiration`). Expiry is evaluated at the head of the queue, so a message with a short TTL behind a long one may not expire on time in classic queues.
- **Quorum queues** over classic for anything that must not be lost: replicated across nodes, safe on node failure, with a delivery limit. Use streams for replay and very high fan-out.
- **Idempotent consumers** are still needed, since redelivery after a connection loss is at least once.

---

## Advanced Level: Scenarios

### 54. Messages are being processed twice. How do you investigate and fix it?

1. **Confirm it is duplication.** Compare message IDs in logs. Are they the same broker message (redelivery) or two different messages with the same business ID (the producer sent twice)?
2. **Find the cause.** Redelivery causes: the visibility timeout is shorter than processing time, a consumer crashed or was throttled after doing the work, `ReceiveCount` above 1, Lambda timed out, a Kafka rebalance reassigned a partition before the offset was committed, a RabbitMQ connection dropped before the ack, or the batch failed as a whole although most records succeeded (no partial batch response). Producer-side causes: client retries after a timeout, a retried HTTP request that created two events, an outbox relay that republishes after a crash, or SNS redelivery.
3. **Fix the root cause where cheap.** Raise the visibility timeout (or heartbeat it), enable `ReportBatchItemFailures`, shorten work per poll, use cooperative rebalancing.
4. **Make the consumer idempotent** regardless. Use a dedup table with a conditional write ([question 17](#17-how-do-you-build-an-idempotent-consumer-and-deduplicate-messages)) or naturally idempotent operations, and pass an idempotency key to external APIs (payments, email).
5. **Add observability**: log message ID, receive count, and a business ID, and graph the duplicate rate.

Do not promise "exactly once" as the fix. State that duplicates are expected in at-least-once systems and are handled by design.

### 55. The queue backlog keeps growing. What do you do?

Start from the metrics: arrival rate, drain rate, age of oldest message, in-flight count, errors, and DLQ depth.

- **Consumers failing?** High receive counts with errors mean messages are being retried and not draining. Fix or park the poison messages (check the DLQ and `maxReceiveCount`).
- **Consumers slow?** Profile the handler. A slow dependency (database, third-party API) often limits it. Fix the bottleneck, add caching, batch writes, or raise concurrency only if the dependency can take it.
- **Not enough consumers?** Scale out (more processes, higher Lambda maximum concurrency, more pollers or provisioned mode). On FIFO, parallelism is the number of active groups. On Kafka, it is the partition count.
- **Throttled?** Lambda throttles (reserved concurrency, account limit), a downstream rate limit, or database connection exhaustion. Use maximum concurrency on the event source mapping and RDS Proxy.
- **Visibility timeout too short?** Messages reappear while being processed, doubling the load.
- **Producer surge?** A burst is fine if the age of oldest message recovers. A sustained rate above capacity needs more capacity or load shedding and producer-side limits.

Short-term, scale consumers and drain. Long-term, autoscale on backlog per consumer (queue depth divided by drain rate gives expected wait) and alarm on age of oldest message against your latency objective.

### 56. Order is needed per customer, but you need high throughput. What do you do?

Order is only needed within a customer, so partition by customer.

- **SQS FIFO**: `MessageGroupId=customerId`. Throughput scales with the number of active customers. Use high-throughput mode with per-group scope. A very busy customer is limited by the per-group rate.
- **Kafka or Kinesis**: key by `customerId`, so one customer maps to one partition or shard. Handle hot customers by monitoring skew.
- **Standard SQS or SNS with sequence numbers**: put a per-customer version in each event. The consumer applies an event only if the version is next, parks early arrivals briefly, and discards stale events. This tolerates reordering and duplicates, and is the robust choice when order across retries matters.

Also address retries: a retried older message must not overwrite newer state, so use optimistic concurrency (a version condition in the write). In Node, process messages of one key sequentially, for example by queueing per key inside the consumer if you read a batch that mixes keys.

### 57. A poison message is blocking a FIFO message group. What do you do?

In SQS FIFO, while a message is failing, later messages in the same group wait, because delivering them would break order. The failed message becomes visible again after the visibility timeout, fails again, and the group stalls until `maxReceiveCount` moves it to the DLQ. Other groups keep flowing.

Actions now: find the stuck group from the age of oldest message and the receive count, inspect the message, then either fix the consumer and let it pass, or move it out (delete it after saving a copy, or let it reach the DLQ). Messages that go to a FIFO DLQ keep their group, so redrive preserves it.

Prevent it:

- Set a low `maxReceiveCount` (3 to 5) and a short visibility timeout so a poison message leaves fast.
- Validate input at the front of the consumer and classify errors: permanent (bad payload) errors should not retry. Send them straight to a parking queue and delete the original, accepting that the order guarantee has a gap, or stop the group deliberately for data that must not skip.
- Use `ReportBatchItemFailures` with the FIFO pattern from [question 30](#30-what-is-partial-batch-failure-reporting-for-lambda-and-sqs), so earlier valid messages are deleted and only the failed one and its successors return.
- Alarm on DLQ depth and age of oldest message.

The trade-off is explicit: strict order means a bad message blocks its entity until a human or a rule decides. If skipping is acceptable, order is probably not strict, and a standard queue with versioning is simpler.

### 58. Design a notification system (email, SMS, push) with SNS, SQS, and Lambda.

Requirements to clarify: volume, channels, priorities (a password reset beats a newsletter), user preferences, rate limits per provider, delivery tracking, and idempotency.

Design:

1. Services publish a `NotificationRequested` event (type, user ID, template ID, parameters, idempotency key, priority) to an SNS topic, or an API accepts it and writes to SQS.
2. The topic fans out with filter policies on `channel` and `priority` to one SQS queue per channel (email, SMS, push), each with its own DLQ. Separate queues per priority stop bulk mail from delaying urgent messages.
3. A Lambda per queue (batch, `ReportBatchItemFailures`, maximum concurrency tuned to the provider's rate limit) loads the user's preferences and template, renders the message, and calls the provider (SES, a SMS gateway, FCM or APNs).
4. Idempotency: a DynamoDB conditional write keyed by the idempotency key, so a redelivery does not send a second email ([question 17](#17-how-do-you-build-an-idempotent-consumer-and-deduplicate-messages)).
5. Provider failures: retry with backoff and jitter ([question 9](#9-how-should-retries-work-what-are-exponential-backoff-and-jitter)). A permanent failure (invalid address) goes to a status table, not the retry loop. A provider outage triggers lowering concurrency, and the queue buffers the backlog.
6. Tracking: write status (queued, sent, delivered, failed) to DynamoDB and consume provider webhooks. Expose it to clients over SSE or an API.
7. Scale and cost: SQS handles bursts (load leveling), long polling and batching keep cost down, scheduled and delayed notifications use EventBridge Scheduler, and the DLQ with redrive handles incidents. Add rate limiting per user to avoid spam.

### 59. Design an order processing pipeline with SNS, SQS, and Lambda.

Flow: the API (Node.js on ECS or Lambda) validates the order, writes it to DynamoDB with an outbox item in one transaction, and returns `202` with the order ID. DynamoDB Streams or a Pipe publishes `OrderPlaced` to an SNS topic ([question 18](#18-how-do-you-publish-events-reliably-from-a-database-transaction-and-where-do-event-sourcing-and-cqrs-fit)).

Fan-out: the topic feeds one SQS queue each for payment, inventory, notification, and analytics, with filter policies and DLQs. Each consumer Lambda is idempotent and uses partial batch failures.

Coordination: choreography is enough for a short flow (payment then inventory). For the saga with compensation (refund if stock fails), use a Step Functions workflow started by `OrderPlaced`, with Standard workflow and a task per step, retries with backoff, and compensating steps. See [Saga Pattern](../design-patterns/README.md#33-saga-pattern). Events carry an order ID and version, and handlers ignore stale versions.

Consistency and UX: order status is eventually consistent. The client polls or receives SSE updates. Payment calls use an idempotency key ([payments](../payments/README.md#13-how-do-you-make-a-payment-api-safe-to-retry-idempotency-keys)).

Operations: alarm on age of oldest message and DLQ depth per queue, trace with a correlation ID (X-Ray or OpenTelemetry), encrypt with KMS, least-privilege queue policies, and test failure paths (consumer crash, duplicate delivery, poison message).

### 60. How do you choose between SQS, SNS, EventBridge, Kinesis, and Kafka?

Ask these questions in order:

1. **Is it one consumer type doing work that can wait?** SQS. It buffers, retries, and has a DLQ.
2. **Do many consumers each need every message?** SNS fan-out to SQS queues, or EventBridge when routing depends on content, crosses accounts, or comes from AWS or SaaS events.
3. **Do consumers need to replay history, read at high volume, or process in order at scale?** Kinesis (AWS native, shards, tight Lambda integration) or Kafka/MSK (larger ecosystem, Connect, Streams, portability, finer control, more operations).
4. **Is it a multi-step workflow with state, waits, and compensation?** Step Functions.
5. **Is it a schedule or one-off delayed action?** EventBridge Scheduler.

| Requirement | Pick |
|---|---|
| Decouple a worker, absorb bursts | SQS |
| Notify several services of a domain event | SNS to SQS, or EventBridge |
| Route events by content across teams and accounts | EventBridge |
| Ordered per entity, moderate volume, no operations | SQS FIFO |
| Millions of events per second, replay, stream processing | Kinesis or Kafka |
| CDC and a data platform ecosystem | Kafka with Connect (MSK) |
| Complex routing and per-message TTL, on premise | RabbitMQ |

Practical answer for the candidate's stack: start with SNS and SQS and Lambda. Add EventBridge for cross-team domain events and schedules. Move to Kinesis or MSK only when you need replay, very high throughput, or stream processing. Keep the choice behind a thin publisher and consumer interface so the broker can change, and design every consumer to be idempotent regardless.
