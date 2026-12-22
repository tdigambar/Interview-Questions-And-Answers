# Progress Tracker

Copy this file into your own notes (or tick boxes in place on a personal branch) and update it after every study session. It lists every guide and its major sections as a checklist, plus drills and a mock-interview log. Do not tick a section until you can explain its key questions aloud without reading.

## Table of Contents

- [How to use this tracker](#how-to-use-this-tracker)
- [Guide checklist](#guide-checklist)
- [Programs and drills](#programs-and-drills)
- [Study-guide files](#study-guide-files)
- [Mock interview log](#mock-interview-log)
- [Weekly review](#weekly-review)
- [Real interview log](#real-interview-log)

## How to use this tracker

1. Tick a section after the read, code and explain-aloud passes are done (see the daily rhythm in [study-plans.md](study-plans.md#daily-rhythm)).
2. Mark weak sections with a note and revisit them with the spaced repetition schedule.
3. Log each mock interview in the table below the same day, with one concrete fix.
4. Review the log every Sunday and adjust the next week's plan.

Confidence scale used in the logs: 1 = cannot answer, 2 = partial, 3 = answer with prompts, 4 = answer cleanly, 5 = can teach it.

## Guide checklist

Section links go to the major sections (H2 headings) of each guide. For machine coding and low-level design, individual problems are listed.
### Languages and core web

- [ ] [JavaScript](../javascript/README.md)
  - [ ] [Fundamentals](../javascript/README.md#fundamentals)
  - [ ] [Functions, Closures and `this`](../javascript/README.md#functions-closures-and-this)
  - [ ] [Objects, Arrays and Copying](../javascript/README.md#objects-arrays-and-copying)
  - [ ] [Prototypes and Classes](../javascript/README.md#prototypes-and-classes)
  - [ ] [ES6+ Syntax, Modules and Symbols](../javascript/README.md#es6-syntax-modules-and-symbols)
  - [ ] [Collections](../javascript/README.md#collections)
  - [ ] [Error Handling](../javascript/README.md#error-handling)
  - [ ] [Engines and Compatibility](../javascript/README.md#engines-and-compatibility)
  - [ ] [Modern Built-ins](../javascript/README.md#modern-built-ins)
- [ ] [Async JavaScript](../javascript/async.md)
  - [ ] [Callbacks, Promises and async/await](../javascript/async.md#callbacks-promises-and-asyncawait)
  - [ ] [Event Loop and Microtasks](../javascript/async.md#event-loop-and-microtasks)
  - [ ] [Generators and Async Iterators](../javascript/async.md#generators-and-async-iterators)
  - [ ] [Newer Promise APIs](../javascript/async.md#newer-promise-apis)
- [ ] [Browser APIs](../javascript/browser-apis.md)
  - [ ] [DOM Events](../javascript/browser-apis.md#dom-events)
  - [ ] [Cookies and Web Storage](../javascript/browser-apis.md#cookies-and-web-storage)
  - [ ] [Background Work](../javascript/browser-apis.md#background-work)
  - [ ] [Browser Security](../javascript/browser-apis.md#browser-security)
- [ ] [JavaScript programs](../javascript/programs.md)
  - [ ] [1. Strings](../javascript/programs.md#1-strings)
  - [ ] [2. Arrays](../javascript/programs.md#2-arrays)
  - [ ] [3. Numbers and Math](../javascript/programs.md#3-numbers-and-math)
  - [ ] [4. Objects and JSON](../javascript/programs.md#4-objects-and-json)
  - [ ] [5. Data Structures and Algorithms](../javascript/programs.md#5-data-structures-and-algorithms)
  - [ ] [6. Functions and Language Internals](../javascript/programs.md#6-functions-and-language-internals)
  - [ ] [7. Async JavaScript](../javascript/programs.md#7-async-javascript)
  - [ ] [8. Output Prediction Puzzles](../javascript/programs.md#8-output-prediction-puzzles)
  - [ ] [9. Interview Checklist](../javascript/programs.md#9-interview-checklist)
- [ ] [TypeScript](../typescript/README.md)
  - [ ] [Basic Level](../typescript/README.md#basic-level)
  - [ ] [Intermediate Level](../typescript/README.md#intermediate-level)
  - [ ] [Advanced Level](../typescript/README.md#advanced-level)
- [ ] [HTML](../html/README.md)
  - [ ] [Basic Level](../html/README.md#basic-level)
  - [ ] [Intermediate Level](../html/README.md#intermediate-level)
  - [ ] [Advanced Level](../html/README.md#advanced-level)
- [ ] [CSS](../css/README.md)
  - [ ] [Basic Level](../css/README.md#basic-level)
  - [ ] [Intermediate Level](../css/README.md#intermediate-level)
  - [ ] [Advanced Level](../css/README.md#advanced-level)
- [ ] [Tailwind CSS](../tailwind/README.md)
  - [ ] [Basic Level](../tailwind/README.md#basic-level)
  - [ ] [Intermediate Level](../tailwind/README.md#intermediate-level)
  - [ ] [Advanced Level](../tailwind/README.md#advanced-level)

### React and frontend

- [ ] [React](../react/README.md)
  - [ ] [Basics](../react/README.md#basics)
  - [ ] [State, Data Flow and Forms](../react/README.md#state-data-flow-and-forms)
  - [ ] [Component Patterns and Refs](../react/README.md#component-patterns-and-refs)
  - [ ] [Routing](../react/README.md#routing)
  - [ ] [Quality and Best Practices](../react/README.md#quality-and-best-practices)
  - [ ] [Coding Exercises](../react/README.md#coding-exercises)
  - [ ] [Architecture and Tooling](../react/README.md#architecture-and-tooling)
- [ ] [React hooks](../react/hooks.md)
  - [ ] [Fundamentals](../react/hooks.md#fundamentals)
  - [ ] [Effects](../react/hooks.md#effects)
  - [ ] [Memoization and Concurrent Hooks](../react/hooks.md#memoization-and-concurrent-hooks)
  - [ ] [Custom and Advanced Hooks](../react/hooks.md#custom-and-advanced-hooks)
- [ ] [React performance](../react/performance.md)
  - [ ] [How React Renders](../react/performance.md#how-react-renders)
  - [ ] [Preventing Unnecessary Renders](../react/performance.md#preventing-unnecessary-renders)
  - [ ] [Development Tools](../react/performance.md#development-tools)
- [ ] [React 19](../react/react-19.md)
  - [ ] [Actions and Forms](../react/react-19.md#actions-and-forms)
  - [ ] [New APIs and Behavior](../react/react-19.md#new-apis-and-behavior)
  - [ ] [Server and Compiler](../react/react-19.md#server-and-compiler)
- [ ] [Microfrontends](../react/microfrontends.md)
  - [ ] [Basic](../react/microfrontends.md#basic)
  - [ ] [Intermediate](../react/microfrontends.md#intermediate)
  - [ ] [Advanced](../react/microfrontends.md#advanced)
- [ ] [Redux](../redux/README.md)
  - [ ] [Basic](../redux/README.md#basic)
  - [ ] [Intermediate](../redux/README.md#intermediate)
  - [ ] [Advanced](../redux/README.md#advanced)
- [ ] [TanStack Query](../react-query/README.md)
  - [ ] [Basic](../react-query/README.md#basic)
  - [ ] [Intermediate](../react-query/README.md#intermediate)
  - [ ] [Advanced](../react-query/README.md#advanced)
- [ ] [Next.js](../next/README.md)
  - [ ] [Basic Level](../next/README.md#basic-level)
  - [ ] [Intermediate Level](../next/README.md#intermediate-level)
  - [ ] [Advanced Level](../next/README.md#advanced-level)
  - [ ] [Production and Operations](../next/README.md#production-and-operations)
  - [ ] [Scenario-Based Questions](../next/README.md#scenario-based-questions)
- [ ] [Web performance](../web-performance/README.md)
  - [ ] [Fundamentals and Measurement](../web-performance/README.md#fundamentals-and-measurement)
  - [ ] [Loading and Networking](../web-performance/README.md#loading-and-networking)
  - [ ] [JavaScript and the Main Thread](../web-performance/README.md#javascript-and-the-main-thread)
  - [ ] [Architecture and Tooling](../web-performance/README.md#architecture-and-tooling)
- [ ] [Frontend machine coding](../machine-coding/README.md)
  - [ ] [Approach](../machine-coding/README.md#approach)
  - [ ] [Reusable Hooks](../machine-coding/README.md#reusable-hooks)
  - [ ] [Core Problems](../machine-coding/README.md#core-problems)
    - [ ] [13. Todo list with filters and persistence](../machine-coding/README.md#13-todo-list-with-filters-and-persistence)
    - [ ] [14. Autocomplete with debounce, cancellation and keyboard navigation](../machine-coding/README.md#14-autocomplete-with-debounce-cancellation-and-keyboard-navigation)
    - [ ] [15. Infinite scroll and pagination](../machine-coding/README.md#15-infinite-scroll-and-pagination)
    - [ ] [16. Star rating](../machine-coding/README.md#16-star-rating)
    - [ ] [17. Accordion](../machine-coding/README.md#17-accordion)
    - [ ] [18. Tabs](../machine-coding/README.md#18-tabs)
    - [ ] [19. Modal dialog with focus trap and portal](../machine-coding/README.md#19-modal-dialog-with-focus-trap-and-portal)
    - [ ] [20. Toast notification system](../machine-coding/README.md#20-toast-notification-system)
    - [ ] [21. Tooltip and popover positioning](../machine-coding/README.md#21-tooltip-and-popover-positioning)
    - [ ] [22. Nested comments with recursion](../machine-coding/README.md#22-nested-comments-with-recursion)
    - [ ] [23. File and folder tree explorer](../machine-coding/README.md#23-file-and-folder-tree-explorer)
    - [ ] [24. Data table with sorting, filtering and pagination](../machine-coding/README.md#24-data-table-with-sorting-filtering-and-pagination)
    - [ ] [25. Image carousel](../machine-coding/README.md#25-image-carousel)
    - [ ] [26. Tic-tac-toe](../machine-coding/README.md#26-tic-tac-toe)
    - [ ] [27. Multi-step form with validation](../machine-coding/README.md#27-multi-step-form-with-validation)
    - [ ] [28. OTP input](../machine-coding/README.md#28-otp-input)
    - [ ] [29. Drag-and-drop list reorder](../machine-coding/README.md#29-drag-and-drop-list-reorder)
    - [ ] [30. Virtualized list](../machine-coding/README.md#30-virtualized-list)
    - [ ] [31. Undo and redo hook](../machine-coding/README.md#31-undo-and-redo-hook)
    - [ ] [32. Simple state store with useSyncExternalStore](../machine-coding/README.md#32-simple-state-store-with-usesyncexternalstore)
  - [ ] [More Practice Problems](../machine-coding/README.md#more-practice-problems)
    - [ ] [33. Stopwatch and countdown timer](../machine-coding/README.md#33-stopwatch-and-countdown-timer)
    - [ ] [34. Traffic light](../machine-coding/README.md#34-traffic-light)
    - [ ] [35. Progress bar queue](../machine-coding/README.md#35-progress-bar-queue)
    - [ ] [36. Dropdown and multi-select](../machine-coding/README.md#36-dropdown-and-multi-select)
    - [ ] [37. Kanban board](../machine-coding/README.md#37-kanban-board)
  - [ ] [Vanilla JavaScript Variants](../machine-coding/README.md#vanilla-javascript-variants)
- [ ] [Frontend system design](../frontend-system-design/README.md)
  - [ ] [Framework](../frontend-system-design/README.md#framework)
  - [ ] [Worked Designs](../frontend-system-design/README.md#worked-designs)
  - [ ] [Wrap-Up](../frontend-system-design/README.md#wrap-up)

### Node.js backend and APIs

- [ ] [Node.js](../node/README.md)
  - [ ] [Basic Level](../node/README.md#basic-level)
  - [ ] [Intermediate Level](../node/README.md#intermediate-level)
  - [ ] [Advanced Level](../node/README.md#advanced-level)
- [ ] [Node.js programs](../node/programs.md)
  - [ ] [Quick Reference: Common Follow-up Questions](../node/programs.md#quick-reference-common-follow-up-questions)
- [ ] [Express](../express/README.md)
  - [ ] [Basic Level](../express/README.md#basic-level)
  - [ ] [Intermediate Level](../express/README.md#intermediate-level)
  - [ ] [Advanced Level](../express/README.md#advanced-level)
- [ ] [GraphQL](../graphql/README.md)
  - [ ] [Basic](../graphql/README.md#basic)
  - [ ] [Intermediate](../graphql/README.md#intermediate)
  - [ ] [Advanced](../graphql/README.md#advanced)
- [ ] [HTTP and networking](../http-networking/README.md)
  - [ ] [Basic Level](../http-networking/README.md#basic-level)
  - [ ] [Intermediate Level](../http-networking/README.md#intermediate-level)
  - [ ] [Advanced Level](../http-networking/README.md#advanced-level)
- [ ] [Security](../security/README.md)
  - [ ] [Fundamentals](../security/README.md#fundamentals)
  - [ ] [Web Security](../security/README.md#web-security)
  - [ ] [Authentication and Session Management](../security/README.md#authentication-and-session-management)
  - [ ] [API Security](../security/README.md#api-security)
  - [ ] [Cryptography and Transport](../security/README.md#cryptography-and-transport)
  - [ ] [Infrastructure](../security/README.md#infrastructure)
  - [ ] [Process](../security/README.md#process)
- [ ] [Testing](../testing/README.md)
  - [ ] [Fundamentals](../testing/README.md#fundamentals)
  - [ ] [Tools and Practice](../testing/README.md#tools-and-practice)
  - [ ] [Strategy and Leadership](../testing/README.md#strategy-and-leadership)
  - [ ] [AI-Assisted Testing](../testing/README.md#ai-assisted-testing)
  - [ ] [Scenario Questions](../testing/README.md#scenario-questions)

### Data

- [ ] [SQL](../sql/README.md)
  - [ ] [Sample Schema](../sql/README.md#sample-schema)
  - [ ] [Basic Level](../sql/README.md#basic-level)
  - [ ] [Intermediate Level](../sql/README.md#intermediate-level)
  - [ ] [Advanced Level](../sql/README.md#advanced-level)
- [ ] [SQL Server](../sql/sql-server.md)
  - [ ] [Architecture and Storage](../sql/sql-server.md#architecture-and-storage)
  - [ ] [Indexing and Statistics](../sql/sql-server.md#indexing-and-statistics)
  - [ ] [Execution Plans and Tuning](../sql/sql-server.md#execution-plans-and-tuning)
  - [ ] [Concurrency, Locking and Transactions](../sql/sql-server.md#concurrency-locking-and-transactions)
  - [ ] [T-SQL Features and Objects](../sql/sql-server.md#t-sql-features-and-objects)
  - [ ] [High Availability, Backup and Security](../sql/sql-server.md#high-availability-backup-and-security)
  - [ ] [SQL Server from Node.js and Java](../sql/sql-server.md#sql-server-from-nodejs-and-java)
  - [ ] [Classic T-SQL Puzzles](../sql/sql-server.md#classic-t-sql-puzzles)
- [ ] [PostgreSQL](../postgresql/README.md)
  - [ ] [Basic](../postgresql/README.md#basic)
  - [ ] [Intermediate](../postgresql/README.md#intermediate)
  - [ ] [Advanced](../postgresql/README.md#advanced)
- [ ] [MongoDB](../mongodb/README.md)
  - [ ] [Basic Level](../mongodb/README.md#basic-level)
  - [ ] [Intermediate Level](../mongodb/README.md#intermediate-level)
  - [ ] [Advanced Level](../mongodb/README.md#advanced-level)
- [ ] [DynamoDB](../aws/dynamodb.md)
  - [ ] [Basic Level](../aws/dynamodb.md#basic-level)
  - [ ] [Intermediate Level](../aws/dynamodb.md#intermediate-level)
  - [ ] [Advanced Level](../aws/dynamodb.md#advanced-level)
- [ ] [Redis and caching](../redis-caching/README.md)
  - [ ] [Caching Fundamentals](../redis-caching/README.md#caching-fundamentals)
  - [ ] [Redis Fundamentals](../redis-caching/README.md#redis-fundamentals)
  - [ ] [Locks, Rate Limiting and Platform Questions](../redis-caching/README.md#locks-rate-limiting-and-platform-questions)
  - [ ] [Node.js with Redis](../redis-caching/README.md#nodejs-with-redis)
  - [ ] [Scenarios and Design Questions](../redis-caching/README.md#scenarios-and-design-questions)

### Cloud, messaging and architecture

- [ ] [AWS](../aws/README.md)
  - [ ] [Basic Level](../aws/README.md#basic-level)
  - [ ] [Intermediate Level](../aws/README.md#intermediate-level)
  - [ ] [Advanced Level](../aws/README.md#advanced-level)
- [ ] [Messaging](../messaging/README.md)
  - [ ] [Basic Level](../messaging/README.md#basic-level)
  - [ ] [Intermediate Level: Patterns](../messaging/README.md#intermediate-level-patterns)
  - [ ] [Intermediate Level: AWS Messaging](../messaging/README.md#intermediate-level-aws-messaging)
  - [ ] [Advanced Level: Kafka and RabbitMQ](../messaging/README.md#advanced-level-kafka-and-rabbitmq)
  - [ ] [Advanced Level: Scenarios](../messaging/README.md#advanced-level-scenarios)
- [ ] [Microservices](../microservices/README.md)
  - [ ] [Basic Level](../microservices/README.md#basic-level)
  - [ ] [Intermediate Level](../microservices/README.md#intermediate-level)
  - [ ] [Advanced Level](../microservices/README.md#advanced-level)
- [ ] [System design](../system-design/README.md)
  - [ ] [Answering Framework](../system-design/README.md#answering-framework)
  - [ ] [Fundamentals](../system-design/README.md#fundamentals)
  - [ ] [Classic Designs](../system-design/README.md#classic-designs)
  - [ ] [Quick Reference](../system-design/README.md#quick-reference)
- [ ] [Payments](../payments/README.md)
  - [ ] [Basic Level](../payments/README.md#basic-level)
  - [ ] [Intermediate Level](../payments/README.md#intermediate-level)
  - [ ] [Advanced Level](../payments/README.md#advanced-level)
- [ ] [Docker and Kubernetes](../docker-kubernetes/README.md)
  - [ ] [Basic](../docker-kubernetes/README.md#basic)
  - [ ] [Intermediate](../docker-kubernetes/README.md#intermediate)
  - [ ] [Advanced](../docker-kubernetes/README.md#advanced)
- [ ] [Git, CI/CD and DevOps](../git-cicd-devops/README.md)
  - [ ] [Git Fundamentals](../git-cicd-devops/README.md#git-fundamentals)
  - [ ] [Git Day-to-Day Workflows](../git-cicd-devops/README.md#git-day-to-day-workflows)
  - [ ] [Advanced Git and Repository Strategy](../git-cicd-devops/README.md#advanced-git-and-repository-strategy)
  - [ ] [CI/CD Concepts and Pipelines](../git-cicd-devops/README.md#cicd-concepts-and-pipelines)
  - [ ] [DevOps Practices for Leads](../git-cicd-devops/README.md#devops-practices-for-leads)
  - [ ] [AI in the Pipeline](../git-cicd-devops/README.md#ai-in-the-pipeline)
  - [ ] [Scenario Questions](../git-cicd-devops/README.md#scenario-questions)

### Design, fundamentals and algorithms

- [ ] [Design patterns](../design-patterns/README.md)
  - [ ] [Foundations](../design-patterns/README.md#foundations)
  - [ ] [Creational Patterns](../design-patterns/README.md#creational-patterns)
  - [ ] [Structural Patterns](../design-patterns/README.md#structural-patterns)
  - [ ] [Behavioral Patterns](../design-patterns/README.md#behavioral-patterns)
  - [ ] [Modern Application Patterns](../design-patterns/README.md#modern-application-patterns)
  - [ ] [Anti-Patterns](../design-patterns/README.md#anti-patterns)
  - [ ] [Comparison and Interview Questions](../design-patterns/README.md#comparison-and-interview-questions)
- [ ] [SOLID](../solid/README.md)
  - [ ] [The Five Principles](../solid/README.md#the-five-principles)
  - [ ] [Related Principles](../solid/README.md#related-principles)
  - [ ] [Interview Questions](../solid/README.md#interview-questions)
- [ ] [OOP](../oop/README.md)
  - [ ] [Core Concepts](../oop/README.md#core-concepts)
  - [ ] [Design Principles](../oop/README.md#design-principles)
  - [ ] [Data and Semantics](../oop/README.md#data-and-semantics)
  - [ ] [JavaScript and TypeScript Specifics](../oop/README.md#javascript-and-typescript-specifics)
  - [ ] [Modeling and Trade-offs](../oop/README.md#modeling-and-trade-offs)
- [ ] [Low-level design](../low-level-design/README.md)
  - [ ] [How to Use This Guide](../low-level-design/README.md#how-to-use-this-guide)
  - [ ] [Part 1: Approach](../low-level-design/README.md#part-1-approach)
  - [ ] [Part 2: Problems](../low-level-design/README.md#part-2-problems)
    - [ ] [1. Parking Lot](../low-level-design/README.md#1-parking-lot)
    - [ ] [2. Cache with Pluggable Eviction Policies (LRU, LFU, FIFO)](../low-level-design/README.md#2-cache-with-pluggable-eviction-policies-lru-lfu-fifo)
    - [ ] [3. Rate Limiter and Express Middleware](../low-level-design/README.md#3-rate-limiter-and-express-middleware)
    - [ ] [4. In-Memory Key-Value Store with TTL](../low-level-design/README.md#4-in-memory-key-value-store-with-ttl)
    - [ ] [5. Pub/Sub Event Bus](../low-level-design/README.md#5-pubsub-event-bus)
    - [ ] [6. Notification Service](../low-level-design/README.md#6-notification-service)
    - [ ] [7. Logger Framework](../low-level-design/README.md#7-logger-framework)
    - [ ] [8. Elevator System](../low-level-design/README.md#8-elevator-system)
    - [ ] [9. Vending Machine](../low-level-design/README.md#9-vending-machine)
    - [ ] [10. Movie Ticket Booking with Seat Locking](../low-level-design/README.md#10-movie-ticket-booking-with-seat-locking)
    - [ ] [11. Splitwise](../low-level-design/README.md#11-splitwise)
    - [ ] [12. Task Scheduler and Job Queue](../low-level-design/README.md#12-task-scheduler-and-job-queue)
    - [ ] [13. Text Editor with Undo and Redo](../low-level-design/README.md#13-text-editor-with-undo-and-redo)
    - [ ] [14. In-Memory File System](../low-level-design/README.md#14-in-memory-file-system)
    - [ ] [15. Payment Wallet with Idempotency and Ledger](../low-level-design/README.md#15-payment-wallet-with-idempotency-and-ledger)
    - [ ] [16. Promise-Based Retry and Circuit Breaker](../low-level-design/README.md#16-promise-based-retry-and-circuit-breaker)
  - [ ] [Pattern Map](../low-level-design/README.md#pattern-map)
  - [ ] [Part 3: Short Interview Questions](../low-level-design/README.md#part-3-short-interview-questions)
- [ ] [OS and concurrency](../os-concurrency/README.md)
  - [ ] [Basic Level](../os-concurrency/README.md#basic-level)
  - [ ] [Intermediate Level](../os-concurrency/README.md#intermediate-level)
  - [ ] [Advanced Level](../os-concurrency/README.md#advanced-level)
- [ ] [Data structures and algorithms](../dsa/README.md)
  - [ ] [Fundamentals](../dsa/README.md#fundamentals)
  - [ ] [Arrays and Strings](../dsa/README.md#arrays-and-strings)
  - [ ] [Linked Lists](../dsa/README.md#linked-lists)
  - [ ] [Stacks and Queues](../dsa/README.md#stacks-and-queues)
  - [ ] [Trees](../dsa/README.md#trees)
  - [ ] [Graphs](../dsa/README.md#graphs)
  - [ ] [Sorting and Searching](../dsa/README.md#sorting-and-searching)
  - [ ] [Algorithm Paradigms](../dsa/README.md#algorithm-paradigms)
  - [ ] [Advanced Data Structures and Algorithms](../dsa/README.md#advanced-data-structures-and-algorithms)

### Java

- [ ] [Java](../java/README.md)
  - [ ] [Basic](../java/README.md#basic)
  - [ ] [Intermediate](../java/README.md#intermediate)
  - [ ] [Advanced](../java/README.md#advanced)
- [ ] [Hibernate and JPA](../java/hibernate.md)
  - [ ] [Basic](../java/hibernate.md#basic)
  - [ ] [Intermediate](../java/hibernate.md#intermediate)
  - [ ] [Advanced](../java/hibernate.md#advanced)

### Leadership and AI

- [ ] [Behavioral and leadership](../behavioral-leadership/README.md)
  - [ ] [How to Answer Behavioral Questions](../behavioral-leadership/README.md#how-to-answer-behavioral-questions)
  - [ ] [Introduction and Project Walkthrough](../behavioral-leadership/README.md#introduction-and-project-walkthrough)
  - [ ] [Technical Leadership](../behavioral-leadership/README.md#technical-leadership)
  - [ ] [AI-Assisted Development](../behavioral-leadership/README.md#ai-assisted-development)
  - [ ] [Salary, Notice Period, and Negotiation](../behavioral-leadership/README.md#salary-notice-period-and-negotiation)
  - [ ] [Questions to Ask the Interviewer](../behavioral-leadership/README.md#questions-to-ask-the-interviewer)
  - [ ] [Interview Day Checklist](../behavioral-leadership/README.md#interview-day-checklist)

## Programs and drills

- [ ] 20 JavaScript utilities written from memory (debounce, throttle, memoize, curry, once, compose, promise pool, retry, deep clone, deep equal, flatten, LRU, event emitter)
- [ ] 10 output-prediction puzzles on the event loop, `this` and closures
- [ ] 40 DSA problems across arrays, strings, hash maps, two pointers, sliding window, intervals, linked lists, trees
- [ ] 15 DSA problems on graphs, heaps, binary search, backtracking and dynamic programming
- [ ] 10 SQL problems (nth highest, duplicates, top N per group, running total, gaps and islands)
- [ ] 6 frontend machine-coding problems built from scratch under 90 minutes
- [ ] 6 backend machine-coding or LLD problems coded under 90 minutes
- [ ] 8 system design problems answered aloud in 45 minutes
- [ ] 4 frontend system design problems answered aloud in 45 minutes
- [ ] 2 past projects prepared as architecture deep dives with diagram and numbers
- [ ] Story bank of 8 to 10 behavioral stories written in STAR or CARL form

## Study-guide files

- [ ] [Top questions](top-questions.md): first pass, answer every Very common question aloud
- [ ] [Top questions](top-questions.md): second pass on all Common questions
- [ ] [Cheat sheets](cheat-sheets.md): read all 19 sheets twice
- [ ] [Round types](round-types.md): read the sections for the rounds in your loops
- [ ] [Study plans](study-plans.md): chosen plan and start date recorded

## Mock interview log

Add one row per mock session. Use a stranger or a peer where possible, and record the single most important fix.

| Date | Round type | Interviewer or platform | Problem or topic | Result (1 to 5) | What went well | What to fix | Follow-up task |
|------|------------|-------------------------|------------------|-----------------|----------------|-------------|----------------|
| YYYY-MM-DD | Live coding | Peer / Pramp / self-record | Promise pool | 3 | Clear approach | Forgot error handling | Re-implement with cancellation |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |

## Weekly review

| Week | Hours studied | Sections completed | Mocks done | Weakest area | Plan for next week |
|------|---------------|--------------------|------------|--------------|--------------------|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |
| 6 | | | | | |
| 7 | | | | | |
| 8 | | | | | |

## Real interview log

| Company | Role | Date | Rounds | Questions I missed | Outcome | Follow-up sent |
|---------|------|------|--------|--------------------|---------|----------------|
| | | | | | | |
| | | | | | | |
| | | | | | | |