# Microservices Interview Questions and Answers

> Related: [Design Patterns](../design-patterns/README.md) · [System Design](../system-design/README.md) · [Docker and Kubernetes](../docker-kubernetes/README.md) · [SOLID](../solid/README.md)

Questions and answers on microservices architecture, from fundamentals to distributed data, resilience, messaging, security, and operations. Examples use current tooling (Resilience4j, Spring Cloud Gateway, OpenTelemetry, Kubernetes).

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What are microservices?](#1-what-are-microservices)
  - [2. What is the difference between monolith, modular monolith, and microservices?](#2-what-is-the-difference-between-monolith-modular-monolith-and-microservices)
  - [3. When should you NOT use microservices?](#3-when-should-you-not-use-microservices)
  - [4. What are the main challenges of microservices?](#4-what-are-the-main-challenges-of-microservices)
  - [5. What is service discovery?](#5-what-is-service-discovery)
  - [6. What is an API gateway?](#6-what-is-an-api-gateway)
  - [7. How do services communicate? Synchronous vs asynchronous](#7-how-do-services-communicate-synchronous-vs-asynchronous)
  - [8. What is the database-per-service pattern and data ownership?](#8-what-is-the-database-per-service-pattern-and-data-ownership)
  - [9. What is the circuit breaker pattern?](#9-what-is-the-circuit-breaker-pattern)
  - [10. What is container orchestration and why is Kubernetes used?](#10-what-is-container-orchestration-and-why-is-kubernetes-used)
  - [11. How do you manage configuration and secrets?](#11-how-do-you-manage-configuration-and-secrets)
- [Intermediate Level](#intermediate-level)
  - [12. What is the saga pattern?](#12-what-is-the-saga-pattern)
  - [13. What is the transactional outbox pattern?](#13-what-is-the-transactional-outbox-pattern)
  - [14. What is idempotency and how do you build idempotent consumers and APIs?](#14-what-is-idempotency-and-how-do-you-build-idempotent-consumers-and-apis)
  - [15. What delivery guarantees do Kafka and RabbitMQ give?](#15-what-delivery-guarantees-do-kafka-and-rabbitmq-give)
  - [16. What are dead-letter queues and poison messages?](#16-what-are-dead-letter-queues-and-poison-messages)
  - [17. What is backpressure?](#17-what-is-backpressure)
  - [18. How should timeouts, retries, and exponential backoff be used?](#18-how-should-timeouts-retries-and-exponential-backoff-be-used)
  - [19. What is the bulkhead pattern?](#19-what-is-the-bulkhead-pattern)
  - [20. What is rate limiting?](#20-what-is-rate-limiting)
  - [21. What is event sourcing?](#21-what-is-event-sourcing)
  - [22. What is CQRS?](#22-what-is-cqrs)
  - [23. What is a service mesh?](#23-what-is-a-service-mesh)
  - [24. What is observability and how does distributed tracing work?](#24-what-is-observability-and-how-does-distributed-tracing-work)
  - [25. How do you version APIs and keep them backward compatible?](#25-how-do-you-version-apis-and-keep-them-backward-compatible)
  - [26. What are liveness, readiness, and startup probes?](#26-what-are-liveness-readiness-and-startup-probes)
  - [27. What is the Backend for Frontend (BFF) pattern, and how does it differ from an API gateway?](#27-what-is-the-backend-for-frontend-bff-pattern-and-how-does-it-differ-from-an-api-gateway)
  - [28. What is the strangler fig pattern?](#28-what-is-the-strangler-fig-pattern)
  - [29. What is the API composition pattern?](#29-what-is-the-api-composition-pattern)
- [Advanced Level](#advanced-level)
  - [30. What are bounded contexts and how does DDD help find service boundaries?](#30-what-are-bounded-contexts-and-how-does-ddd-help-find-service-boundaries)
  - [31. What is an anti-corruption layer (ACL)?](#31-what-is-an-anti-corruption-layer-acl)
  - [32. What is two-phase commit (2PC) and why is it avoided in microservices?](#32-what-is-two-phase-commit-2pc-and-why-is-it-avoided-in-microservices)
  - [33. What are CAP, PACELC, and eventual consistency?](#33-what-are-cap-pacelc-and-eventual-consistency)
  - [34. How do you handle schema evolution for events and APIs?](#34-how-do-you-handle-schema-evolution-for-events-and-apis)
  - [35. What is the testing strategy for microservices, and what is contract testing?](#35-what-is-the-testing-strategy-for-microservices-and-what-is-contract-testing)
  - [36. What deployment strategies are used (rolling, blue-green, canary)?](#36-what-deployment-strategies-are-used-rolling-blue-green-canary)
  - [37. How do you secure microservices (OAuth2/OIDC, mTLS, zero trust)?](#37-how-do-you-secure-microservices-oauth2oidc-mtls-zero-trust)
  - [38. What is the sidecar pattern?](#38-what-is-the-sidecar-pattern)
  - [39. What failure scenarios should a microservices design handle?](#39-what-failure-scenarios-should-a-microservices-design-handle)

## Basic Level

### 1. What are microservices?

Microservices are an architectural style where an application is split into small, independently deployable services. Each service is built around a business capability, owns its data, and communicates over the network through well-defined APIs or messages.

Key characteristics:

- Independent deployment and release cycle per service.
- Decentralized data ownership.
- Organized around business capabilities, ideally one team per service ("you build it, you run it").
- Designed for failure: every remote call can be slow or fail.
- Automated build, test, deploy, and monitoring.

```mermaid
flowchart LR
    Client --> GW[API Gateway]
    GW --> Orders[Order Service]
    GW --> Users[User Service]
    GW --> Pay[Payment Service]
    Orders --> OrdersDB[(Orders DB)]
    Users --> UsersDB[(Users DB)]
    Pay --> PayDB[(Payments DB)]
    Orders -. events .-> Broker[[Message Broker]]
    Broker -. events .-> Pay
```

### 2. What is the difference between monolith, modular monolith, and microservices?

| Aspect | Monolith | Modular monolith | Microservices |
|--------|----------|------------------|---------------|
| Deployment | One unit | One unit | Many independent units |
| Module boundaries | Often blurred | Enforced in code (packages, interfaces) | Enforced by the network |
| Data | Shared database | One database, schema per module | Database per service |
| Calls between parts | In-process | In-process | Network (latency, failures) |
| Transactions | ACID | ACID | Sagas, eventual consistency |
| Operational cost | Low | Low | High |
| Team scaling | Poor | Good | Best |

A modular monolith with strict module boundaries is often the right starting point. Modules with clear contracts can be extracted into services later if a real need appears (independent scaling, release cadence, or team ownership).

### 3. When should you NOT use microservices?

Avoid or postpone microservices when:

- The domain is not yet understood. Wrong service boundaries are expensive to fix across network and data boundaries.
- The team is small. Operating many services, pipelines, and on-call rotations costs more than the benefit.
- There is no CI/CD, monitoring, or container platform maturity.
- The system needs strong consistency across most operations (for example, a ledger with many cross-entity invariants).
- The scaling and release needs of the parts are the same. Splitting them only adds latency.

A common failure is the "distributed monolith": services that must be deployed together, share a database, or call each other synchronously in long chains. It has the costs of both styles and the benefits of neither.

### 4. What are the main challenges of microservices?

- **Distributed data**: no cross-service ACID transactions, joins, or foreign keys. Use sagas and eventual consistency.
- **Network failures**: latency, timeouts, partial failure. Use timeouts, retries with backoff, circuit breakers, and bulkheads.
- **Observability**: one request spans many services. Use distributed tracing, metrics, and structured logs.
- **Testing**: integration failures appear between services. Use contract tests and a small number of end-to-end tests.
- **Versioning**: APIs and events must evolve without breaking consumers.
- **Operational overhead**: deployment, configuration, secrets, and security for many services.
- **Organizational**: ownership, on-call, and Conway's law alignment.

### 5. What is service discovery?

Service discovery lets a service find the network location of another service whose instances come and go.

- **Client-side discovery**: the client queries a registry (Consul, Eureka) and load balances itself. Spring Cloud LoadBalancer replaces the retired Netflix Ribbon.
- **Server-side discovery**: the client calls a stable name; a load balancer or platform routes to a healthy instance.
- **Kubernetes**: a `Service` gives a stable virtual IP and DNS name (`orders.shop.svc.cluster.local`) and routes only to Pods that are Ready. In Kubernetes you rarely need a separate registry. See [Service types](../docker-kubernetes/README.md#16-what-are-the-kubernetes-service-types).

```mermaid
sequenceDiagram
    participant C as Client
    participant D as DNS / Registry
    participant S as Service instance
    C->>D: resolve orders
    D-->>C: healthy endpoints
    C->>S: request
```

### 6. What is an API gateway?

An API gateway is the single entry point for external clients. It routes requests and handles cross-cutting concerns at the edge:

- Routing and request aggregation
- Authentication and token validation (OAuth2/OIDC)
- Rate limiting, TLS termination, CORS
- Observability (access logs, trace headers)

Current options: Spring Cloud Gateway (Netflix Zuul 1 is retired), Kong, Envoy-based gateways, NGINX, Traefik, cloud gateways (AWS API Gateway, Azure API Management), and the Kubernetes Gateway API (successor to Ingress for new designs).

Keep business logic out of the gateway. A gateway that contains domain rules becomes a bottleneck and a single point of coordination. Run it with multiple replicas.

Related: [rate limiting at the gateway](#20-what-is-rate-limiting), [BFF vs gateway](#27-what-is-the-backend-for-frontend-bff-pattern-and-how-does-it-differ-from-an-api-gateway), and, for Kubernetes, [Ingress vs the Gateway API](../docker-kubernetes/README.md#17-what-is-the-difference-between-ingress-and-the-gateway-api).

```yaml
# Spring Cloud Gateway (application.yml)
spring:
  cloud:
    gateway:
      routes:
        - id: orders
          uri: http://orders:8080
          predicates:
            - Path=/api/orders/**
          filters:
            - StripPrefix=1
```

### 7. How do services communicate? Synchronous vs asynchronous

| Style | Examples | Use for | Trade-off |
|-------|----------|---------|-----------|
| Synchronous request/response | REST/HTTP, gRPC | Queries, commands that need an immediate answer | Temporal coupling: caller fails when callee fails |
| Asynchronous messaging | Kafka, RabbitMQ, SQS | Events, workflows, decoupling, load leveling | Eventual consistency, harder debugging |

Guidelines:

- Prefer asynchronous events between bounded contexts. Use synchronous calls where the user waits for the result.
- Avoid long synchronous call chains. Availability multiplies: five services at 99.9% give about 99.5%.
- gRPC suits internal, low-latency, typed contracts (Protobuf, HTTP/2). REST suits public APIs.
- Every remote call needs a timeout.

### 8. What is the database-per-service pattern and data ownership?

Each service owns its data and is the only one that reads or writes its tables. Other services use its API or consume its events. This keeps services loosely coupled and independently deployable.

Consequences:

- No cross-service joins. Use API composition or CQRS read models.
- No cross-service ACID transactions. Use sagas.
- Data is duplicated as read-only copies, kept fresh by events.
- Different services may use different stores (polyglot persistence), but each added technology has an operational cost.

"Database per service" can be a separate schema or a separate server. What matters is that no other service accesses it directly. A shared database used by several services is the most common cause of a distributed monolith. Scaling one service's own database (replication, sharding, partition keys) is covered in [replication and sharding](../system-design/README.md#8-what-are-replication-and-sharding).

### 9. What is the circuit breaker pattern?

A circuit breaker stops calls to a failing dependency so failures do not cascade and the dependency can recover. In a microservices system, put one around each synchronous remote call, together with a timeout, bounded retries ([timeouts and retries](#18-how-should-timeouts-retries-and-exponential-backoff-be-used)), a fallback, and a [bulkhead](#19-what-is-the-bulkhead-pattern). Each instance trips on its own, so for fleet-wide ejection of bad endpoints use mesh-level outlier detection (Istio/Envoy).

The states, diagram, TypeScript implementation, and the Resilience4j configuration are in [Circuit Breaker Pattern](../design-patterns/README.md#32-circuit-breaker-pattern).

### 10. What is container orchestration and why is Kubernetes used?

Orchestration automates deployment, scaling, networking, self-healing, and rollout of containers, and Kubernetes is the de facto standard. For microservices it provides service discovery (`Service`), rolling updates (`Deployment`), configuration (`ConfigMap`/`Secret`), and autoscaling (`HorizontalPodAutoscaler`). Pin image versions and do not use `latest`.

Details and manifests: [What is Kubernetes](../docker-kubernetes/README.md#9-what-is-kubernetes-and-what-are-its-main-components), [Pods, Deployments and Services](../docker-kubernetes/README.md#11-what-are-pods-deployments-and-services), and [HPA and VPA](../docker-kubernetes/README.md#24-how-do-hpa-and-vpa-work).

### 11. How do you manage configuration and secrets?

- Follow the twelve-factor rule: configuration lives in the environment, not in the image.
- Kubernetes: `ConfigMap` for settings and `Secret` for credentials. Secrets are only base64-encoded by default, so enable encryption at rest, restrict RBAC, and consider an external store. See [ConfigMaps and Secrets](../docker-kubernetes/README.md#12-what-are-configmaps-and-secrets) and [managing Secrets securely in production](../docker-kubernetes/README.md#29-how-do-you-manage-secrets-securely-in-production).
- Spring Cloud Config Server or Consul KV are options if you need centralized, versioned config outside Kubernetes.
- Use feature flags (for example OpenFeature-compatible tools) for runtime behavior changes.
- Never commit secrets. Prefer short-lived credentials and workload identity over static keys.
- Validate configuration at startup and fail fast.

## Intermediate Level

### 12. What is the saga pattern?

A saga implements a business transaction that spans several services as a sequence of local transactions. If a step fails, earlier steps are undone by compensating transactions. It gives eventual consistency, not isolation, and it is the usual replacement for distributed transactions in microservices (see [2PC](#32-what-is-two-phase-commit-2pc-and-why-is-it-avoided-in-microservices)).

Use choreography (services react to each other's events) for a few steps, and orchestration (a coordinator such as Temporal, Camunda, or AWS Step Functions) for many steps, branching, or timeouts. Every step and compensation must be idempotent, and events should be published with the [outbox pattern](#13-what-is-the-transactional-outbox-pattern).

The comparison table, sequence diagram, code, and design rules are in [Saga Pattern](../design-patterns/README.md#33-saga-pattern).

### 13. What is the transactional outbox pattern?

The outbox pattern avoids the dual-write problem: the service writes the business change and an event row in the same local database transaction, and a relay (Debezium CDC or a poller) publishes the row to the broker. In microservices it is how sagas, CQRS projections, and integration events get published reliably. Delivery is at-least-once, so consumers must be idempotent (see [idempotency](#14-what-is-idempotency-and-how-do-you-build-idempotent-consumers-and-apis)).

Diagram, SQL, runnable example, and the inbox counterpart are in [Outbox Pattern](../design-patterns/README.md#34-outbox-pattern).

### 14. What is idempotency and how do you build idempotent consumers and APIs?

An operation is idempotent if repeating it has the same effect as doing it once. Retries, broker redelivery, and client timeouts all produce duplicates in a microservices system, so every consumer and every retried `POST` needs a defense: an `Idempotency-Key` header for APIs and an inbox (dedup) table with a unique constraint for message consumers.

Techniques, SQL, and concurrent-duplicate handling are in [idempotency in System Design](../system-design/README.md#15-what-is-idempotency-and-how-do-you-implement-it). Why duplicates occur is explained in [delivery guarantees](#15-what-delivery-guarantees-do-kafka-and-rabbitmq-give).

### 15. What delivery guarantees do Kafka and RabbitMQ give?

| Guarantee | Meaning | How |
|-----------|---------|-----|
| At-most-once | May lose, never duplicates | Auto-ack/commit before processing |
| At-least-once | Never lost, may duplicate | Ack/commit after processing. The usual default |
| Exactly-once | Effect applied once | Only within a bounded system, see below |

**Kafka**

- Ordering is guaranteed only within a **partition**. Use the same key for events that must stay ordered.
- Consumers in a group share partitions; parallelism is capped by partition count.
- Producer settings: `acks=all`, `enable.idempotence=true` (default since Kafka 3.0) prevents duplicates from producer retries.
- "Exactly-once" (idempotent producer + transactions + `read_committed`) applies to Kafka-to-Kafka processing (Kafka Streams, consume-transform-produce). Side effects outside Kafka (database, HTTP, email) are not covered. Combine at-least-once with idempotent consumers.
- Rebalances and offset commits after processing cause redelivery.

**RabbitMQ**

- Queues preserve order per queue, but with competing consumers, redelivery (`requeue`) and prefetch break the processing order.
- Use publisher confirms, durable queues, persistent messages, manual acks, and quorum queues for replicated durability.
- Dead-letter exchanges handle rejected or expired messages.
- Streams offer a Kafka-like replayable log.

Rule of thumb: assume at-least-once and design for duplicates and reordering across partitions/queues.

### 16. What are dead-letter queues and poison messages?

A **poison message** fails every time it is processed (bad payload, bug, missing reference). Endless retries block the partition or queue and waste resources.

A **dead-letter queue (DLQ)** receives messages that exceeded the retry limit. Typical flow:

```mermaid
flowchart LR
    Q[Main topic/queue] --> C[Consumer]
    C -- fail --> R[Retry topic with delay]
    R --> C
    C -- retries exhausted --> D[DLQ]
    D --> A[Alert + inspect + replay]
```

Practices:

- Separate transient errors (retry with backoff) from permanent ones (send to DLQ at once).
- Keep the original payload, headers, error reason, and attempt count.
- Alert on DLQ depth, and provide a tool to replay messages after a fix.
- In Kafka, DLQs are an application pattern (Spring Kafka `DeadLetterPublishingRecoverer`, non-blocking retry topics). RabbitMQ and SQS support them natively.

### 17. What is backpressure?

Backpressure is a way for a slow consumer to signal producers to slow down so queues and memory do not grow without bound.

Mechanisms:

- Bounded queues and thread pools that reject work when full (return `429`/`503`).
- Pull-based consumption (Kafka polling, `prefetch` limits in RabbitMQ) where the consumer controls the pace.
- Reactive Streams (`request(n)`), gRPC/HTTP2 flow control.
- Load shedding: drop low-priority work early.
- Autoscaling on consumer lag or queue depth (KEDA).

Unbounded queues only hide overload and turn it into high latency and memory exhaustion.

### 18. How should timeouts, retries, and exponential backoff be used?

- **Timeout** on every remote call, shorter than the caller's own deadline. Propagate the remaining deadline downstream.
- **Retry** only transient errors (timeouts, `503`, connection reset) and only idempotent operations, or those with idempotency keys. Never retry `4xx` validation errors.
- **Exponential backoff with jitter** spreads retries and avoids synchronized bursts.
- **Limit attempts** and use a retry budget. Retries at several layers multiply: 3 layers with 3 attempts each give 27 calls to the bottom service (retry storm).
- Combine with a circuit breaker so retries stop when the dependency is down.

```yaml
resilience4j:
  retry:
    instances:
      inventory:
        maxAttempts: 3
        waitDuration: 200ms
        enableExponentialBackoff: true
        exponentialBackoffMultiplier: 2
        enableRandomizedWait: true
        retryExceptions:
          - java.io.IOException
          - java.util.concurrent.TimeoutException
```

### 19. What is the bulkhead pattern?

A bulkhead isolates resources per dependency or workload so one slow dependency cannot exhaust shared resources (threads, connections) and take down the whole service.

- Separate thread pools or semaphores per downstream (Resilience4j `Bulkhead`/`ThreadPoolBulkhead`).
- Separate connection pools per dependency.
- Separate deployments or queues for critical and non-critical traffic.
- Kubernetes resource requests/limits and namespaces isolate at the platform level (see [requests, limits, and QoS](../docker-kubernetes/README.md#19-what-are-resource-requests-and-limits-and-what-are-qos-classes)).

### 20. What is rate limiting?

Rate limiting caps how many requests a client may make in a period. In a microservices system, enforce coarse per-client limits (API key, user, IP) at the API gateway or mesh, using a shared store such as Redis so counters stay consistent across replicas, and add per-service limits to protect expensive endpoints and keep tenants fair. Local per-instance limits are simpler but approximate. Return `429 Too Many Requests` with `Retry-After`. Rate limiting protects a service from clients, while load shedding and [backpressure](#17-what-is-backpressure) protect it from overall overload.

The algorithms (token bucket, leaky bucket, fixed and sliding windows) are in [rate limiting algorithms](../system-design/README.md#14-what-are-the-rate-limiting-algorithms), and a full design is in [Design a rate limiter](../system-design/README.md#20-design-a-rate-limiter).

### 21. What is event sourcing?

Instead of storing current state, store the append-only sequence of events that led to it. Current state is rebuilt by replaying events (usually from a snapshot).

Benefits: full audit trail, temporal queries, ability to build new projections from history.

Trade-offs:

- Event schema evolution is hard because events are permanent (see [schema evolution](#34-how-do-you-handle-schema-evolution-for-events-and-apis)).
- Reading current state needs projections (usually paired with CQRS) and is eventually consistent.
- Fixing mistakes means appending compensating events. Deleting personal data (GDPR) needs crypto-shredding or similar.
- Higher complexity and learning cost. Use it where history is a core requirement (finance, ledgers, audit), not as a default.

Event sourcing and CQRS are independent. You can use either without the other. Event sourcing is not the same as publishing integration events.

### 22. What is CQRS?

Command Query Responsibility Segregation uses separate models for writes (commands) and reads (queries). In microservices, it is the standard answer to queries that need data owned by several services: a read model built from events replaces cross-service joins, at the cost of eventual consistency. For infrequent or light queries, [API composition](#29-what-is-the-api-composition-pattern) is simpler.

Diagram, code, and trade-offs are in [CQRS](../design-patterns/README.md#29-cqrs-command-query-responsibility-segregation). CQRS and [event sourcing](#21-what-is-event-sourcing) are independent.

### 23. What is a service mesh?

A service mesh moves network concerns out of application code into infrastructure: mutual TLS, retries, timeouts, circuit breaking (outlier detection), traffic splitting, and telemetry.

- **Data plane**: proxies next to each service (Envoy sidecars) or, in Istio ambient mode, per-node proxies (ztunnel) plus optional waypoint proxies. No application changes needed.
- **Control plane**: distributes policy and certificates (Istiod, Linkerd).
- Options: Istio, Linkerd, Cilium (eBPF), Consul.

Costs: added latency and resource use, operational complexity, and debugging difficulty. It is worth it with many services and strict security or traffic-management needs, and often unnecessary for a handful of services.

```yaml
# Istio: 90/10 canary split
apiVersion: networking.istio.io/v1
kind: VirtualService
metadata:
  name: reviews
spec:
  hosts: [reviews]
  http:
    - route:
        - destination: { host: reviews, subset: v1 }
          weight: 90
        - destination: { host: reviews, subset: v2 }
          weight: 10
---
apiVersion: networking.istio.io/v1
kind: DestinationRule
metadata:
  name: reviews
spec:
  host: reviews
  subsets:
    - name: v1
      labels: { version: v1 }
    - name: v2
      labels: { version: v2 }
  trafficPolicy:
    outlierDetection:
      consecutive5xxErrors: 5
      interval: 10s
      baseEjectionTime: 30s
```

### 24. What is observability and how does distributed tracing work?

Observability is the ability to understand a system's internal state from its outputs: **metrics** (aggregated numbers such as rate, errors, latency percentiles, and saturation), **logs** (events), and **traces** (a request's path across services).

**Distributed tracing**: a trace is a tree of spans. A trace ID is created at the edge and propagated through every call using the W3C `traceparent` header (and in message headers for async flows). Each service records spans with timing and attributes.

```text
traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
             ver  trace-id (shared)                span-id         flags
```

**OpenTelemetry (OTel)** is the vendor-neutral standard for generating and exporting all three signals via SDKs/auto-instrumentation and the OTel Collector. Backends include Jaeger, Tempo, Prometheus, Grafana, Datadog, CloudWatch, and log stores such as ELK/OpenSearch and Loki. Zipkin and Spring Cloud Sleuth are older; Spring Boot 3 uses Micrometer Tracing with an OTel bridge.

Practices:

- Put the trace ID (or a request/correlation ID) in every structured (JSON) log line to correlate logs and traces. Do not log secrets or personal data.
- Monitor the golden signals: latency, traffic, errors, saturation (RED: Rate, Errors, Duration for services; USE: Utilization, Saturation, Errors for resources).
- Track p50/p95/p99 rather than averages, because tail latency dominates user experience.
- Define SLIs (measured indicators, such as the fraction of requests under 300 ms), SLOs (targets, such as 99.9%), and an error budget (the allowed failure). Alert on user-facing symptoms and burn rate, not on every cause.
- Use dashboards, health checks, and synthetic probes, and keep runbooks and postmortems.
- Sample traces (head or tail sampling) to control cost. Avoid high-cardinality metric labels.

```yaml
# OTel Collector minimal pipeline
receivers:
  otlp:
    protocols:
      grpc: {}
exporters:
  otlp:
    endpoint: tempo:4317
    tls:
      insecure: true
service:
  pipelines:
    traces:
      receivers: [otlp]
      exporters: [otlp]
```

### 25. How do you version APIs and keep them backward compatible?

Prefer **backward-compatible evolution** over new versions: add optional fields, never remove or repurpose fields, and have consumers ignore unknown fields (tolerant reader).

When a breaking change is unavoidable:

- URI versioning (`/v2/orders`): simple and visible.
- Header or media type versioning: cleaner URLs, harder to test.
- Run old and new versions side by side, announce deprecation (`Deprecation` and `Sunset` headers), measure usage, then retire.

For internal changes use **expand and contract**: add the new field or endpoint, migrate consumers, then remove the old one. Contract tests (see [testing strategy](#35-what-is-the-testing-strategy-for-microservices-and-what-is-contract-testing)) show who still depends on what.

### 26. What are liveness, readiness, and startup probes?

Liveness restarts a stuck container, readiness removes a Pod from Service endpoints while it cannot serve traffic, and startup holds off the other probes until a slow application has booted. Keep downstream dependencies (database, other services) out of the liveness check, because a dependency outage would otherwise restart every Pod.

Configuration, YAML, and Spring Boot Actuator endpoints are in [liveness, readiness and startup probes](../docker-kubernetes/README.md#18-what-are-liveness-readiness-and-startup-probes).

### 27. What is the Backend for Frontend (BFF) pattern, and how does it differ from an API gateway?

A BFF is a backend dedicated to one client type (web, mobile, partner). It aggregates and shapes data for that client's needs, so each frontend team owns its API.

| | API gateway | BFF |
|--|-------------|-----|
| Scope | Shared edge for all clients | One per client experience |
| Concerns | Routing, auth, rate limiting, TLS | Aggregation, response shaping, client-specific logic |
| Owner | Platform team | Frontend team |

They are often combined: gateway at the edge, BFFs behind it. For browser apps, a BFF can also hold OAuth tokens server-side and give the browser an HTTP-only session cookie. GraphQL can be an alternative way to give clients flexible queries.

### 28. What is the strangler fig pattern?

The strangler fig pattern replaces a legacy system incrementally: a facade or gateway routes selected functionality to new services while the rest stays on the legacy system, until the legacy can be retired. In a monolith-to-microservices migration it avoids a big-bang rewrite. Data migration is the hardest part, and the new services usually need an [anti-corruption layer](#31-what-is-an-anti-corruption-layer-acl) to keep legacy models out.

Steps, routing code, shadow-traffic comparison, and data synchronization are in [Strangler Fig Pattern](../design-patterns/README.md#35-strangler-fig-pattern).

### 29. What is the API composition pattern?

An aggregator (gateway, BFF, or composition service) calls several services and combines the results to answer a query that spans their data.

```mermaid
flowchart LR
    C[Client] --> A[Composer]
    A --> O[Orders]
    A --> U[Users]
    A --> P[Products]
```

Issues: latency is bounded by the slowest call (call in parallel, with timeouts), partial failures need a degrade strategy, and in-memory joins of large datasets do not scale. For frequent or heavy cross-service queries use a CQRS read model instead.

## Advanced Level

### 30. What are bounded contexts and how does DDD help find service boundaries?

Domain-Driven Design splits a large domain into **bounded contexts**, each with its own model and ubiquitous language. The same word can mean different things: a "Customer" in Billing (payment terms) differs from a "Customer" in Shipping (address). Each context is a strong candidate for a service, or at least a module.

Core concepts:

- **Subdomains**: core (competitive advantage), supporting, generic (buy or reuse).
- **Aggregate**: a consistency boundary. One transaction changes one aggregate; reference other aggregates by ID.
- **Context map**: how contexts relate (customer/supplier, shared kernel, conformist, anti-corruption layer).
- **Event Storming** workshops help discover events and boundaries.

Signs of bad boundaries: services that change together, chatty calls between two services, shared tables, or distributed transactions for common operations. Prefer boundaries around business capabilities, not technical layers (a "database service" or "validation service").

### 31. What is an anti-corruption layer (ACL)?

An ACL is a translation layer between your model and an external or legacy model, so foreign concepts do not leak into your domain. In microservices, use it when integrating legacy systems during a [strangler migration](#28-what-is-the-strangler-fig-pattern), third-party APIs, or another team''s model you cannot influence (it is one of the context-map relationships in [DDD](#30-what-are-bounded-contexts-and-how-does-ddd-help-find-service-boundaries)).

Forms (adapters, facades, event translators) and a code example are in [Anti-Corruption Layer](../design-patterns/README.md#31-anti-corruption-layer).

### 32. What is two-phase commit (2PC) and why is it avoided in microservices?

2PC is a distributed atomic commit protocol. A coordinator asks all participants to **prepare** (vote), then, if all agree, tells them to **commit**; otherwise **abort**.

Drawbacks:

- **Blocking**: participants hold locks while waiting. If the coordinator fails after prepare, they stay in doubt until recovery.
- Availability equals the product of all participants' availability. Latency is bounded by the slowest.
- Requires every resource to support XA, which many brokers, NoSQL stores, and HTTP services do not.
- Poor fit for cross-organization or high-throughput systems.

Alternatives: sagas with compensation, outbox with idempotent consumers, or redesigning boundaries so one aggregate fits in one service. 2PC is still used inside some databases (for example distributed SQL engines across shards) and in XA setups within one trust domain.

### 33. What are CAP, PACELC, and eventual consistency?

During a network partition a distributed store must choose between consistency and availability (CAP), and PACELC adds the latency vs consistency trade-off in normal operation. In microservices, make that choice per operation (fail or serve stale data) and design for eventual consistency across services: [sagas](#12-what-is-the-saga-pattern), idempotent handlers, versioned data, and visible pending states.

Definitions and the system classification are in [CAP and PACELC](../system-design/README.md#11-what-are-cap-and-pacelc). The spectrum from linearizable to eventual, and eventual-consistency techniques, are in [consistency models](../system-design/README.md#10-what-consistency-models-exist).

### 34. How do you handle schema evolution for events and APIs?

Consumers and producers deploy independently, so schemas must change compatibly.

- **Backward compatible**: new consumers read old data (add fields with defaults).
- **Forward compatible**: old consumers read new data (ignore unknown fields).
- Use a schema registry (Confluent, Apicurio) with Avro, Protobuf, or JSON Schema, and enforce a compatibility mode (`BACKWARD`, `FULL`) in CI.
- Never reuse or renumber Protobuf field numbers; mark removed ones `reserved`.
- Breaking change: publish a new event type or topic version, dual-publish during migration, then retire the old one.
- Include an event type and schema version in every message. For event-sourced data, use **upcasters** to convert old events when reading.
- Database changes use expand and contract migrations (Flyway, Liquibase), so old and new service versions both work during a rollout.

### 35. What is the testing strategy for microservices, and what is contract testing?

```text
        /  E2E  \          few, slow, critical journeys only
       / Contract \        verify service interfaces
      / Integration \      service + real DB/broker (Testcontainers)
     /     Unit      \     many, fast, domain logic
```

- **Unit tests** cover domain logic.
- **Integration tests** run one service against real dependencies (Testcontainers), with other services stubbed.
- **Contract tests** check that a provider and its consumers agree on the interface without deploying both. In **consumer-driven contracts** (Pact, Spring Cloud Contract), consumers publish expectations; the provider verifies them in CI and a broker's "can-i-deploy" check gates releases. For events use message pacts or schema compatibility checks.
- **End-to-end tests**: keep few, for critical user journeys.
- **Production testing**: canary releases, feature flags, synthetic monitoring, and chaos experiments (Chaos Mesh, Litmus, Gremlin).

### 36. What deployment strategies are used (rolling, blue-green, canary)?

| Strategy | How | Pros | Cons |
|----------|-----|------|------|
| Rolling | Replace instances gradually (Kubernetes default) | No extra capacity | Old and new versions coexist; slower rollback |
| Blue-green | Run full new environment, switch traffic | Instant switch and rollback | Double capacity; database changes must be compatible |
| Canary | Send a small share of traffic to the new version, increase while metrics stay healthy | Limited blast radius, real traffic | Needs traffic splitting and good metrics |

Rolling updates and rollbacks in Kubernetes are covered in [rolling updates and rollbacks](../docker-kubernetes/README.md#20-how-do-rolling-updates-and-rollbacks-work). Automate canary analysis and rollback with Argo Rollouts or Flagger. Pair with feature flags to separate deploy from release. Database migrations must follow expand and contract, because old and new code run concurrently. Use GitOps (Argo CD, Flux) for declarative, auditable deployments.

### 37. How do you secure microservices (OAuth2/OIDC, mTLS, zero trust)?

Zero trust: never trust a request because of its network location. Authenticate and authorize every call.

- **User identity**: OIDC for authentication, OAuth2 for authorization. The gateway or BFF validates the access token (JWT signature, `iss`, `aud`, `exp`). Use Authorization Code with PKCE for public clients. Do not use the implicit or password grants.
- **Propagate identity**: forward the user's token, or use token exchange (RFC 8693) to get a narrow token for the downstream service. Validate `aud` in each service.
- **Service identity**: mutual TLS between services, with short-lived certificates issued automatically (mesh, SPIFFE/SPIRE, cert-manager).
- **Authorization**: enforce in each service (roles, scopes, ownership checks). Centralized policy engines such as OPA can help. Gateway checks alone are not enough.
- **Network**: Kubernetes `NetworkPolicy` for least-privilege connectivity (see [NetworkPolicy](../docker-kubernetes/README.md#26-what-is-a-networkpolicy)).
- **Secrets and supply chain**: external secret stores, image scanning, signed images, minimal base images, non-root containers (see [hardening images](../docker-kubernetes/README.md#15-how-do-you-harden-a-container-image-and-its-runtime)).
- Keep JWTs short-lived. Revocation of long-lived tokens is hard.

### 38. What is the sidecar pattern?

A sidecar is a helper container deployed in the same Pod as the main container, sharing its network and lifecycle, so it adds capabilities (a mesh proxy, log shipping, secret refresh) without changing application code or language. The cost is extra CPU, memory, and latency per Pod, which is why [service meshes](#23-what-is-a-service-mesh) are moving to ambient and eBPF models.

Native sidecar containers, YAML, and costs are in [sidecar containers and init containers](../docker-kubernetes/README.md#33-what-are-sidecar-containers-and-init-containers).

### 39. What failure scenarios should a microservices design handle?

| Failure | Mitigation |
|---------|------------|
| Slow dependency (worse than down) | Timeouts, circuit breaker, bulkhead |
| Cascading failure | Fail fast, load shedding, fallbacks, capacity limits |
| Retry storm | Backoff with jitter, retry budgets, one retry layer |
| Thundering herd (cache expiry, restart) | Jittered TTLs, request coalescing, warm-up, rate limits |
| Duplicate or reordered messages | Idempotent consumers, versioning, partition keys |
| Lost write or event (crash between DB and broker) | Outbox pattern |
| Poison message | Retry limit, DLQ |
| Partial saga failure | Compensations, saga timeouts, manual intervention queue |
| Broker or database outage | Replication, multi-AZ, buffering at producer, graceful degradation |
| Bad deployment | Canary, automatic rollback, feature flags |
| Clock skew | Do not rely on wall-clock ordering; use sequence numbers or logical clocks |
| Network partition | Decide per operation: fail (consistency) or serve stale (availability) |

Verify with load tests, game days, and chaos experiments. Define SLOs and an error budget, and write runbooks for the alerts.
