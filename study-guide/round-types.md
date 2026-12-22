# Round Types: How to Prepare for Each Interview Round

Senior and lead loops at product and services companies mix several round types. This file explains what each round evaluates, how to approach it step by step, the failure modes that sink candidates, and five practice prompts linked to the guides in this repository. Pick the rounds named in your recruiter email and prepare those first.

## Table of Contents

- [1. Phone screen](#1-phone-screen)
- [2. Online assessment](#2-online-assessment)
- [3. Live coding (JavaScript, TypeScript and DSA)](#3-live-coding-javascript-typescript-and-dsa)
- [4. Machine coding (frontend and backend)](#4-machine-coding-frontend-and-backend)
- [5. Low-level design (LLD)](#5-low-level-design-lld)
- [6. High-level design (system design)](#6-high-level-design-system-design)
- [7. Frontend system design](#7-frontend-system-design)
- [8. Architecture deep dive on a past project](#8-architecture-deep-dive-on-a-past-project)
- [9. Take-home assignment](#9-take-home-assignment)
- [10. Behavioral and hiring-manager round](#10-behavioral-and-hiring-manager-round)
- [11. Bar-raiser style round](#11-bar-raiser-style-round)
- [12. AI-allowed coding round](#12-ai-allowed-coding-round)
- [Remote interview tips](#remote-interview-tips)
- [Post-interview follow-up template](#post-interview-follow-up-template)

## 1. Phone screen

A 30 to 45 minute call with a recruiter or an engineer. It filters on communication, level fit, salary range and basic technical depth.

**What is evaluated**

- A clear two-minute summary of your career and current role.
- Depth on the stack in your resume: Node.js, React, AWS, SQL Server.
- Level signals: scope, ownership, team size, impact in numbers.
- Logistics: notice period, compensation, location, reasons for moving.

**Preparation checklist**

- A 90-second "tell me about yourself" that ends with why this role.
- Three resume projects, each with problem, your role, scale, result.
- Short answers (under 90 seconds) to ten fundamentals: closures, event loop, Node threading, REST status codes, SQL indexes.
- Salary and notice-period answers prepared in advance.
- Two questions for the interviewer.

**Step-by-step approach**

1. Join five minutes early; test audio.
2. Give the summary, then pause and let the interviewer steer.
3. Answer technical questions in a structure: definition, example, trade-off.
4. If asked salary early, give a range tied to market and ask about the band.
5. Close with your questions and the next steps.

**Common failure modes**

- Rambling past three minutes on the first question.
- Reciting definitions with no project example.
- Underselling the lead role: no mention of mentoring, design decisions or delivery.
- Vague salary or notice-period answers.

**Time plan (45 minutes):** 5 introductions, 10 your background, 20 technical probes, 5 your questions, 5 logistics.

**Practice prompts**

1. Tell me about yourself: [Behavioral #5](../behavioral-leadership/README.md#5-tell-me-about-yourself).
2. Explain closures with a real example: [JavaScript #12](../javascript/README.md#12-what-are-closures-in-javascript).
3. Explain the event loop: [Async JS #6](../javascript/async.md#6-what-is-the-event-loop-in-javascript).
4. Is Node.js single-threaded?: [Node #3](../node/README.md#3-is-nodejs-single-threaded).
5. Answer expected salary and notice period: [Behavioral #49](../behavioral-leadership/README.md#49-how-do-you-answer-expected-salary-questions).

## 2. Online assessment

A timed test on a platform such as HackerRank, Codility or CodeSignal, usually 60 to 120 minutes: two to three coding problems, sometimes SQL or multiple-choice questions.

**What is evaluated**

- Correctness on hidden test cases and time and space complexity.
- Speed on standard patterns (arrays, strings, hash maps, two pointers, intervals).
- Edge cases: empty input, duplicates, large input, negative numbers.

**Preparation checklist**

- Practice in the platform's editor with no autocomplete.
- Know how to read input in your language (Node.js `readline` or provided stubs).
- Keep a template for fast I/O and a test harness.
- Review sliding window, two pointers, prefix sums, hash map counting and sorting-plus-scan patterns.
- Review SQL joins, window functions and aggregation.

**Step-by-step approach**

1. Skim all problems and rank them by confidence. Start with the easiest.
2. For each problem, write the brute force idea first, then improve.
3. Write the solution, then test the samples and your own edge cases.
4. Submit early partial solutions to bank points, then optimize.
5. Reserve the last 10 minutes to re-check complexity and edge cases.

**Common failure modes**

- Spending 40 minutes on one problem.
- Ignoring constraints, so an O(n^2) solution times out.
- Mutating input unexpectedly or mishandling integer overflow and sort order (default `sort()` is lexicographic).
- Not testing edge cases.

**Time plan (90 minutes, three problems):** 5 skim, 20 easy, 30 medium, 25 hard or partial, 10 review.

**Practice prompts**

1. Two sum: [JS programs #23](../javascript/programs.md#23-two-sum).
2. Valid parentheses: [JS programs #18](../javascript/programs.md#18-valid-parentheses).
3. Longest substring without repeating characters: [JS programs #19](../javascript/programs.md#19-longest-substring-without-repeating-characters).
4. Merge overlapping intervals: [JS programs #217](../javascript/programs.md#217-merge-overlapping-intervals).
5. Find the nth highest salary in SQL: [SQL #18](../sql/README.md#18-how-do-you-find-the-nth-highest-salary).

## 3. Live coding (JavaScript, TypeScript and DSA)

A 45 to 60 minute session in a shared editor or on a video call. Problems are either JavaScript utilities (debounce, promise pool, deep clone) or DSA (arrays, graphs, trees).

**What is evaluated**

- Problem decomposition and communication while coding.
- Language fluency: closures, async, prototypes, array methods, TypeScript types.
- Complexity analysis and testing habits.
- How you respond to hints and changing requirements.

**Preparation checklist**

- Implement from memory: debounce, throttle, memoize, curry, `Promise.all`, promise pool, retry, LRU cache, event emitter, deep clone, flatten.
- Solve 40 to 60 medium DSA problems across the main patterns, with a timer.
- Practice typing a TypeScript signature for each utility.
- Review output-prediction puzzles for the event loop and `this`.

**Step-by-step approach**

1. Restate the problem and ask clarifying questions: inputs, size, duplicates, errors, sync or async.
2. Give two or three examples, including an edge case.
3. Propose an approach and its complexity before writing code. Wait for agreement.
4. Write clean code with meaningful names; talk through each block.
5. Run it against your examples by hand, then against edge cases.
6. State complexity, then discuss improvements and follow-ups.

**Common failure modes**

- Coding in silence or starting before the approach is agreed.
- Memorized solutions that you cannot adapt when the interviewer changes a constraint.
- Missing cleanup, cancellation or error handling in async utilities.
- No testing before declaring done.

**Time plan (60 minutes):** 5 clarify, 5 approach, 30 code, 10 test and fix, 10 follow-ups.

**Practice prompts**

1. Implement debounce with cancel and flush: [JS programs #65](../javascript/programs.md#65-debounce-leading-trailing-cancel-flush).
2. Run async tasks with a concurrency limit: [JS programs #73](../javascript/programs.md#73-promise-pool-with-a-concurrency-limit).
3. Implement an LRU cache: [JS programs #54](../javascript/programs.md#54-lru-cache).
4. Group anagrams and flatten a nested array: [JS programs #110](../javascript/programs.md#110-group-anagrams) and [JS programs #210](../javascript/programs.md#210-flatten-a-nested-array).
5. Traverse a graph with BFS and DFS: [DSA #19](../dsa/README.md#19-how-do-you-represent-a-graph-and-traverse-it-with-bfs-and-dfs).

## 4. Machine coding (frontend and backend)

A 60 to 120 minute round where you build a small working feature or service from scratch, then explain it. Frontend variants: autocomplete, todo, modal, toast, data table. Backend variants: in-memory key-value store with TTL, rate limiter, job scheduler, notification service.

**What is evaluated**

- Working software over a half-finished design.
- Code structure: components or modules, separation of concerns, naming.
- Edge cases, accessibility (frontend), error handling and concurrency (backend).
- Ability to extend the design when the interviewer adds a requirement.

**Preparation checklist**

- Prepare a project template: Vite + React + TypeScript for frontend; Node.js + TypeScript with a test runner for backend.
- Rehearse five frontend problems and three backend problems under a 90-minute timer.
- Keep reusable hooks ready (`useDebounce`, `useLocalStorage`, `useFetch`).
- Know the accessibility checklist: labels, focus, keyboard, ARIA roles.

**Step-by-step approach**

1. Spend five minutes on requirements: must-have, nice-to-have, constraints, what to skip.
2. Sketch the data model and component or module tree; write the public API first.
3. Build the happy path end to end first, in small runnable steps.
4. Add edge cases and error states, then keyboard and accessibility, then polish.
5. Keep the last 10 minutes for a demo, a short walkthrough and trade-offs.

**Common failure modes**

- Starting with styling or abstractions before anything works.
- One giant component or file with no separation.
- Ignoring loading, empty and error states, and request cancellation.
- Over-engineering with libraries instead of showing core skills.
- No tests or demo path for the interviewer.

**Time plan (90 minutes):** 10 requirements and design, 50 build, 15 edge cases, 10 demo, 5 buffer.

**Practice prompts**

1. Autocomplete with debounce, cancellation and keyboard navigation: [Machine coding #14](../machine-coding/README.md#14-autocomplete-with-debounce-cancellation-and-keyboard-navigation).
2. Todo list with filters and persistence: [Machine coding #13](../machine-coding/README.md#13-todo-list-with-filters-and-persistence).
3. Toast notification system: [Machine coding #20](../machine-coding/README.md#20-toast-notification-system).
4. In-memory key-value store with TTL: [LLD #4](../low-level-design/README.md#4-in-memory-key-value-store-with-ttl).
5. Task scheduler and job queue: [LLD #12](../low-level-design/README.md#12-task-scheduler-and-job-queue).

## 5. Low-level design (LLD)

A 45 to 90 minute object-oriented or module design round, often followed by writing key classes and methods.

**What is evaluated**

- Requirements clarification and entity modeling.
- Clean abstractions, SOLID applied with judgment, appropriate patterns.
- Extensibility (new vehicle type, new eviction policy) without rewrites.
- Concurrency and consistency where relevant, and testability.

**Preparation checklist**

- Know a step-by-step framework: requirements, entities, relationships, APIs, patterns, edge cases, extensions.
- Solve at least eight classic problems end to end in code.
- Know the patterns that appear most: Strategy, State, Observer, Factory, Decorator, Command.
- Practice money, time and ID modeling decisions and state machines.

**Step-by-step approach**

1. Clarify scope: actors, use cases, scale, what is out of scope.
2. List entities and responsibilities; draw relationships (has-a, is-a).
3. Define interfaces and the main method signatures.
4. Write the core flow in code; add patterns only where they remove a real conditional.
5. Walk through two scenarios, including a failure path.
6. Discuss extensions: concurrency, persistence, distribution.

**Common failure modes**

- Jumping into classes without clarifying requirements.
- Pattern name-dropping and over-abstraction.
- God classes with `switch` statements on type.
- Ignoring concurrency in booking and inventory style problems.
- Running out of time before any code.

**Time plan (60 minutes):** 8 requirements, 10 entities and interfaces, 25 code, 10 scenarios and edge cases, 7 extensions.

**Practice prompts**

1. Parking lot: [LLD #1](../low-level-design/README.md#1-parking-lot).
2. Elevator system: [LLD #8](../low-level-design/README.md#8-elevator-system).
3. Vending machine (state pattern): [LLD #9](../low-level-design/README.md#9-vending-machine).
4. Splitwise: [LLD #11](../low-level-design/README.md#11-splitwise).
5. Movie ticket booking with seat locking: [LLD #10](../low-level-design/README.md#10-movie-ticket-booking-with-seat-locking).

## 6. High-level design (system design)

A 45 to 60 minute whiteboard or diagram discussion on a large-scale system.

**What is evaluated**

- Requirement gathering and back-of-envelope estimation.
- Choice of components with explicit trade-offs (SQL or NoSQL, queue or direct call, cache or not).
- Depth on bottlenecks: hot keys, fan-out, consistency, failure handling.
- Communication: structure, prioritization and responding to pushback.

**Preparation checklist**

- Learn a framework (requirements, estimates, API, data model, high-level design, deep dive, scaling, reliability).
- Practice 10 classic designs aloud with a timer.
- Memorize the latency and capacity numbers from the cheat sheet in [cheat-sheets.md](cheat-sheets.md#11-system-design-checklist-and-numbers).
- Prepare examples from your own work: SNS/SQS pipelines, DynamoDB modeling, payment flows.

**Step-by-step approach**

1. Clarify functional and non-functional requirements; agree on scope.
2. Estimate traffic, storage and bandwidth in two minutes.
3. Define APIs and the core data model.
4. Draw the simple end-to-end design first.
5. Choose two or three deep dives with the interviewer: data partitioning, caching, ordering, consistency.
6. Cover failure modes, monitoring and a scaling story.
7. Summarize trade-offs and what you would build first.

**Common failure modes**

- Naming technologies without justification.
- Spending 25 minutes on requirements and estimates.
- Single points of failure left unaddressed.
- No discussion of data model, consistency or idempotency.
- Ignoring the interviewer's hints.

**Time plan (45 minutes):** 5 requirements, 5 estimates, 5 API and data, 10 high-level design, 15 deep dives, 5 wrap-up.

**Practice prompts**

1. Design a URL shortener: [System design #19](../system-design/README.md#19-design-a-url-shortener).
2. Design a rate limiter: [System design #20](../system-design/README.md#20-design-a-rate-limiter).
3. Design a chat system: [System design #21](../system-design/README.md#21-design-a-chat-system).
4. Design a news feed: [System design #22](../system-design/README.md#22-design-a-news-feed).
5. Design a payment system: [System design #28](../system-design/README.md#28-design-a-payment-system).

## 7. Frontend system design

A 45 to 60 minute design of a client-heavy product (news feed, autocomplete, chat, dashboard). The focus is on the browser, not the data center.

**What is evaluated**

- Component architecture, state management and data fetching strategy.
- Rendering strategy (CSR, SSR, streaming), performance budget and Core Web Vitals.
- API contracts, pagination, caching, optimistic updates, real-time updates.
- Accessibility, internationalization, security, error handling and observability.

**Preparation checklist**

- Learn the RADIO framework (Requirements, Architecture, Data model, Interface, Optimizations).
- Prepare answers on virtualization, debounce, request cancellation, optimistic UI and offline support.
- Know the Core Web Vitals thresholds and how to fix each metric.
- Rehearse five designs end to end with a diagram.

**Step-by-step approach**

1. Clarify users, devices, scale and core features.
2. Sketch the component tree and state ownership (server state, client state, URL state).
3. Define the API shape and pagination approach (cursor, infinite scroll).
4. Pick the rendering and caching strategy.
5. Go deep on performance, accessibility and failure states.
6. Cover testing, monitoring and rollout.

**Common failure modes**

- Treating it as a backend design with a box labelled "frontend".
- No mention of loading, empty, error and offline states.
- Missing accessibility and keyboard behavior.
- Fetching everything on load with no budget for bundle size.

**Time plan (45 minutes):** 5 requirements, 10 architecture and data, 10 API and rendering, 15 optimizations and deep dive, 5 wrap-up.

**Practice prompts**

1. News feed with infinite scroll and optimistic updates: [Frontend SD #15](../frontend-system-design/README.md#15-news-feed-with-infinite-scroll-and-optimistic-updates).
2. Autocomplete and search: [Frontend SD #16](../frontend-system-design/README.md#16-autocomplete-and-search).
3. Chat application: [Frontend SD #17](../frontend-system-design/README.md#17-chat-application).
4. E-commerce product listing and checkout: [Frontend SD #21](../frontend-system-design/README.md#21-e-commerce-product-listing-and-checkout).
5. File uploader with resumable chunked upload: [Frontend SD #27](../frontend-system-design/README.md#27-file-uploader-with-resumable-chunked-upload).

## 8. Architecture deep dive on a past project

A 45 to 60 minute conversation where you present a system you built or led and defend decisions. For a Technical Lead this is often the deciding round.

**What is evaluated**

- Depth and ownership: which decisions were yours and why.
- Trade-off reasoning, alternatives considered and decisions you would reverse.
- Scale, reliability and security awareness.
- Leadership: how you aligned the team, handled incidents and measured outcomes.

**Preparation checklist**

- Pick two projects. For each prepare a one-page diagram, the numbers (traffic, latency, cost, team size), three key decisions, two incidents and what you would change.
- Be ready to zoom in on any box: data model, queue configuration, retries, idempotency, deployment, monitoring.
- Prepare the story behind AWS choices (SNS, SQS, Lambda, DynamoDB) and SQL Server tuning examples.
- Rehearse a 10-minute walkthrough.

**Step-by-step approach**

1. State the business problem and constraints in two minutes.
2. Draw the architecture and walk the main request flow.
3. Present two or three decisions with alternatives and why you chose one.
4. Describe failures, incidents and fixes honestly.
5. Close with results in numbers and what you would do differently.

**Common failure modes**

- Saying "we" for everything and never "I decided".
- Unable to explain why a technology was chosen.
- No numbers.
- Defensive responses when the interviewer challenges a decision.
- Describing only the happy path.

**Time plan (60 minutes):** 10 walkthrough, 35 probing questions, 10 incidents and lessons, 5 your questions.

**Practice prompts**

1. Walk me through the architecture of a project you led: [Behavioral #6](../behavioral-leadership/README.md#6-walk-me-through-the-architecture-of-a-project-you-led).
2. How do you drive architectural decisions?: [Behavioral #23](../behavioral-leadership/README.md#23-how-do-you-drive-architectural-decisions).
3. Tell me about a production incident you handled: [Behavioral #27](../behavioral-leadership/README.md#27-tell-me-about-a-production-incident-you-handled).
4. How do you approach migrating a legacy system?: [Behavioral #31](../behavioral-leadership/README.md#31-how-do-you-approach-migrating-a-legacy-system).
5. How do you reduce AWS cost without hurting reliability?: [Behavioral #33](../behavioral-leadership/README.md#33-how-do-you-reduce-aws-cost-without-hurting-reliability).

## 9. Take-home assignment

A project of 2 to 8 hours (often with a deadline of several days) that is reviewed offline and then discussed in a follow-up call.

**What is evaluated**

- Working, readable, idiomatic code that follows the brief.
- Structure, tests, error handling and documentation.
- Judgment: scope control, trade-offs written down, honest limitations.
- The follow-up call: can you explain and extend your own code?

**Preparation checklist**

- Keep a starter template: lint, formatting, test runner, Dockerfile and a README skeleton.
- Know how to write an Express service with validation, layered structure and tests.
- Know React project structure with TanStack Query and component tests.

**Step-by-step approach**

1. Read the brief twice; list requirements and ambiguities. Email questions if allowed, or state assumptions.
2. Timebox: confirm the expected hours and do not exceed them by much.
3. Build the core flow first, commit in small steps with clear messages.
4. Add tests for the main behavior and edge cases, input validation and error handling.
5. Write a README with run instructions, decisions, trade-offs and next steps.
6. Review the diff as if you were the reviewer before submitting.

**Common failure modes**

- Missing run instructions or a broken setup.
- Over-engineering or adding unrequested features.
- No tests or only trivial ones.
- Secrets or `.env` committed.
- Not being able to explain parts of the code in the follow-up (including AI-generated parts).

**Time plan (6-hour assignment):** 30 minutes reading, 30 design, 3 hours build, 1 hour tests, 30 minutes README, 30 minutes review.

**Practice prompts**

1. Build a todo REST API with Express, validation and tests: [Express #23](../express/README.md#23-how-do-you-structure-an-express-project), [Express #17](../express/README.md#17-how-do-you-validate-request-input) and [Testing #34](../testing/README.md#34-how-do-you-test-express-apis-with-supertest).
2. Build a notification dispatcher using SQS and Lambda: [Messaging #26](../messaging/README.md#26-how-do-you-write-a-robust-sqs-consumer-in-nodejs-what-is-long-polling).
3. Build a React dashboard with TanStack Query and pagination: [React Query #16](../react-query/README.md#16-how-do-you-implement-paginated-queries).
4. Build a rate-limited, cached API proxy: [Redis #38](../redis-caching/README.md#38-what-rate-limiting-algorithms-exist-and-how-do-you-implement-them-with-redis) and [Node programs #5](../node/programs.md#5-rate-limiter-token-bucket).
5. Build a live feed with Server-Sent Events: [HTTP #37](../http-networking/README.md#37-how-do-you-implement-a-server-sent-events-endpoint-in-express) and the [SSE server sample](../node/sse-server/README.md).

## 10. Behavioral and hiring-manager round

A 45 to 60 minute conversation about leadership, collaboration and motivation, often with the hiring manager.

**What is evaluated**

- Leadership scope: mentoring, delegation, hiring, code review culture, estimation.
- Conflict handling, ownership, communication with product and stakeholders.
- Judgment under ambiguity and in incidents.
- Motivation and fit for the team, plus expectations on compensation and timeline.

**Preparation checklist**

- Build a story bank of 8 to 10 stories mapped to themes: conflict, failure, deadline, mentoring, influence, technical debt, incident, ambiguity.
- Write each story in STAR or CARL form with numbers.
- Prepare your "why leaving" and "why this company" answers.
- Prepare questions about team structure, success metrics and engineering culture.

**Step-by-step approach**

1. Listen for the theme behind the question.
2. Answer in 2 to 3 minutes: situation in one sentence, your actions in detail, result with a number, lesson.
3. Use "I" for your own decisions and "we" for team results.
4. Admit mistakes and show what changed.
5. Ask a clarifying or follow-up question to turn it into a conversation.

**Common failure modes**

- Stories without a result, or with no personal role.
- Blaming former employers or colleagues.
- Giving theoretical answers ("I would...") when asked for a real example.
- Reusing one story for every question.

**Time plan (45 minutes):** 5 introductions, 30 stories and follow-ups, 10 your questions.

**Practice prompts**

1. How do you lead a team of engineers?: [Behavioral #11](../behavioral-leadership/README.md#11-how-do-you-lead-a-team-of-engineers).
2. How do you handle disagreement with a manager or architect?: [Behavioral #18](../behavioral-leadership/README.md#18-how-do-you-handle-disagreement-with-a-manager-or-architect).
3. How do you handle an underperforming engineer?: [Behavioral #20](../behavioral-leadership/README.md#20-how-do-you-handle-an-underperforming-engineer).
4. How do you prioritize technical debt?: [Behavioral #15](../behavioral-leadership/README.md#15-how-do-you-prioritize-technical-debt).
5. Tell me about a time you said no: [Behavioral #25](../behavioral-leadership/README.md#25-tell-me-about-a-time-you-said-no).

## 11. Bar-raiser style round

A round run by an interviewer from outside the hiring team, designed to hold a consistent hiring bar. Expect deep, repeated follow-up questions on a few stories and principles such as ownership, customer focus and dealing with ambiguity.

**What is evaluated**

- Evidence of raising the bar: decisions that went beyond your role and team.
- Depth under follow-ups: the interviewer asks "what exactly did you do" many times.
- Data-driven thinking, learning from failure and long-term thinking.
- Integrity: honest accounts including mistakes.

**Preparation checklist**

- Prepare six deep stories you can sustain for 20 minutes each, with metrics and artifacts (design docs, dashboards).
- Prepare an example for each: ownership beyond scope, disagree and commit, delivering under ambiguity, simplifying, mentoring, a failure with lessons.
- Rehearse with a friend who interrupts with "why" repeatedly.

**Step-by-step approach**

1. Choose the story that fits best; state the context briefly.
2. Describe your decision points and alternatives, not only the outcome.
3. Quantify impact (latency, cost, incidents, delivery time).
4. Handle follow-ups with specifics; say "I do not remember exactly" rather than guessing.
5. Finish with what you learned and how you applied it later.

**Common failure modes**

- Stories collapse under the third follow-up because details are thin.
- "We" without a clear personal contribution.
- Choosing only successes; no real failure story.
- Treating the round as casual.

**Time plan (60 minutes):** 5 introductions, 2 to 3 deep stories at 20 minutes each, 5 your questions. Some loops add a short technical question.

**Practice prompts**

1. Give an example of ownership beyond your team: [Behavioral #34](../behavioral-leadership/README.md#34-give-an-example-of-ownership-beyond-your-team).
2. How do you handle ambiguous requirements?: [Behavioral #26](../behavioral-leadership/README.md#26-how-do-you-handle-ambiguous-requirements).
3. How do you influence without authority?: [Behavioral #37](../behavioral-leadership/README.md#37-how-do-you-influence-without-authority).
4. Tell me about a time you missed a deadline: [Behavioral #17](../behavioral-leadership/README.md#17-tell-me-about-a-time-you-missed-a-deadline).
5. How do you build a story bank?: [Behavioral #4](../behavioral-leadership/README.md#4-what-is-a-story-bank-and-how-do-i-build-one).

## 12. AI-allowed coding round

A newer format where you may use an AI assistant (Copilot, Cursor, a chat model) during the round. The interviewer watches how you work with it.

**What is evaluated**

- Problem framing and decomposition before prompting.
- Prompt quality and context management.
- Critical review: spotting wrong, insecure or over-complicated output.
- Testing and verification, and your ability to explain every line you keep.
- Judgment on when not to use AI.

**Preparation checklist**

- Practice with the exact tools the company names; learn their shortcuts.
- Have a workflow: plan first, small prompts, run the tests after each change, review the diff.
- Prepare a short list of review checks: edge cases, error handling, security, complexity, naming.
- Know your fundamentals: you will be asked to explain and modify generated code.

**Step-by-step approach**

1. Read the problem and write a plan in comments or a short spec before prompting.
2. Ask the tool for small, specific pieces; give it constraints and examples.
3. Write or generate tests early; run them frequently.
4. Review every generated change; fix or reject what you do not understand.
5. Narrate what you accept, change and reject, and why.
6. Finish with a summary of trade-offs and gaps.

**Common failure modes**

- Pasting the full problem and accepting a large answer without review.
- Being unable to explain or debug generated code.
- Skipping tests because "the AI wrote it".
- Spending the time prompting instead of thinking.
- Ignoring security and edge cases in generated code.

**Time plan (60 minutes):** 10 plan and spec, 30 build with tests, 10 review and fixes, 10 explanation and follow-ups.

**Practice prompts**

1. How do you use Copilot, Cursor, Kiro and agents responsibly?: [Behavioral #38](../behavioral-leadership/README.md#38-how-do-you-use-copilot-cursor-kiro-and-agents-responsibly).
2. How do you review AI-generated code?: [Behavioral #39](../behavioral-leadership/README.md#39-how-do-you-review-ai-generated-code).
3. What is a prompt-driven or spec-driven workflow?: [Behavioral #44](../behavioral-leadership/README.md#44-what-is-a-prompt-driven-or-spec-driven-workflow).
4. How do you test AI-written code?: [Behavioral #45](../behavioral-leadership/README.md#45-how-do-you-test-ai-written-code).
5. How are interview formats changing and how should you prepare?: [AI #27](../ai-for-developers/README.md#27-how-are-interview-formats-changing-and-how-should-you-prepare). Related: [reviewing AI-generated tests](../testing/README.md#52-how-do-you-review-ai-generated-tests-what-are-the-red-flags).

## Remote interview tips

**Screen share and setup**

- Test the platform, camera, microphone and screen share the day before. Close notifications and unrelated tabs.
- Increase editor font size and use a plain theme. Share a window, not the whole desktop, when possible.
- Keep water, a notepad and a charger within reach. Use a wired connection or a stable network, and have a phone hotspot as a backup.

**Thinking aloud**

- Narrate intent, not keystrokes: "I will use a map for O(1) lookups because duplicates matter."
- Say your assumptions and check them.
- When you compare options, name the trade-off in one sentence and pick one.

**Asking clarifying questions**

- Ask about input size, constraints, error handling, concurrency, and what "done" looks like.
- Restate the answer to confirm you understood.
- If the problem has hidden cases, ask about them early rather than late.

**Handling blanks**

1. Pause for a few seconds; it is acceptable.
2. Say what you know: "I do not remember the exact API, but the idea is...".
3. Start from a simpler version or a brute-force approach and improve.
4. Work an example by hand to find the pattern.
5. Ask for a small hint after you have shown your reasoning; do not wait until the time is gone.
6. Never invent facts. "I would check the documentation for the exact flag" is a good answer.

**Staying calm**

- If you make a mistake, say so, fix it and continue.
- If time is short, deliver a working simple version and list what you would add.
- Keep each answer under three minutes unless the interviewer asks for depth.

## Post-interview follow-up template

Send within 24 hours. Keep it short and specific.

```text
Subject: Thank you - [Role] interview on [date]

Hi [Name],

Thank you for the time today. I enjoyed discussing [specific topic, for example the design of the order pipeline].

One point I want to add: [short clarification or improvement to an answer, one or two sentences].

I am excited about [specific thing about the team or product] and how my experience with [relevant skill] could help with [their goal].

Please let me know if I can share anything else, such as a code sample or design notes. I look forward to the next steps.

Best regards,
[Your name]
[Phone] | [LinkedIn or GitHub]
```

After each interview, within an hour, record the questions asked, your answers and gaps in the mock-interview and interview log in [progress-tracker.md](progress-tracker.md#mock-interview-log), then add the gaps to your next study block in [study-plans.md](study-plans.md).
