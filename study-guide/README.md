# Study Guide

This folder turns the guides in this repository into a preparation system for senior, lead and staff-track full-stack interviews. It does not repeat the guides. It tells you what to read, in what order, how long it takes, which questions come up most, and how to practice for each type of round.

It is written for an engineer with 12+ years of experience, a Technical Lead title, MERN full-stack work, Node.js as the main backend, seven earlier years of Java, AWS (SNS, SQS, Lambda, DynamoDB), SQL Server, GraphQL, payments experience and daily use of AI coding tools. Priorities and hours below assume that profile. If yours differs, change the priority column first.

## Table of Contents

- [What is in this folder](#what-is-in-this-folder)
- [How to use it](#how-to-use-it)
- [Map of all guides](#map-of-all-guides)
- [Role-based reading paths](#role-based-reading-paths)
  - [Path 1: MERN full-stack lead](#path-1-mern-full-stack-lead)
  - [Path 2: Node backend lead](#path-2-node-backend-lead)
  - [Path 3: Frontend-heavy lead](#path-3-frontend-heavy-lead)
  - [Path 4: Java and Spring backend lead](#path-4-java-and-spring-backend-lead)
- [Notes on the estimates](#notes-on-the-estimates)

## What is in this folder

| File | Purpose |
|------|---------|
| [README.md](README.md) | This page: map of guides, priorities, hours and reading paths |
| [study-plans.md](study-plans.md) | 1-week, 2-week, 4-week and 8-week schedules, daily rhythm, mock checkpoints, spaced repetition |
| [top-questions.md](top-questions.md) | The most-asked questions by area, each linked to the exact heading that answers it |
| [cheat-sheets.md](cheat-sheets.md) | One-page revision sheets for the night before an interview |
| [round-types.md](round-types.md) | How to prepare for each round type, remote interview tips and a follow-up template |
| [progress-tracker.md](progress-tracker.md) | Checklist of every guide and section, plus a mock-interview log |

## How to use it

1. Read the priority column in the map below. Start with every Must guide that matches the roles you are targeting.
2. Choose a schedule in [study-plans.md](study-plans.md) based on the days before your first interview.
3. Work through the daily rhythm: read, code, explain aloud, review.
4. Use [top-questions.md](top-questions.md) as the speaking drill. If a question is tagged Very common, you should be able to answer it cleanly in under two minutes.
5. Read [round-types.md](round-types.md) for each round in your loop and rehearse the practice prompts.
6. Track progress in [progress-tracker.md](progress-tracker.md) and log every mock.
7. Read [cheat-sheets.md](cheat-sheets.md) the evening before each interview.

## Map of all guides

Priority is for the candidate profile above: Must (asked in most loops or core to the profile), Should (asked often or likely to appear), Nice (read if time allows or the job description names it). Hours are the approximate time to read, code the examples and rehearse the answers once. They are estimates, not measurements.

| Guide | What it covers | Priority | Est. hours |
|-------|----------------|----------|------------|
| [javascript](../javascript/README.md) | Language fundamentals, closures, `this`, prototypes, modules, modern built-ins | Must | 10 |
| [javascript/async.md](../javascript/async.md) | Promises, async/await, event loop, generators, async iterators | Must | 4 |
| [javascript/programs.md](../javascript/programs.md) | Coding programs: strings, arrays, debounce, promise pool, LRU, polyfills, output puzzles | Must | 10 |
| [javascript/browser-apis.md](../javascript/browser-apis.md) | DOM events, storage, workers, browser security | Should | 2 |
| [typescript](../typescript/README.md) | Types, generics, narrowing, utility types, tsconfig, advanced types | Must | 6 |
| [html](../html/README.md) | Semantics, forms, accessibility, loading, web components | Nice | 2 |
| [css](../css/README.md) | Box model, layout, specificity, flexbox, grid, modern CSS | Nice | 3 |
| [tailwind](../tailwind/README.md) | Utility-first CSS, Tailwind v4, theming, design systems | Nice | 2 |
| [react](../react/README.md) | Components, state, props, context, patterns, routing, testing | Must | 6 |
| [react/hooks.md](../react/hooks.md) | Hooks rules, effects, stale closures, memoization, custom hooks | Must | 3 |
| [react/performance.md](../react/performance.md) | Reconciliation, keys, memo, virtualization, code splitting | Must | 2 |
| [react/react-19.md](../react/react-19.md) | Actions, `use`, `useOptimistic`, Server Components, compiler | Should | 2 |
| [react/microfrontends.md](../react/microfrontends.md) | Module Federation, Turborepo, singleton React | Nice | 1 |
| [redux](../redux/README.md) | Redux Toolkit, RTK Query, state design | Should | 3 |
| [react-query](../react-query/README.md) | TanStack Query: caching, mutations, pagination, optimistic updates | Should | 3 |
| [next](../next/README.md) | App Router, Server Components, rendering, caching, deployment | Should | 6 |
| [web-performance](../web-performance/README.md) | Core Web Vitals, loading, bundles, caching, CDN | Should | 5 |
| [machine-coding](../machine-coding/README.md) | Frontend machine-coding approach and 35+ problems | Must | 20 |
| [frontend-system-design](../frontend-system-design/README.md) | RADIO framework and 15 worked frontend designs | Must | 8 |
| [node](../node/README.md) | Event loop, streams, workers, errors, security, scaling | Must | 6 |
| [node/programs.md](../node/programs.md) | Node coding programs: rate limiter, pipeline, workers, shutdown | Must | 4 |
| [express](../express/README.md) | Middleware, errors, validation, security, Express 5 | Must | 4 |
| [graphql](../graphql/README.md) | Schema, resolvers, DataLoader, security, federation | Should | 3 |
| [http-networking](../http-networking/README.md) | HTTP, TLS, DNS, REST design, CORS, WebSockets, VPC basics | Must | 7 |
| [security](../security/README.md) | OWASP, XSS, CSRF, JWT, OAuth, API security, supply chain | Must | 6 |
| [testing](../testing/README.md) | Test strategy, Jest/Vitest, RTL, Playwright, AWS tests, flaky tests | Should | 8 |
| [sql](../sql/README.md) | Joins, windows, indexes, transactions, isolation, scaling | Must | 5 |
| [sql/sql-server.md](../sql/sql-server.md) | SQL Server internals, tuning, locking, T-SQL, high availability | Must | 5 |
| [postgresql](../postgresql/README.md) | MVCC, indexes, vacuum, replication, performance | Should | 7 |
| [mongodb](../mongodb/README.md) | Documents, aggregation, indexes, replica sets, sharding | Nice | 4 |
| [aws/dynamodb.md](../aws/dynamodb.md) | Keys, indexes, capacity, single-table design, streams | Must | 4 |
| [redis-caching](../redis-caching/README.md) | Caching patterns, Redis types, locks, rate limiting | Should | 5 |
| [aws](../aws/README.md) | EC2, S3, IAM, VPC, Lambda, SNS, SQS, well-architected | Must | 4 |
| [messaging](../messaging/README.md) | Queues, SNS/SQS/Lambda, delivery guarantees, Kafka, RabbitMQ | Must | 8 |
| [microservices](../microservices/README.md) | Boundaries, sagas, outbox, resilience, deployment | Must | 4 |
| [system-design](../system-design/README.md) | Framework, fundamentals, 12 classic designs | Must | 8 |
| [payments](../payments/README.md) | Card flow, idempotency, ledgers, webhooks, PCI | Should | 4 |
| [docker-kubernetes](../docker-kubernetes/README.md) | Images, Compose, pods, probes, rollouts, troubleshooting | Should | 5 |
| [git-cicd-devops](../git-cicd-devops/README.md) | Git workflows, CI/CD, IaC, observability, DORA | Should | 6 |
| [design-patterns](../design-patterns/README.md) | GoF and modern application patterns | Should | 8 |
| [solid](../solid/README.md) | SOLID principles and refactoring questions | Should | 3 |
| [oop](../oop/README.md) | OOP concepts, composition, domain models | Should | 3 |
| [low-level-design](../low-level-design/README.md) | LLD approach, 16 problems, short questions | Must | 12 |
| [os-concurrency](../os-concurrency/README.md) | Processes, threads, memory, I/O models, Linux troubleshooting | Should | 6 |
| [dsa](../dsa/README.md) | Data structures, algorithms, patterns, complexity | Must | 20 |
| [java](../java/README.md) | Core Java, collections, concurrency, JVM, virtual threads | Nice (Must for Java roles) | 6 |
| [java/hibernate.md](../java/hibernate.md) | JPA and Hibernate: mappings, N+1, transactions, caching | Nice (Must for Java roles) | 3 |
| [behavioral-leadership](../behavioral-leadership/README.md) | STAR stories, leadership, AI-assisted development, negotiation | Must | 10 |
| [ai-for-developers](../ai-for-developers/README.md) | AI tools, LLM concepts, RAG, prompt injection, agents | Should | 3 |

Totals: Must guides add up to about 175 hours. Do not try to read all of it. Use the schedules to cut that to what the plan allows, and skip sections for technologies the job description does not mention.

## Role-based reading paths

Each path is an ordered list. Finish earlier items before later ones, but start DSA and machine coding in parallel because they need many short practice sessions.

### Path 1: MERN full-stack lead

The default path for the profile in this repository.

1. [JavaScript](../javascript/README.md) and [async JavaScript](../javascript/async.md)
2. [JavaScript programs](../javascript/programs.md)
3. [TypeScript](../typescript/README.md)
4. [React](../react/README.md), [hooks](../react/hooks.md) and [performance](../react/performance.md)
5. [Frontend machine coding](../machine-coding/README.md)
6. [Node.js](../node/README.md), [Node programs](../node/programs.md) and [Express](../express/README.md)
7. [HTTP and networking](../http-networking/README.md) and [security](../security/README.md)
8. [SQL](../sql/README.md), [SQL Server](../sql/sql-server.md) and [DynamoDB](../aws/dynamodb.md)
9. [AWS](../aws/README.md) and [messaging](../messaging/README.md)
10. [System design](../system-design/README.md) and [microservices](../microservices/README.md)
11. [Low-level design](../low-level-design/README.md), [design patterns](../design-patterns/README.md) and [SOLID](../solid/README.md)
12. [DSA](../dsa/README.md)
13. [Frontend system design](../frontend-system-design/README.md)
14. [Redis and caching](../redis-caching/README.md), [GraphQL](../graphql/README.md) and [payments](../payments/README.md)
15. [Testing](../testing/README.md) and [Git, CI/CD and DevOps](../git-cicd-devops/README.md)
16. [Behavioral and leadership](../behavioral-leadership/README.md) and [AI for developers](../ai-for-developers/README.md)

### Path 2: Node backend lead

1. [Async JavaScript](../javascript/async.md) and [JavaScript](../javascript/README.md)
2. [Node.js](../node/README.md) and [Node programs](../node/programs.md)
3. [Express](../express/README.md)
4. [TypeScript](../typescript/README.md)
5. [HTTP and networking](../http-networking/README.md)
6. [Security](../security/README.md)
7. [SQL](../sql/README.md) and [SQL Server](../sql/sql-server.md)
8. [PostgreSQL](../postgresql/README.md) and [DynamoDB](../aws/dynamodb.md)
9. [Redis and caching](../redis-caching/README.md)
10. [AWS](../aws/README.md) and [messaging](../messaging/README.md)
11. [Microservices](../microservices/README.md) and [payments](../payments/README.md)
12. [System design](../system-design/README.md)
13. [Low-level design](../low-level-design/README.md) and [design patterns](../design-patterns/README.md)
14. [OS and concurrency](../os-concurrency/README.md)
15. [DSA](../dsa/README.md)
16. [Testing](../testing/README.md), [Git, CI/CD and DevOps](../git-cicd-devops/README.md) and [Docker and Kubernetes](../docker-kubernetes/README.md)
17. [GraphQL](../graphql/README.md)
18. [Behavioral and leadership](../behavioral-leadership/README.md)

### Path 3: Frontend-heavy lead

1. [JavaScript](../javascript/README.md) and [async JavaScript](../javascript/async.md)
2. [JavaScript programs](../javascript/programs.md) and [browser APIs](../javascript/browser-apis.md)
3. [TypeScript](../typescript/README.md)
4. [React](../react/README.md), [hooks](../react/hooks.md), [performance](../react/performance.md) and [React 19](../react/react-19.md)
5. [Frontend machine coding](../machine-coding/README.md)
6. [Frontend system design](../frontend-system-design/README.md)
7. [Web performance](../web-performance/README.md)
8. [Next.js](../next/README.md)
9. [Redux](../redux/README.md) and [TanStack Query](../react-query/README.md)
10. [HTML](../html/README.md), [CSS](../css/README.md) and [Tailwind](../tailwind/README.md)
11. [Testing](../testing/README.md)
12. [HTTP and networking](../http-networking/README.md), [security](../security/README.md) and [GraphQL](../graphql/README.md)
13. [Microfrontends](../react/microfrontends.md)
14. [System design](../system-design/README.md) (at least the framework and 4 designs)
15. [DSA](../dsa/README.md)
16. [Behavioral and leadership](../behavioral-leadership/README.md) and [AI for developers](../ai-for-developers/README.md)

### Path 4: Java and Spring backend lead

This repository has no Spring guide. Use [Java](../java/README.md) and [Hibernate](../java/hibernate.md) for the language and persistence layer, and add Spring documentation separately.

1. [Java](../java/README.md)
2. [Hibernate and JPA](../java/hibernate.md)
3. [OOP](../oop/README.md), [SOLID](../solid/README.md) and [design patterns](../design-patterns/README.md)
4. [SQL](../sql/README.md), [SQL Server](../sql/sql-server.md) and [PostgreSQL](../postgresql/README.md)
5. [OS and concurrency](../os-concurrency/README.md)
6. [Microservices](../microservices/README.md) and [messaging](../messaging/README.md)
7. [System design](../system-design/README.md)
8. [Low-level design](../low-level-design/README.md)
9. [HTTP and networking](../http-networking/README.md) and [security](../security/README.md)
10. [AWS](../aws/README.md) and [DynamoDB](../aws/dynamodb.md)
11. [Redis and caching](../redis-caching/README.md)
12. [Docker and Kubernetes](../docker-kubernetes/README.md) and [Git, CI/CD and DevOps](../git-cicd-devops/README.md)
13. [Testing](../testing/README.md)
14. [DSA](../dsa/README.md)
15. [Node.js](../node/README.md) and [JavaScript](../javascript/README.md) (for full-stack roles that include a Node or React service)
16. [Behavioral and leadership](../behavioral-leadership/README.md)

## Notes on the estimates

- Hours assume you already know the basics of Node.js, React, AWS messaging and SQL Server. A beginner would need 1.5 to 2 times longer.
- Priority changes with the role. A frontend-heavy role raises React, TypeScript, machine coding and frontend system design; a backend role raises system design, databases and messaging.
- A guide marked Must does not mean read every question. Use [top-questions.md](top-questions.md) to find the questions that matter, then read the remaining sections only if time allows.
