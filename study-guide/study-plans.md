# Study Plans

Four schedules for a senior full-stack engineer with a Technical Lead title: a 1-week crash course, a 2-week plan, a 4-week plan and an 8-week plan. Pick the one that matches the time before your first interview, then adapt it using the notes at the end.

The plans assume you already work with Node.js, React, AWS messaging (SNS, SQS, Lambda), DynamoDB and SQL Server. Those areas get review time. The gaps that most often cost senior candidates offers get more time: DSA speed, low-level design, frontend machine coding, system design practice and structured behavioral answers.

## Table of Contents

- [Before you start](#before-you-start)
- [Daily rhythm](#daily-rhythm)
- [Weekly mock-interview checkpoints](#weekly-mock-interview-checkpoints)
- [Spaced repetition](#spaced-repetition)
- [Plan A: 1-week crash course](#plan-a-1-week-crash-course)
- [Plan B: 2-week plan](#plan-b-2-week-plan)
- [Plan C: 4-week plan](#plan-c-4-week-plan)
- [Plan D: 8-week plan](#plan-d-8-week-plan)
- [Adapting when interviews are already scheduled](#adapting-when-interviews-are-already-scheduled)

## Before you start

1. Decide the target roles and which rounds they use (see [round-types.md](round-types.md)). Product companies lean on DSA, machine coding and system design. Services companies lean on stack depth, project discussion and leadership questions.
2. Run a 60-minute baseline: solve one medium DSA problem, build one small React component, answer one system design prompt aloud, and tell one behavioral story. Note which part felt slowest. That part gets the extra time.
3. Copy [progress-tracker.md](progress-tracker.md) and record your plan and start date.
4. Prepare tools: a code editor with no AI autocomplete for practice sessions, a timer, a voice recorder, a project template for React and for Node.js.

Time assumptions: weekday sessions of 2 to 3 hours, weekend sessions of 5 to 6 hours. For the 1-week plan assume 4 to 5 hours per day (leave days or a quiet week). Scale the hours, not the order, if you have less time.

## Daily rhythm

Use the same shape for each study block (about 3 hours on a normal weekday).

| Block | Minutes | What to do |
|-------|---------|------------|
| Read | 30 to 40 | Read the assigned sections. Skip what you already know cold; mark what you hesitate on. |
| Code | 60 to 80 | Solve problems or build features from a blank file. No AI assistance. Use a timer. |
| Explain aloud | 20 to 30 | Answer 3 to 5 questions from [top-questions.md](top-questions.md) aloud as if in the interview. Record yourself once a week and listen for filler words and missing trade-offs. |
| Review | 15 to 20 | Re-do yesterday's failed problem. Run the spaced repetition list. Update the tracker. |
| Wrap-up | 5 | Write tomorrow's block and the one mistake to avoid. |

Rules:

- Code in the language and environment you will use in interviews (JavaScript or TypeScript, plus the Node.js and React toolchain).
- When you read an answer, close it and write the solution or explanation yourself before comparing.
- Prefer breadth in the first pass and depth in the second.
- Stop a problem after the timebox (30 minutes for medium DSA), read the solution, then re-implement it the next day.

## Weekly mock-interview checkpoints

Run one checkpoint per week, at the end of the week. Use a peer, a mock-interview platform or a recorded self-mock. Log results in the [mock interview log](progress-tracker.md#mock-interview-log).

| Checkpoint | Format | Pass criteria |
|------------|--------|---------------|
| Coding mock | 45 minutes, one medium DSA problem plus one JavaScript utility | Working solution, stated complexity, tested edge cases, calm communication |
| Machine-coding mock | 90 minutes, one frontend or backend problem | Runs end to end, clean structure, handles edge cases, can extend it |
| System design mock | 45 minutes, one classic design | Clear requirements, estimates, data model, a real deep dive on bottlenecks |
| Behavioral mock | 30 minutes, 4 stories | Each story under 3 minutes with a number and a lesson |
| Full loop (final weeks) | 3 to 4 rounds in one afternoon | Stamina and consistency across rounds |

After each mock, write one fix and schedule it within 48 hours.

## Spaced repetition

Review each topic at growing intervals so it stays available under pressure.

| Review | When |
|--------|------|
| First | Next day |
| Second | Day 3 |
| Third | Day 7 |
| Fourth | Day 14 |
| Fifth | Day 30 |

How to run it:

1. Keep a list of questions you missed or hesitated on (copy the row numbers from [top-questions.md](top-questions.md)).
2. Use a Leitner system with three boxes: box 1 daily, box 2 every three days, box 3 weekly. A correct clean answer moves a question up; a miss sends it back to box 1.
3. For coding problems, re-solve from scratch after 3, 7 and 21 days. Failed problems go back to day 1.
4. For system designs, redraw the diagram from memory at 7 and 21 days.
5. Spend the last 15 minutes of each block on the box due today.

## Plan A: 1-week crash course

For an interview within 7 to 10 days. The goal is fluent answers on the most-asked questions, not complete coverage. Assume 4 to 5 hours per day. Skip anything not listed.

| Day | Read (review) | Code (practice) | Mock and review |
|-----|---------------|-----------------|-----------------|
| 1 | [JavaScript: functions, closures, this](../javascript/README.md#functions-closures-and-this), [event loop](../javascript/async.md#event-loop-and-microtasks), [cheat sheets 1 and 2](cheat-sheets.md#1-javascript-gotchas) | [Programs: debounce, throttle, memoize, curry, polyfills](../javascript/programs.md#6-functions-and-language-internals) and [async utilities](../javascript/programs.md#7-async-javascript) | Explain event loop aloud; take the baseline test |
| 2 | [Hooks](../react/hooks.md), [React performance](../react/performance.md), [cheat sheet 3](cheat-sheets.md#3-react-rendering-and-hooks-rules) | [Autocomplete](../machine-coding/README.md#14-autocomplete-with-debounce-cancellation-and-keyboard-navigation) and [todo list](../machine-coding/README.md#13-todo-list-with-filters-and-persistence) from scratch in 90 minutes | Record a 5-minute explanation of one component |
| 3 | [Node.js intermediate](../node/README.md#intermediate-level), [Express error handling](../express/README.md#13-how-do-you-handle-errors-in-express), [status codes](../http-networking/README.md#4-when-do-you-use-400-401-403-404-409-422-429-and-the-5xx-codes) | [Token bucket rate limiter](../node/programs.md#5-rate-limiter-token-bucket) and [concurrency limit](../node/programs.md#11-run-async-tasks-with-a-concurrency-limit) | Answer 10 Node questions from [top-questions.md](top-questions.md#nodejs-and-express) aloud |
| 4 | [SQL intermediate](../sql/README.md#intermediate-level), [DynamoDB Query vs Scan](../aws/dynamodb.md#6-what-is-the-difference-between-query-and-scan), [partition keys](../aws/dynamodb.md#27-how-do-you-design-good-partition-keys-and-avoid-hot-partitions), [isolation levels](../sql/README.md#31-what-are-the-isolation-levels-and-which-anomalies-does-each-allow) | Solve 5 SQL problems ([nth highest](../sql/README.md#18-how-do-you-find-the-nth-highest-salary), [duplicates](../sql/README.md#19-how-do-you-find-and-delete-duplicate-rows), top N per group) | Write the SQL cheat sheet from memory |
| 5 | [System design framework](../system-design/README.md#answering-framework), [caching](../system-design/README.md#5-what-are-the-caching-strategies-and-how-do-you-invalidate-a-cache), [rate limiting](../system-design/README.md#14-what-are-the-rate-limiting-algorithms), [idempotent consumers](../messaging/README.md#17-how-do-you-build-an-idempotent-consumer-and-deduplicate-messages) | Design a [URL shortener](../system-design/README.md#19-design-a-url-shortener) and a [notification service](../system-design/README.md#23-design-a-notification-service) aloud, 45 minutes each | Mock system design with a peer or recording |
| 6 | [LLD approach](../low-level-design/README.md#part-1-approach), [behavioral structure](../behavioral-leadership/README.md#how-to-answer-behavioral-questions), [project walkthrough](../behavioral-leadership/README.md#6-walk-me-through-the-architecture-of-a-project-you-led) | Code [parking lot](../low-level-design/README.md#1-parking-lot) in 60 minutes; write 6 STAR stories | Behavioral mock; rehearse the project walkthrough |
| 7 | [Cheat sheets](cheat-sheets.md), [interview day checklist](../behavioral-leadership/README.md#interview-day-checklist) | Re-solve the two weakest problems from days 1 to 6 | Full mock loop: 1 coding, 1 design, 1 behavioral. Rest early |

If DSA is required and you have only a week, replace half of day 3 and day 6 coding time with [arrays and strings](../dsa/README.md#arrays-and-strings) problems (two pointers, sliding window, hash maps).

## Plan B: 2-week plan

For an interview in 2 to 3 weeks. Week 1 builds speed in coding and frontend; week 2 covers backend, design and leadership. Review known areas lightly (one pass), spend the extra time on the gaps.

**Week 1: coding and frontend**

| Day | Read | Code | Mock and review |
|-----|------|------|-----------------|
| Mon | [Functions, closures, this](../javascript/README.md#functions-closures-and-this), [prototypes and classes](../javascript/README.md#prototypes-and-classes) | [Array programs](../javascript/programs.md#2-arrays) (8 problems) | Explain closures and `this` aloud |
| Tue | [Promises and async/await](../javascript/async.md#callbacks-promises-and-asyncawait), [event loop](../javascript/async.md#event-loop-and-microtasks) | [Async programs](../javascript/programs.md#7-async-javascript) and [output puzzles](../javascript/programs.md#8-output-prediction-puzzles) | Predict outputs of 10 puzzles with no running |
| Wed | [DSA fundamentals](../dsa/README.md#fundamentals), [arrays and strings](../dsa/README.md#arrays-and-strings) | 4 problems: two pointers, sliding window, prefix sums, intervals | Re-solve Monday's failures |
| Thu | [Hooks](../react/hooks.md), [performance](../react/performance.md), [machine coding approach](../machine-coding/README.md#approach) | [Autocomplete](../machine-coding/README.md#14-autocomplete-with-debounce-cancellation-and-keyboard-navigation) in 90 minutes | Self-review against the [common mistakes](../machine-coding/README.md#11-common-mistakes) |
| Fri | [Trees](../dsa/README.md#trees), [graphs](../dsa/README.md#graphs) | 4 problems: BFS, DFS, tree traversal, top-k with a heap | Light day: review cheat sheets 1 to 3 |
| Sat | [TypeScript intermediate](../typescript/README.md#intermediate-level) | [Data table](../machine-coding/README.md#24-data-table-with-sorting-filtering-and-pagination) and [modal](../machine-coding/README.md#19-modal-dialog-with-focus-trap-and-portal) (90 minutes each) | Mock: 45-minute coding round |
| Sun | Rest or review only | Re-solve week's failures | Update the tracker; plan week 2 |

**Week 2: backend, design and leadership**

| Day | Read | Code | Mock and review |
|-----|------|------|-----------------|
| Mon | [Node.js intermediate](../node/README.md#intermediate-level), [Express intermediate](../express/README.md#intermediate-level) | [Node programs](../node/programs.md) (rate limiter, graceful shutdown, pipeline) | Answer 10 Node questions aloud |
| Tue | [SQL advanced](../sql/README.md#advanced-level), [DynamoDB advanced](../aws/dynamodb.md#advanced-level) | 5 SQL puzzles; model an order system in DynamoDB | Draw the access-pattern table from memory |
| Wed | [SQS, SNS and Lambda](../messaging/README.md#intermediate-level-aws-messaging), [microservices patterns](../microservices/README.md#intermediate-level) | Write an idempotent SQS consumer in Node.js | Explain exactly-once vs at-least-once aloud |
| Thu | [System design fundamentals](../system-design/README.md#fundamentals), [framework](../system-design/README.md#answering-framework) | Design a [URL shortener](../system-design/README.md#19-design-a-url-shortener) and a [rate limiter](../system-design/README.md#20-design-a-rate-limiter) | Mock system design |
| Fri | [LLD approach](../low-level-design/README.md#part-1-approach), [pattern comparisons](../design-patterns/README.md#comparison-and-interview-questions) | Code [elevator](../low-level-design/README.md#8-elevator-system) or [vending machine](../low-level-design/README.md#9-vending-machine) | Review SOLID one-liners from [cheat sheets](cheat-sheets.md#15-solid-one-liners) |
| Sat | [Technical leadership](../behavioral-leadership/README.md#technical-leadership), [AI-assisted development](../behavioral-leadership/README.md#ai-assisted-development) | Write 8 stories; rehearse project walkthrough | Full mock loop: coding, design, behavioral |
| Sun | [Web security](../security/README.md#web-security), [Cheat sheets](cheat-sheets.md) | Re-solve failures | Rest early; update the tracker |

## Plan C: 4-week plan

For an interview in about a month. One theme per week with a fixed weekly shape.

Weekly shape: Monday to Thursday study blocks (2 to 3 hours), Friday light review plus weak-area fixes, Saturday mock checkpoint plus a long build session, Sunday rest or a 1-hour review.

| Week | Theme | Read | Code and build | Mock checkpoint |
|------|-------|------|----------------|-----------------|
| 1 | Coding speed and JavaScript | Review: [JavaScript](../javascript/README.md), [async](../javascript/async.md). Learn: [arrays and strings](../dsa/README.md#arrays-and-strings), [stacks and queues](../dsa/README.md#stacks-and-queues), [linked lists](../dsa/README.md#linked-lists) | 20 DSA problems (timed, 30 minutes each); [functions programs](../javascript/programs.md#6-functions-and-language-internals) and [async programs](../javascript/programs.md#7-async-javascript) | Coding mock (45 minutes) |
| 2 | Frontend depth | Review: [React](../react/README.md), [hooks](../react/hooks.md). Learn: [performance](../react/performance.md), [React 19](../react/react-19.md), [TanStack Query](../react-query/README.md), [TypeScript](../typescript/README.md#intermediate-level), [Next.js advanced](../next/README.md#advanced-level) | 6 machine-coding problems from [the core list](../machine-coding/README.md#core-problems); 3 frontend system designs from [worked designs](../frontend-system-design/README.md#worked-designs) | Machine-coding mock (90 minutes) |
| 3 | Backend, data and design | Review: [Node.js](../node/README.md), [Express](../express/README.md), [AWS intermediate](../aws/README.md#intermediate-level). Learn: [SQL advanced](../sql/README.md#advanced-level), [SQL Server](../sql/sql-server.md), [DynamoDB](../aws/dynamodb.md), [messaging](../messaging/README.md), [caching](../redis-caching/README.md#caching-fundamentals), [system design](../system-design/README.md) | 10 system designs aloud; 8 LLD problems from [part 2](../low-level-design/README.md#part-2-problems); 10 SQL puzzles | System design mock and LLD mock |
| 4 | Leadership, polish and loops | [Behavioral guide](../behavioral-leadership/README.md), [security](../security/README.md), [testing strategy](../testing/README.md#strategy-and-leadership), [DevOps scenarios](../git-cicd-devops/README.md#scenario-questions), [cheat sheets](cheat-sheets.md), [round types](round-types.md) | 10 stories in the story bank; 2 project deep dives; redo failed items from weeks 1 to 3 | Two full mock loops (Wednesday and Saturday) |

Daily detail for weeks 1 to 3: use the daily rhythm above. On Monday and Tuesday do new reading and coding on the weekly theme. On Wednesday do a second coding session on the same theme and review the cheat sheet. On Thursday work through the top questions for the theme aloud.

Week 4 daily outline:

| Day | Focus |
|-----|-------|
| Mon | Write 10 stories; map each to themes; time each to under 3 minutes |
| Tue | Project deep dive 1: diagram, numbers, 3 decisions, 2 incidents; record the walkthrough |
| Wed | Full mock loop 1 (coding, design, behavioral); log findings |
| Thu | Fix the top three findings; review [cheat sheets](cheat-sheets.md) 7 to 13 |
| Fri | Project deep dive 2; salary and notice-period answers; questions for the interviewer |
| Sat | Full mock loop 2; compare against loop 1 |
| Sun | Rest; review the tracker; prepare logistics |

## Plan D: 8-week plan

For a planned search with a month or more of runway. It is the only plan that covers breadth and depth, and it places the gaps early so they have time to compound.

Cadence: 8 to 10 hours per week on weekdays plus 5 to 6 hours on the weekend. Hour numbers are approximate.

| Week | Focus | Read | Code and build | Checkpoint |
|------|-------|------|----------------|------------|
| 1 | Baseline and DSA foundations | [DSA fundamentals](../dsa/README.md#fundamentals), [arrays and strings](../dsa/README.md#arrays-and-strings), [linked lists](../dsa/README.md#linked-lists), [stacks and queues](../dsa/README.md#stacks-and-queues) | 15 DSA problems; baseline tests in all four gap areas | Baseline results logged |
| 2 | DSA patterns | [Trees](../dsa/README.md#trees), [sorting and searching](../dsa/README.md#sorting-and-searching), [graphs](../dsa/README.md#graphs) | 20 problems: binary search, BFS, DFS, heaps, intervals | Coding mock |
| 3 | DSA advanced and JavaScript utilities | [Algorithm paradigms](../dsa/README.md#algorithm-paradigms), [JavaScript review](../javascript/README.md), [async review](../javascript/async.md) | 15 DSA problems (DP, backtracking, greedy); [JavaScript programs](../javascript/programs.md) top 20 | Coding mock with a JavaScript utility |
| 4 | Frontend machine coding and React depth | [Hooks](../react/hooks.md), [performance](../react/performance.md), [React 19](../react/react-19.md), [approach](../machine-coding/README.md#approach), [TypeScript](../typescript/README.md) | 10 machine-coding problems; build one complete app (data table or kanban) | Machine-coding mock |
| 5 | Frontend system design and LLD | [Frontend system design](../frontend-system-design/README.md), [LLD approach](../low-level-design/README.md#part-1-approach), [design patterns](../design-patterns/README.md), [SOLID](../solid/README.md) | 5 frontend designs; 8 LLD problems coded | LLD mock and frontend design mock |
| 6 | Backend, data and AWS | Review: [Node.js](../node/README.md), [Express](../express/README.md). Learn: [SQL](../sql/README.md), [SQL Server](../sql/sql-server.md), [DynamoDB](../aws/dynamodb.md), [messaging](../messaging/README.md), [Redis](../redis-caching/README.md) | 10 SQL puzzles; model three systems in DynamoDB; idempotent consumer and outbox in Node.js | Backend machine-coding mock |
| 7 | System design | [System design](../system-design/README.md), [microservices](../microservices/README.md), [HTTP and networking](../http-networking/README.md), [security](../security/README.md), [payments](../payments/README.md#intermediate-level) | 12 classic designs aloud with diagrams; design reviews of your own project | System design mock x2 |
| 8 | Leadership, AI and full loops | [Behavioral guide](../behavioral-leadership/README.md), [testing strategy](../testing/README.md#strategy-and-leadership), [DevOps](../git-cicd-devops/README.md), [cheat sheets](cheat-sheets.md), [round types](round-types.md) | 10-story bank; 2 project deep dives; AI-allowed coding practice with your tools | Three full mock loops |

Weekly shape for the 8-week plan:

- Monday to Thursday: one read-and-code block each (2 hours).
- Friday: spaced repetition and weak-area fixes (1.5 hours).
- Saturday: mock checkpoint (2 hours) plus a long build or design session (3 hours).
- Sunday: rest, or 1 hour of tracker review.

Review allocation across the 8 weeks (approximate): DSA 25 percent, frontend 20 percent, system design and LLD 25 percent, backend and data 15 percent, behavioral 10 percent, AI and tooling 5 percent. Areas you use daily (Node.js, React, AWS messaging, SQL Server) get a single review pass plus the timed practice; do not re-read them end to end.

## Adapting when interviews are already scheduled

1. List each interview with date, company, role and rounds. Work backward from the first date.
2. Tag every round with its type and map it to the study blocks in [round-types.md](round-types.md). Prepare the first interview's rounds first.
3. Use these priorities by days left:

| Days to first interview | What to do |
|-------------------------|------------|
| 1 to 2 | Do not learn new topics. Rehearse the 2-minute introduction, project walkthrough and 10 Very common questions. Read the [cheat sheets](cheat-sheets.md) for the rounds listed. Sleep. |
| 3 to 5 | Use Plan A compressed to the rounds you have. Do one mock for the earliest round. |
| 6 to 14 | Use Plan A or Plan B, skipping topics not in the job description. |
| 15 to 30 | Use Plan C, with the weekly theme reordered to match interview order. |
| More than 30 | Use Plan D. Start with low-stakes interviews at companies you care less about to get practice. |

4. Read the job description. Underline the stack and keywords (for example GraphQL, payments, Kubernetes, Next.js) and add a block from the matching guide.
5. Product company with DSA rounds: raise DSA and machine coding hours to 50 percent of the time. Services company or consulting: raise project walkthrough, stack depth, estimation and client communication.
6. After each interview, log questions and gaps in the [real interview log](progress-tracker.md#real-interview-log). Move missed questions into your spaced repetition boxes and add a block for the weakest topic before the next interview.
7. Keep one rest day per week during interview season. Fatigue costs more than an extra hour of reading.
8. If interviews cluster in one week, compress the schedule: keep the daily rhythm, drop new reading, and spend the time on mocks and failed questions.
9. When an offer is on the table, switch to negotiation preparation: see [salary, notice period and negotiation](../behavioral-leadership/README.md#salary-notice-period-and-negotiation).
