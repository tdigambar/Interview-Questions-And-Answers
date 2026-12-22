# Top Interview Questions

About 110 questions that come up most often in senior, lead and staff-track full-stack interviews, grouped by area. Each row links to the exact heading in the guide that answers it.

The frequency and difficulty tags are editorial judgment based on typical interview loops for a 12+ year candidate with a MERN, Node.js, AWS and SQL Server background. They are not measured data. Treat "Very common" as "prepare a clear spoken answer", "Common" as "know it well", and "Occasional" as "know the outline".

Tags: frequency is Very common, Common or Occasional. Difficulty is Basic, Intermediate or Advanced. At lead level, expect Basic questions to be asked quickly and followed by deeper probes.

## Table of Contents

- [JavaScript and TypeScript](#javascript-and-typescript)
- [Async JavaScript and the event loop](#async-javascript-and-the-event-loop)
- [React, Next.js and state management](#react-nextjs-and-state-management)
- [Frontend machine coding and frontend system design](#frontend-machine-coding-and-frontend-system-design)
- [Node.js and Express](#nodejs-and-express)
- [Databases](#databases)
- [HTTP, APIs and GraphQL](#http-apis-and-graphql)
- [System design](#system-design)
- [AWS and messaging](#aws-and-messaging)
- [Security](#security)
- [Architecture, patterns, low-level design and payments](#architecture-patterns-low-level-design-and-payments)
- [Data structures and algorithms](#data-structures-and-algorithms)
- [Testing and DevOps](#testing-and-devops)
- [Behavioral and leadership](#behavioral-and-leadership)
- [AI-assisted development](#ai-assisted-development)

## JavaScript and TypeScript

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 1 | What is a closure, and where have you used one in production code? | [JavaScript #12](../javascript/README.md#12-what-are-closures-in-javascript) | Very common | Intermediate |
| 2 | How do var, let and const differ, and what is the temporal dead zone? | [JavaScript #3](../javascript/README.md#3-what-is-the-difference-between-var-let-and-const) | Very common | Basic |
| 3 | How is `this` determined, and how do arrow functions change it? | [JavaScript #14](../javascript/README.md#14-what-is-the-this-keyword-in-javascript) | Very common | Intermediate |
| 4 | What is the difference between call, apply and bind? | [JavaScript #15](../javascript/README.md#15-what-is-the-difference-between-call-apply-and-bind) | Very common | Intermediate |
| 5 | What is the difference between `==` and `===`, and how does coercion work? | [JavaScript #6](../javascript/README.md#6-what-is-the-difference-between--and-) | Very common | Basic |
| 6 | Implement debounce (with cancel and flush) and throttle. | [JS programs #65](../javascript/programs.md#65-debounce-leading-trailing-cancel-flush) | Very common | Intermediate |
| 7 | Implement `map`, `filter`, `reduce` and `bind` as polyfills. | [JS programs #68](../javascript/programs.md#68-array-map-filter-and-reduce-polyfills) | Common | Intermediate |
| 8 | What is the difference between interface and type in TypeScript? | [TypeScript #4](../typescript/README.md#4-what-is-the-difference-between-interface-and-type) | Common | Basic |
| 9 | How do generics and constraints work? Write a typed utility. | [TypeScript #15](../typescript/README.md#15-what-are-generics-and-how-do-constraints-work) | Common | Intermediate |

## Async JavaScript and the event loop

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 10 | Explain the JavaScript event loop, microtasks and macrotasks. | [Async JS #6](../javascript/async.md#6-what-is-the-event-loop-in-javascript) | Very common | Intermediate |
| 11 | Predict the output of a mix of setTimeout, promises and sync logs. | [JS programs #83](../javascript/programs.md#83-event-loop-order) | Very common | Intermediate |
| 12 | How do promises and async/await work, and how do you handle errors in them? | [Async JS #3](../javascript/async.md#3-what-are-promises-and-asyncawait-in-javascript) | Very common | Basic |
| 13 | How do you cancel or time out async work with AbortController? | [Async JS #4](../javascript/async.md#4-how-do-you-cancel-or-time-out-async-work-with-abortcontroller) | Common | Intermediate |
| 14 | Run N async tasks with a concurrency limit (promise pool). | [JS programs #73](../javascript/programs.md#73-promise-pool-with-a-concurrency-limit) | Very common | Advanced |

## React, Next.js and state management

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 15 | What is the virtual DOM, and how does reconciliation decide what to update? | [React #4](../react/README.md#4-what-is-the-virtual-dom-and-how-does-it-improve-performance) | Very common | Basic |
| 16 | Why do keys matter in lists? | [React perf #2](../react/performance.md#2-what-are-keys-in-react-and-why-are-they-important) | Very common | Basic |
| 17 | What are the rules of hooks, and why do they exist? | [Hooks #1](../react/hooks.md#1-what-are-the-rules-of-hooks) | Very common | Basic |
| 18 | Why does my useEffect loop forever, and when should you not use useEffect? | [Hooks #7](../react/hooks.md#7-why-does-my-useeffect-run-in-an-infinite-loop) | Very common | Intermediate |
| 19 | What is the difference between useMemo, useCallback and React.memo? | [Hooks #10](../react/hooks.md#10-what-is-the-difference-between-usecallback-and-usememo) | Very common | Intermediate |
| 20 | How do you find and prevent unnecessary re-renders? | [React perf #7](../react/performance.md#7-how-do-you-prevent-unnecessary-re-renders-and-optimize-react-performance) | Very common | Intermediate |
| 21 | How do error boundaries work, and what do they not catch? | [React #24](../react/README.md#24-what-is-error-boundary) | Common | Intermediate |
| 22 | What are Server Components and Server Actions? | [React 19 #8](../react/react-19.md#8-what-are-server-components-and-server-actions) | Common | Advanced |
| 23 | Redux, Context or Zustand: when do you choose which? | [Redux #28](../redux/README.md#28-redux-vs-context-vs-zustand-when-should-you-use-which) | Common | Intermediate |
| 24 | What are the rendering strategies in Next.js (SSR, SSG, ISR, streaming)? | [Next.js #26](../next/README.md#26-what-are-the-rendering-strategies-in-nextjs) | Common | Intermediate |

## Frontend machine coding and frontend system design

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 25 | How do you spend a 60 to 90 minute machine-coding round? | [Machine coding #2](../machine-coding/README.md#2-a-60-to-90-minute-plan) | Very common | Intermediate |
| 26 | Build an autocomplete with debounce, cancellation and keyboard navigation. | [Machine coding #14](../machine-coding/README.md#14-autocomplete-with-debounce-cancellation-and-keyboard-navigation) | Very common | Intermediate |
| 27 | Build a todo list with filters and persistence. | [Machine coding #13](../machine-coding/README.md#13-todo-list-with-filters-and-persistence) | Very common | Basic |
| 28 | Build a modal with focus trap and portal. | [Machine coding #19](../machine-coding/README.md#19-modal-dialog-with-focus-trap-and-portal) | Common | Intermediate |
| 29 | What framework do you use for a frontend system design round? | [Frontend SD #1](../frontend-system-design/README.md#1-the-radio-framework-and-a-45-minute-plan) | Very common | Intermediate |
| 30 | Design a news feed with infinite scroll and optimistic updates. | [Frontend SD #15](../frontend-system-design/README.md#15-news-feed-with-infinite-scroll-and-optimistic-updates) | Common | Advanced |

## Node.js and Express

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 31 | Is Node.js single-threaded? | [Node #3](../node/README.md#3-is-nodejs-single-threaded) | Very common | Basic |
| 32 | Explain the Node.js event loop phases. | [Node #20](../node/README.md#20-explain-the-nodejs-event-loop-and-its-phases) | Very common | Intermediate |
| 33 | What is the order of process.nextTick, promises, setTimeout 0 and setImmediate? | [Node #21](../node/README.md#21-what-is-the-order-of-processnexttick-promises-settimeout0-and-setimmediate) | Very common | Intermediate |
| 34 | What is backpressure in Node.js streams, and why use pipeline instead of pipe? | [Node #26](../node/README.md#26-what-is-backpressure-and-why-use-pipeline-instead-of-pipe) | Common | Advanced |
| 35 | How do you avoid blocking the event loop? | [Node #24](../node/README.md#24-how-do-you-avoid-blocking-the-event-loop) | Very common | Intermediate |
| 36 | How do you handle errors in Node.js (sync, async, process-level)? | [Node #27](../node/README.md#27-how-do-you-handle-errors-in-nodejs) | Very common | Intermediate |
| 37 | How do you find and fix a memory leak in a Node service? | [Node #41](../node/README.md#41-how-do-you-find-and-fix-memory-leaks) | Common | Advanced |
| 38 | How do you shut down a Node service gracefully? | [Node #37](../node/README.md#37-how-do-you-shut-down-a-nodejs-service-gracefully) | Common | Intermediate |
| 39 | What is middleware in Express, and how does ordering matter? | [Express #3](../express/README.md#3-what-is-middleware-in-express) | Very common | Basic |
| 40 | How do you handle errors in Express? | [Express #13](../express/README.md#13-how-do-you-handle-errors-in-express) | Very common | Intermediate |

## Databases

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 41 | What join types exist, and when do you use each? | [SQL #7](../sql/README.md#7-what-join-types-exist) | Very common | Basic |
| 42 | What is the difference between WHERE and HAVING? | [SQL #5](../sql/README.md#5-what-is-the-difference-between-where-and-having) | Very common | Basic |
| 43 | Find the nth highest salary. | [SQL #18](../sql/README.md#18-how-do-you-find-the-nth-highest-salary) | Very common | Intermediate |
| 44 | Find and delete duplicate rows. | [SQL #19](../sql/README.md#19-how-do-you-find-and-delete-duplicate-rows) | Very common | Intermediate |
| 45 | How do ROW_NUMBER, RANK and DENSE_RANK differ? | [SQL #15](../sql/README.md#15-what-window-functions-exist-and-how-do-row_number-rank-and-dense_rank-differ) | Very common | Intermediate |
| 46 | How do indexes work, and how do you design a composite index? | [SQL #26](../sql/README.md#26-how-do-indexes-work-and-how-do-you-design-a-composite-index) | Very common | Intermediate |
| 47 | What are the isolation levels and which anomalies does each allow? | [SQL #31](../sql/README.md#31-what-are-the-isolation-levels-and-which-anomalies-does-each-allow) | Very common | Advanced |
| 48 | What is parameter sniffing in SQL Server, and how do you fix it? | [SQL Server #12](../sql/sql-server.md#12-what-is-parameter-sniffing-and-how-do-you-fix-it) | Common | Advanced |
| 49 | What is a deadlock, and how do you prevent it? | [SQL #33](../sql/README.md#33-what-is-a-deadlock-and-how-do-you-prevent-it) | Common | Advanced |
| 50 | When do you embed and when do you reference in MongoDB? | [MongoDB #16](../mongodb/README.md#16-when-do-you-embed-and-when-do-you-reference) | Common | Intermediate |
| 51 | What is the difference between Query and Scan in DynamoDB? | [DynamoDB #6](../aws/dynamodb.md#6-what-is-the-difference-between-query-and-scan) | Very common | Basic |
| 52 | What is single-table design in DynamoDB, and when should you avoid it? | [DynamoDB #29](../aws/dynamodb.md#29-what-is-single-table-design-and-when-should-you-avoid-it) | Common | Advanced |
| 53 | How do you design partition keys and avoid hot partitions? | [DynamoDB #27](../aws/dynamodb.md#27-how-do-you-design-good-partition-keys-and-avoid-hot-partitions) | Common | Advanced |

## HTTP, APIs and GraphQL

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 54 | What happens when you type a URL and press Enter? | [HTTP #1](../http-networking/README.md#1-what-happens-when-you-type-a-url-in-the-browser-and-press-enter) | Very common | Basic |
| 55 | Which HTTP methods are safe and idempotent? | [HTTP #2](../http-networking/README.md#2-what-are-the-main-http-methods-and-which-are-safe-and-idempotent) | Very common | Basic |
| 56 | When do you return 400, 401, 403, 404, 409, 422, 429 and the 5xx codes? | [HTTP #4](../http-networking/README.md#4-when-do-you-use-400-401-403-404-409-422-429-and-the-5xx-codes) | Very common | Basic |
| 57 | How do you model resources and name URLs in a REST API? | [HTTP #21](../http-networking/README.md#21-how-do-you-model-resources-and-name-urls-in-a-rest-api) | Very common | Intermediate |
| 58 | How does CORS work, including preflight requests? | [HTTP #29](../http-networking/README.md#29-how-does-cors-work-including-preflight-requests) | Very common | Intermediate |
| 59 | What is an idempotency key and how do you implement it? | [HTTP #27](../http-networking/README.md#27-what-is-an-idempotency-key-and-how-do-you-implement-it) | Very common | Intermediate |
| 60 | What is the N+1 problem in GraphQL, and how does DataLoader solve it? | [GraphQL #11](../graphql/README.md#11-what-is-the-n1-problem-and-how-does-dataloader-solve-it) | Common | Intermediate |

## System design

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 61 | How do you structure a system design answer? | [System design #1](../system-design/README.md#1-how-do-you-structure-a-system-design-answer) | Very common | Basic |
| 62 | How do you do back-of-envelope estimation? | [System design #2](../system-design/README.md#2-how-do-you-do-back-of-envelope-estimation) | Common | Intermediate |
| 63 | What are the caching strategies, and how do you invalidate a cache? | [System design #5](../system-design/README.md#5-what-are-the-caching-strategies-and-how-do-you-invalidate-a-cache) | Very common | Intermediate |
| 64 | How do you choose between SQL and NoSQL? | [System design #7](../system-design/README.md#7-sql-vs-nosql-how-do-you-choose) | Very common | Intermediate |
| 65 | What are replication and sharding? | [System design #8](../system-design/README.md#8-what-are-replication-and-sharding) | Very common | Intermediate |
| 66 | What are the rate-limiting algorithms? | [System design #14](../system-design/README.md#14-what-are-the-rate-limiting-algorithms) | Very common | Intermediate |
| 67 | Design a URL shortener. | [System design #19](../system-design/README.md#19-design-a-url-shortener) | Very common | Basic |
| 68 | Design a payment system. | [System design #28](../system-design/README.md#28-design-a-payment-system) | Common | Advanced |

## AWS and messaging

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 69 | What is a Lambda cold start, and how do you control concurrency? | [AWS #21](../aws/README.md#21-what-is-a-lambda-cold-start-and-how-do-you-control-concurrency) | Very common | Intermediate |
| 70 | What is the difference between SNS and SQS, and what is fan-out? | [AWS #34](../aws/README.md#34-what-is-the-difference-between-sns-and-sqs-and-what-is-fan-out) | Very common | Intermediate |
| 71 | How do SQS standard and FIFO queues differ? | [Messaging #24](../messaging/README.md#24-what-is-the-difference-between-sqs-standard-and-fifo-queues) | Very common | Intermediate |
| 72 | What is partial batch failure reporting for Lambda and SQS? | [Messaging #30](../messaging/README.md#30-what-is-partial-batch-failure-reporting-for-lambda-and-sqs) | Common | Advanced |
| 73 | How do you build an idempotent consumer and deduplicate messages? | [Messaging #17](../messaging/README.md#17-how-do-you-build-an-idempotent-consumer-and-deduplicate-messages) | Very common | Intermediate |
| 74 | Messages are processed twice. How do you investigate and fix it? | [Messaging #54](../messaging/README.md#54-messages-are-being-processed-twice-how-do-you-investigate-and-fix-it) | Common | Advanced |
| 75 | How do you choose between SQS, SNS, EventBridge, Kinesis and Kafka? | [Messaging #60](../messaging/README.md#60-how-do-you-choose-between-sqs-sns-eventbridge-kinesis-and-kafka) | Common | Advanced |
| 76 | What is a cache stampede, and how do you prevent it? | [Redis #10](../redis-caching/README.md#10-what-is-a-cache-stampede-thundering-herd-and-how-do-you-prevent-it) | Common | Intermediate |
| 77 | Compare cache-aside, read-through, write-through and write-behind. | [Redis #3](../redis-caching/README.md#3-compare-cache-aside-read-through-write-through-write-behind-and-refresh-ahead) | Very common | Intermediate |

## Security

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 78 | What is XSS, and how do you prevent it? | [Security #7](../security/README.md#7-what-is-cross-site-scripting-xss-and-how-do-you-prevent-it) | Very common | Basic |
| 79 | What is CSRF, and how do you prevent it? | [Security #9](../security/README.md#9-what-is-csrf-and-how-do-you-prevent-it) | Very common | Basic |
| 80 | What are common JWT pitfalls? | [Security #29](../security/README.md#29-what-are-common-jwt-pitfalls) | Very common | Intermediate |
| 81 | Where should tokens be stored in a browser app? | [Security #30](../security/README.md#30-where-should-tokens-be-stored-in-a-browser-app) | Very common | Intermediate |
| 82 | How do OAuth 2.0, OIDC and PKCE work? | [Security #28](../security/README.md#28-how-do-oauth-20--21-oidc-and-pkce-work) | Common | Advanced |
| 83 | How do you prevent SQL injection? | [Security #21](../security/README.md#21-what-is-sql-injection-and-how-do-you-prevent-it) | Very common | Basic |
| 84 | How do you secure an API end to end? | [Security #31](../security/README.md#31-how-do-you-secure-an-api) | Very common | Intermediate |

## Architecture, patterns, low-level design and payments

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 85 | Monolith, modular monolith or microservices: how do you choose? | [Microservices #2](../microservices/README.md#2-what-is-the-difference-between-monolith-modular-monolith-and-microservices) | Very common | Intermediate |
| 86 | What is the saga pattern? | [Microservices #12](../microservices/README.md#12-what-is-the-saga-pattern) | Very common | Advanced |
| 87 | What is the transactional outbox pattern? | [Microservices #13](../microservices/README.md#13-what-is-the-transactional-outbox-pattern) | Common | Advanced |
| 88 | Explain each SOLID principle with an example. | [SOLID #1](../solid/README.md#1-single-responsibility-principle-srp) | Very common | Basic |
| 89 | How do you start a low-level design problem? | [LLD #2](../low-level-design/README.md#2-how-do-you-start-an-lld-problem) | Very common | Intermediate |
| 90 | Design a parking lot. | [LLD #1](../low-level-design/README.md#1-parking-lot) | Very common | Intermediate |
| 91 | How do you handle concurrency in a booking system? | [LLD #10](../low-level-design/README.md#10-how-do-you-handle-concurrency-in-a-booking-system) | Common | Advanced |
| 92 | How do you make a payment API safe to retry? | [Payments #13](../payments/README.md#13-how-do-you-make-a-payment-api-safe-to-retry-idempotency-keys) | Very common | Intermediate |
| 93 | How do you prevent duplicate charges? | [Payments #14](../payments/README.md#14-how-do-you-prevent-duplicate-charges-and-double-spending) | Very common | Advanced |

## Data structures and algorithms

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 94 | Two pointers and sliding window: when do you use each? | [DSA #7](../dsa/README.md#7-what-is-the-sliding-window-technique) | Very common | Intermediate |
| 95 | How do you traverse a graph with BFS and DFS? | [DSA #19](../dsa/README.md#19-how-do-you-represent-a-graph-and-traverse-it-with-bfs-and-dfs) | Very common | Intermediate |
| 96 | How does binary search work, and what are its common variants? | [DSA #27](../dsa/README.md#27-what-are-common-binary-search-variants) | Very common | Intermediate |
| 97 | How do you design an LRU cache in O(1)? | [DSA #35](../dsa/README.md#35-how-do-you-design-an-lru-cache) | Very common | Intermediate |

## Testing and DevOps

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 98 | What is the test pyramid, and how does it differ from the testing trophy? | [Testing #2](../testing/README.md#2-what-is-the-test-pyramid-and-how-does-it-differ-from-the-testing-trophy) | Common | Intermediate |
| 99 | How do you handle flaky tests? | [Testing #50](../testing/README.md#50-what-is-a-good-policy-for-flaky-tests) | Common | Intermediate |
| 100 | What is the difference between merge, rebase and squash merge? | [Git/CI-CD #3](../git-cicd-devops/README.md#3-what-is-the-difference-between-merge-rebase-and-squash-merge) | Very common | Basic |
| 101 | How do you run a zero-downtime database migration? | [Git/CI-CD #63](../git-cicd-devops/README.md#63-how-do-you-run-a-zero-downtime-database-migration) | Common | Advanced |
| 102 | What is the difference between a Docker image and a container? | [Docker/K8s #2](../docker-kubernetes/README.md#2-what-is-the-difference-between-an-image-and-a-container) | Very common | Basic |

## Behavioral and leadership

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 103 | Tell me about yourself. | [Behavioral #5](../behavioral-leadership/README.md#5-tell-me-about-yourself) | Very common | Basic |
| 104 | Walk me through the architecture of a project you led. | [Behavioral #6](../behavioral-leadership/README.md#6-walk-me-through-the-architecture-of-a-project-you-led) | Very common | Advanced |
| 105 | How do you structure answers with STAR or CARL? | [Behavioral #1](../behavioral-leadership/README.md#1-how-should-i-structure-answers-with-star-or-carl) | Very common | Basic |
| 106 | Why are you leaving your current job? | [Behavioral #7](../behavioral-leadership/README.md#7-why-are-you-leaving-your-current-job) | Very common | Basic |
| 107 | How do you handle disagreement with a manager or architect? | [Behavioral #18](../behavioral-leadership/README.md#18-how-do-you-handle-disagreement-with-a-manager-or-architect) | Very common | Intermediate |
| 108 | How do you handle an underperforming engineer? | [Behavioral #20](../behavioral-leadership/README.md#20-how-do-you-handle-an-underperforming-engineer) | Very common | Intermediate |
| 109 | Tell me about a production incident you handled. | [Behavioral #27](../behavioral-leadership/README.md#27-tell-me-about-a-production-incident-you-handled) | Very common | Intermediate |
| 110 | How do you answer expected-salary and notice-period questions? | [Behavioral #49](../behavioral-leadership/README.md#49-how-do-you-answer-expected-salary-questions) | Very common | Basic |

## AI-assisted development

| # | Question | Where to read | Frequency | Difficulty |
|---|----------|---------------|-----------|------------|
| 111 | How do you use Copilot, Cursor, Kiro and agents responsibly? | [Behavioral #38](../behavioral-leadership/README.md#38-how-do-you-use-copilot-cursor-kiro-and-agents-responsibly) | Very common | Intermediate |
| 112 | How do you review AI-generated code? | [Behavioral #39](../behavioral-leadership/README.md#39-how-do-you-review-ai-generated-code) | Very common | Intermediate |
| 113 | What are the security and IP risks of AI tools? | [Behavioral #41](../behavioral-leadership/README.md#41-what-are-the-security-and-ip-risks-of-ai-tools) | Common | Intermediate |
| 114 | What is RAG, and when would you use it in a product feature? | [AI #40](../ai-for-developers/README.md#40-what-is-the-architecture-of-a-rag-system) | Common | Intermediate |
| 115 | What is prompt injection, and how do you mitigate it? | [AI #45](../ai-for-developers/README.md#45-how-do-you-defend-an-llm-application-against-prompt-injection-and-jailbreaks) | Common | Advanced |
| 116 | How would you answer "how do you use AI in your daily work" as a tech lead? | [AI #29](../ai-for-developers/README.md#29-how-would-you-answer-how-do-you-use-ai-in-your-daily-work-as-a-tech-lead) | Very common | Intermediate |

## Next steps

- Pick the 30 rows tagged Very common in your weakest areas and answer each aloud in under two minutes.
- Use [study-plans.md](study-plans.md) to schedule them and [progress-tracker.md](progress-tracker.md) to record results.
- Use [round-types.md](round-types.md) to decide which areas matter for a given interview loop.
