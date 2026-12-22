# Software Testing Interview Questions and Answers (JavaScript/TypeScript, Node.js, React)

Testing questions for senior and lead roles in a MERN stack with Node.js services and AWS (Lambda, SQS, SNS, DynamoDB). Fundamentals are the basic level, Tools and Practice the intermediate level, and Strategy and Leadership, AI-Assisted Testing and Scenario Questions the advanced level. Every code sample in the Practice sections was run before it was added (details in the [Verified setup](#verified-setup) section).

**Related:** [React](../react/README.md) · [Node.js](../node/README.md) · [Express](../express/README.md) · [Git, CI/CD and DevOps](../git-cicd-devops/README.md) · [Study Guide](../study-guide/README.md)

## Table of Contents

- [Verified setup](#verified-setup)
- [Fundamentals](#fundamentals)
  - [1. What are the main types of tests, and what does each one prove?](#1-what-are-the-main-types-of-tests-and-what-does-each-one-prove)
  - [2. What is the test pyramid, and how does it differ from the testing trophy?](#2-what-is-the-test-pyramid-and-how-does-it-differ-from-the-testing-trophy)
  - [3. Where do you draw the line between a unit test and an integration test?](#3-where-do-you-draw-the-line-between-a-unit-test-and-an-integration-test)
  - [4. What are smoke, sanity and regression tests, and where do they run?](#4-what-are-smoke-sanity-and-regression-tests-and-where-do-they-run)
  - [5. What is TDD, and when does it help?](#5-what-is-tdd-and-when-does-it-help)
  - [6. What is BDD, and what is Given-When-Then?](#6-what-is-bdd-and-what-is-given-when-then)
  - [7. What is the Arrange-Act-Assert pattern?](#7-what-is-the-arrange-act-assert-pattern)
  - [8. What makes a good test? (FIRST)](#8-what-makes-a-good-test-first)
  - [9. What are test doubles? Explain dummy, stub, spy, mock and fake.](#9-what-are-test-doubles-explain-dummy-stub-spy-mock-and-fake)
  - [10. State verification or behavior verification: when do you assert on calls?](#10-state-verification-or-behavior-verification-when-do-you-assert-on-calls)
  - [11. What does code coverage measure, and what are its limits?](#11-what-does-code-coverage-measure-and-what-are-its-limits)
  - [12. What is mutation testing?](#12-what-is-mutation-testing)
  - [13. How do you test private methods?](#13-how-do-you-test-private-methods)
  - [14. What are the pros and cons of snapshot testing?](#14-what-are-the-pros-and-cons-of-snapshot-testing)
  - [15. How do you test asynchronous code?](#15-how-do-you-test-asynchronous-code)
  - [16. What makes a test deterministic, and how do you control time, randomness and the network?](#16-what-makes-a-test-deterministic-and-how-do-you-control-time-randomness-and-the-network)
  - [17. How do you manage test data: fixtures, factories and builders?](#17-how-do-you-manage-test-data-fixtures-factories-and-builders)
- [Tools and Practice](#tools-and-practice)
  - [18. Jest, Vitest or the Node.js built-in test runner: how do you choose?](#18-jest-vitest-or-the-nodejs-built-in-test-runner-how-do-you-choose)
  - [19. How do you write a unit test with mocks in Jest and in Vitest?](#19-how-do-you-write-a-unit-test-with-mocks-in-jest-and-in-vitest)
  - [20. How does module mocking work in Jest and Vitest, and what are the pitfalls?](#20-how-does-module-mocking-work-in-jest-and-vitest-and-what-are-the-pitfalls)
  - [21. What is property-based testing, and how do you use fast-check?](#21-what-is-property-based-testing-and-how-do-you-use-fast-check)
  - [22. How do you test code that uses timers, debounce, retries or the current time?](#22-how-do-you-test-code-that-uses-timers-debounce-retries-or-the-current-time)
  - [23. How does the Node.js built-in test runner look in practice?](#23-how-does-the-nodejs-built-in-test-runner-look-in-practice)
  - [24. What are the principles of React Testing Library?](#24-what-are-the-principles-of-react-testing-library)
  - [25. Which RTL queries should you prefer, and why `getByRole` first?](#25-which-rtl-queries-should-you-prefer-and-why-getbyrole-first)
  - [26. `user-event` or `fireEvent`?](#26-user-event-or-fireevent)
  - [27. How do you mock network calls in component tests with MSW?](#27-how-do-you-mock-network-calls-in-component-tests-with-msw)
  - [28. How do you test custom hooks and components that need providers?](#28-how-do-you-test-custom-hooks-and-components-that-need-providers)
  - [29. What is a component test, and where do Storybook interaction tests fit?](#29-what-is-a-component-test-and-where-do-storybook-interaction-tests-fit)
  - [30. How does visual regression testing work, and what are its risks?](#30-how-does-visual-regression-testing-work-and-what-are-its-risks)
  - [31. Playwright or Cypress: how do you choose?](#31-playwright-or-cypress-how-do-you-choose)
  - [32. How do you write reliable Playwright tests?](#32-how-do-you-write-reliable-playwright-tests)
  - [33. How do you automate accessibility testing?](#33-how-do-you-automate-accessibility-testing)
  - [34. How do you test Express APIs with Supertest?](#34-how-do-you-test-express-apis-with-supertest)
  - [35. In-memory database or a real database for tests?](#35-in-memory-database-or-a-real-database-for-tests)
  - [36. How do you use Testcontainers?](#36-how-do-you-use-testcontainers)
  - [37. How do you test Mongoose models and repositories?](#37-how-do-you-test-mongoose-models-and-repositories)
  - [38. How do you test AWS code (Lambda, SQS, SNS, DynamoDB)?](#38-how-do-you-test-aws-code-lambda-sqs-sns-dynamodb)
  - [39. How do you test a Lambda handler?](#39-how-do-you-test-a-lambda-handler)
  - [40. How do you test SQS or SNS consumers that must be idempotent?](#40-how-do-you-test-sqs-or-sns-consumers-that-must-be-idempotent)
  - [41. What is contract testing, and how does Pact work?](#41-what-is-contract-testing-and-how-does-pact-work)
  - [42. How do you do API testing with Postman and Newman?](#42-how-do-you-do-api-testing-with-postman-and-newman)
  - [43. How do you do load and performance testing?](#43-how-do-you-do-load-and-performance-testing)
  - [44. What security testing belongs in a CI pipeline?](#44-what-security-testing-belongs-in-a-ci-pipeline)
- [Strategy and Leadership](#strategy-and-leadership)
  - [45. How do you design a testing strategy for a team?](#45-how-do-you-design-a-testing-strategy-for-a-team)
  - [46. What should you test, and what should you not test?](#46-what-should-you-test-and-what-should-you-not-test)
  - [47. How do you test legacy code that has no tests?](#47-how-do-you-test-legacy-code-that-has-no-tests)
  - [48. How do you run tests effectively in a CI pipeline (stages and parallelization)?](#48-how-do-you-run-tests-effectively-in-a-ci-pipeline-stages-and-parallelization)
  - [49. What quality gates would you set in a pipeline?](#49-what-quality-gates-would-you-set-in-a-pipeline)
  - [50. What is a good policy for flaky tests?](#50-what-is-a-good-policy-for-flaky-tests)
  - [51. What causes flaky tests, and how do you fix each cause?](#51-what-causes-flaky-tests-and-how-do-you-fix-each-cause)
- [AI-Assisted Testing](#ai-assisted-testing)
  - [52. How do you review AI-generated tests? What are the red flags?](#52-how-do-you-review-ai-generated-tests-what-are-the-red-flags)
  - [53. How do you use AI to generate tests and fix CI failures responsibly?](#53-how-do-you-use-ai-to-generate-tests-and-fix-ci-failures-responsibly)
  - [54. Who owns tests, and how do you build a quality culture?](#54-who-owns-tests-and-how-do-you-build-a-quality-culture)
  - [55. What does shifting left mean for testing?](#55-what-does-shifting-left-mean-for-testing)
  - [56. How do you test in production safely?](#56-how-do-you-test-in-production-safely)
  - [57. What goes into a definition of done for testing?](#57-what-goes-into-a-definition-of-done-for-testing)
  - [58. How do you work with QA, and how do you estimate testing effort?](#58-how-do-you-work-with-qa-and-how-do-you-estimate-testing-effort)
- [Scenario Questions](#scenario-questions)
  - [59. Your CI is red because of a flaky test. What do you do?](#59-your-ci-is-red-because-of-a-flaky-test-what-do-you-do)
  - [60. Your team has 100% coverage, but bugs still reach production. What do you do?](#60-your-team-has-100-coverage-but-bugs-still-reach-production-what-do-you-do)
  - [61. How would you test a payment webhook handler?](#61-how-would-you-test-a-payment-webhook-handler)
  - [62. How do you test an SQS consumer that must be idempotent?](#62-how-do-you-test-an-sqs-consumer-that-must-be-idempotent)
  - [63. How do you test code that depends on the current time?](#63-how-do-you-test-code-that-depends-on-the-current-time)
  - [64. How do you speed up a slow test suite?](#64-how-do-you-speed-up-a-slow-test-suite)

## Verified setup

All samples were run on Node.js 24 in a scratch folder outside this repository. Package versions at the time of writing (December 2026):

| Tool | Version used | Notes |
|------|--------------|-------|
| Vitest | 5.1 | Main runner for most samples, with `@vitest/coverage-v8` |
| Jest | 30.5 | CommonJS sample |
| `node:test` | built into Node 24 | No install needed |
| React / React Testing Library | 19.3 / 16.3 | RTL 16 needs `@testing-library/dom` as a peer dependency |
| `@testing-library/user-event` | 14.6 | Use `userEvent.setup()` |
| MSW | 3.0 | `http` and `HttpResponse` handlers, `setupServer` from `msw/node` |
| Playwright | 1.66 | Chromium only |
| Supertest / Express | 7.3 / 5.3 | |
| aws-sdk-client-mock | 4.1 | With AWS SDK v3 |
| mongodb-memory-server | 12.1 | Downloads a real `mongod` binary on first run |
| fast-check | 5.0 | `import * as fc from 'fast-check'` |

Not run here: Cypress, Pact, Testcontainers, LocalStack, SAM CLI, k6, Artillery, Newman, Stryker, Storybook. Their sections describe usage from documentation and experience, and the answers say so where it matters.

---

## Fundamentals

### 1. What are the main types of tests, and what does each one prove?

| Type | Scope | Proves | Typical speed |
|------|-------|--------|---------------|
| Unit | One function or class, collaborators replaced | The logic is correct in isolation | Milliseconds |
| Integration | Several modules or a real dependency (DB, queue, HTTP layer) | The pieces work together and the wiring is right | 10 ms to seconds |
| End-to-end (e2e) | Whole system through the UI or public API | A real user journey works | Seconds to minutes |
| Contract | The agreement between a consumer and a provider | Two services still agree on request and response shape | Milliseconds to seconds |
| Smoke | A handful of critical paths on a fresh deployment | The build is alive and not obviously broken | Under a minute |
| Regression | Any test that guards a bug that was fixed or a behavior that must not change | Old behavior has not broken | Varies |

"Regression" describes a purpose, not a level. A unit test written after a bug fix is a regression test.

### 2. What is the test pyramid, and how does it differ from the testing trophy?

The pyramid (Mike Cohn) says: many fast unit tests at the base, fewer integration tests in the middle, very few e2e tests at the top. The reasoning is cost. Lower-level tests are faster, more stable and point to the failing line.

The trophy (Kent C. Dodds) puts most of the weight on integration tests, with static analysis (TypeScript, ESLint) as the base, some unit tests and a few e2e tests above. The argument is that in modern frontends and services, bugs live in the wiring between modules, and tests that render a component with its children or call an API route with a real DB give more confidence per test.

A practical position for a MERN and Node.js team:

- Pure business logic (pricing, validation, state machines): unit tests.
- React components: component tests with RTL that render real children and mock only the network (MSW).
- Express routes and Mongoose models: integration tests against the real framework and a real database engine.
- Lambda and SQS consumers: unit tests with a mocked SDK plus a small number of integration tests against LocalStack or a dev stack.
- Three to ten e2e tests for revenue-critical journeys.

The shape matters less than the principle: push each check to the cheapest level that can catch the bug.

### 3. Where do you draw the line between a unit test and an integration test?

The definition that holds up in practice: a unit test is fast, runs in-process, and has no I/O (no network, no disk, no real DB, no real clock). If it touches a real database, a real HTTP server or the file system, it is an integration test, even if it only covers one function.

Some teams use "unit" for one class with everything else mocked (the solitary or London style), others for a unit of behavior that may span several classes (the sociable or Detroit style). State which one your team uses. Mixing them produces over-mocked tests in one place and slow tests in another.

### 4. What are smoke, sanity and regression tests, and where do they run?

- Smoke test: after each deployment, hit the health endpoint, log in, and load the main page or call the main API. Run it against the deployed environment, as a gate before the rest of a pipeline or before promoting a release.
- Sanity test: a narrow check after a small change or hotfix that the changed area works. It is informal and often manual.
- Regression suite: the full set of automated tests that runs on every change to make sure existing behavior is unchanged.

A good smoke test finishes in under a minute and uses a dedicated test account, so it never pollutes real data.

### 5. What is TDD, and when does it help?

Test-driven development follows a loop: write a failing test (red), write the least code to pass (green), refactor with the tests as a safety net.

It helps most when:

- The requirement is clear but the design is open (pure logic, parsers, validators).
- You fix a bug: write a failing test that reproduces it first.
- You work on code that will be hard to test later, since TDD forces small seams.

It helps less for exploratory UI work, spikes and glue code where the shape is unknown. At senior level the honest answer is "I use it where the feedback loop is tight and I always write the reproduction test first for bugs", not a claim of strict TDD everywhere.

### 6. What is BDD, and what is Given-When-Then?

Behavior-driven development describes behavior in business language that developers, QA and product share. Scenarios use Given (context), When (action), Then (observable outcome):

```gherkin
Scenario: Overdue invoice reminder
  Given an unpaid invoice that was due yesterday
  When the daily reminder job runs
  Then the customer receives one overdue email
```

Cucumber and similar tools execute these files, but the value is the conversation and the shared language. Many teams get the benefit without the tooling by naming tests in the same style (`it('sends one email when the invoice is overdue')`) and structuring the body as Given-When-Then. Tooling is worth its cost only when non-developers actually read and write the scenarios.

### 7. What is the Arrange-Act-Assert pattern?

AAA splits a test into three visible blocks: set up inputs and doubles (Arrange), run the one behavior under test (Act), check the outcome (Assert). It is the same idea as Given-When-Then.

```js
it('applies a 10% discount to orders over 100', () => {
  // Arrange
  const cart = buildCart({ items: [{ price: 120, qty: 1 }] });
  // Act
  const total = priceCart(cart);
  // Assert
  expect(total).toBe(108);
});
```

Signs of a broken structure: multiple Act steps in one test, assertions in the middle of the setup, or a loop with conditions inside the test body.

### 8. What makes a good test? (FIRST)

FIRST is a checklist:

- Fast: milliseconds for unit tests, so people run them on every save.
- Isolated (Independent): no shared state and no order dependence. A test passes alone and in any order.
- Repeatable: same result on any machine, any day, any time zone.
- Self-validating: pass or fail by assertion, with no manual log reading.
- Timely: written close to the code, ideally before or alongside it.

Beyond FIRST, a good test fails for one clear reason, has a name that describes behavior, asserts on observable behavior rather than implementation, and gives a failure message that tells you what broke without opening the debugger.

### 9. What are test doubles? Explain dummy, stub, spy, mock and fake.

| Double | Purpose | Example |
|--------|---------|---------|
| Dummy | Fills a parameter that is never used | `new OrderService(null, dummyLogger)` |
| Stub | Returns canned answers so the code under test can proceed | `getRate: () => 1.2` |
| Spy | Records how it was called, often wrapping the real thing | `jest.spyOn(console, 'error')` |
| Mock | A spy with pre-programmed expectations, verified at the end | `expect(mailer.send).toHaveBeenCalledWith(...)` |
| Fake | A working but simplified implementation | In-memory repository, `Map`-backed cache |

```js
const dummy = {};                                       // dummy: passed, never used
const rateStub = { getRate: () => 1.2 };                // stub: canned answer
const mailer = { send: vi.fn() };                       // spy/mock: records calls
const seen = new Set();                                 // fake: real behavior, simple storage
const seenEvents = { markIfNew: async (id) => (seen.has(id) ? false : (seen.add(id), true)) };
```

In Jest and Vitest, `fn()` creates something that works as a stub and a spy at once, which is why the terms blur in practice. The distinction still matters when you decide what to assert: stubs feed inputs, mocks and spies verify outputs to collaborators.

### 10. State verification or behavior verification: when do you assert on calls?

Assert on state (return values, stored data) when you can. Assert on calls only when the call is the observable result: "an email was sent", "the event was published", "the payment API was called once with this idempotency key".

Asserting that an internal helper was called with certain arguments ties the test to the implementation. A refactor that keeps behavior the same breaks the test. Prefer a fake (in-memory repository) and assert on its contents over a mock that asserts `save` was called with an exact object.

### 11. What does code coverage measure, and what are its limits?

Coverage tells you which lines, branches, functions or statements ran during tests. It does not tell you whether any assertion checked the result.

```js
it('covers everything and checks nothing', () => {
  calculateTax({ amount: 100, country: 'DE' }); // no expect: 100% coverage, zero protection
});
```

Use it as a negative signal: low coverage in a critical module shows blind spots. Do not use it as a goal on its own, because people then write assertion-free tests (Goodhart's law). Better practices: set a modest floor on changed lines (diff coverage), watch the trend, require branch coverage for decision-heavy code, and complement it with mutation testing. See [question 60](#60-your-team-has-100-coverage-but-bugs-still-reach-production-what-do-you-do).

### 12. What is mutation testing?

A mutation tool (Stryker for JavaScript and TypeScript, PIT for Java) makes small changes to your source, such as `>` to `>=`, `+` to `-`, or removing a statement, and re-runs the tests. If the tests still pass, the mutant "survived", which means no test noticed the change. The mutation score is killed mutants divided by total mutants.

It measures the strength of assertions, which coverage cannot. It is slow, so run it on a critical module or on changed files in CI, not on the whole repo for every commit. Surviving mutants in a pricing function are a concrete to-do list of missing tests.

### 13. How do you test private methods?

Usually you do not. A private method is an implementation detail and is exercised through the public API. Testing it directly locks in the structure.

If a private method is complex enough that you want to test it alone, that is a design signal: extract it into its own module or class with a public interface and test that. In JavaScript, avoid hacks such as reading `#private` fields or exporting functions only for tests. If you must expose something for a legacy seam, export it explicitly and name it for what it is.

### 14. What are the pros and cons of snapshot testing?

Pros: cheap to write, good at catching unintended changes in stable, serializable output (error messages, generated config, API response shape, a small component).

Cons: large snapshots are reviewed by pressing "update" without reading, they fail for irrelevant changes (class names, ordering), and they say what the output is, not what it should be.

Guidelines:

- Keep snapshots small and focused. Prefer inline snapshots (`toMatchInlineSnapshot`) so they sit next to the test and show up in code review.
- Never snapshot a whole page or a large DOM tree.
- Snapshot data you own and that is stable. For UI behavior, assert on roles and text.
- Review snapshot changes in pull requests like code.

### 15. How do you test asynchronous code?

Return or `await` the promise so the runner waits for it. A test that forgets to await can pass while the assertion runs after the test finished.

```js
it('resolves with the user', async () => {
  await expect(getUser('1')).resolves.toEqual({ id: '1' });
});

it('rejects for an unknown user', async () => {
  await expect(getUser('x')).rejects.toThrow('not found');
});
```

Rules:

- Use `async/await` in tests. Avoid `done` callbacks except for event emitters, where they are still sometimes the clearest option.
- Never wait with a fixed `setTimeout`. Wait on a condition: `await screen.findByText(...)`, `vi.waitFor(() => ...)`, or Playwright's auto-waiting assertions.
- When you assert that a promise rejects while using fake timers, attach the `rejects` handler before advancing time, otherwise Node reports an unhandled rejection (see the sample in [question 22](#22-how-do-you-test-code-that-uses-timers-debounce-retries-or-the-current-time)).
- Also test the failure path: rejected promises, timeouts and partial failures.

See also [JavaScript async](../javascript/async.md).

### 16. What makes a test deterministic, and how do you control time, randomness and the network?

A deterministic test produces the same result every run. The usual sources of non-determinism, and the fix for each:

| Source | Fix |
|--------|-----|
| Current time | Inject a clock (`now = () => new Date()`), or use fake timers with `setSystemTime` |
| Randomness and IDs | Inject the generator or seed it; assert on shape, not value |
| Network | Mock at the network boundary (MSW, `nock`, Playwright `page.route`), or use a local fake server |
| Time zone and locale | Pin `TZ` in the test script (`TZ=UTC`) and format with an explicit locale |
| File system and ports | Use temp directories and port `0` (the OS picks a free port) |
| Concurrency and ordering | Do not depend on execution order or on `Promise.race` timing; await explicit events |
| Shared state | Reset in `beforeEach`; give each test its own data |

Injecting a dependency is nearly always better than patching globals, because the seam is visible in the code and works in any runner.

### 17. How do you manage test data: fixtures, factories and builders?

- Fixtures: static JSON or SQL files. Simple, but they grow stale and hide which fields matter for a test.
- Factories: functions that return a valid object with sensible defaults and accept overrides.
- Builders: chainable factories for complex aggregates (`anOrder().withItems(3).paid().build()`).

```js
export const buildUser = (overrides = {}) => ({
  id: crypto.randomUUID(),
  email: `user-${Math.random().toString(36).slice(2)}@example.com`,
  role: 'member',
  active: true,
  ...overrides,
});

it('rejects inactive users', () => {
  expect(canLogin(buildUser({ active: false }))).toBe(false); // only the relevant field is visible
});
```

Principles: each test creates the data it needs (no shared seed that every test mutates), the test shows only the fields that matter to the scenario, and for databases you clean up with `deleteMany` in `beforeEach` or run each test in its own database or schema. Libraries such as `@faker-js/faker` generate realistic values, and a seed keeps failures reproducible.

---

## Tools and Practice

### 18. Jest, Vitest or the Node.js built-in test runner: how do you choose?

| Aspect | Jest | Vitest | `node:test` |
|--------|------|--------|-------------|
| Install | Dev dependency | Dev dependency | Built into Node.js |
| ESM and TypeScript | Needs transform config; ESM support is still behind a flag | Native, uses Vite | ESM native; TypeScript only via Node's type stripping or a loader |
| Speed | Good, worker-based | Very good, with watch mode that re-runs related tests | Fast start, few features |
| API | `jest.fn`, `jest.mock`, snapshots, fake timers | Jest-compatible (`vi.fn`, `vi.mock`) plus in-source and browser mode | `mock.fn`, `mock.timers`, `assert` |
| Ecosystem | Largest, many examples | Fast-growing, works with Vite and Storybook | Small, no plugins |
| Best for | Existing Jest codebases, React Native | New Vite, React and TypeScript projects | Libraries and small services with no dependencies to install |

Recommendation: keep Jest where it works and migration has no business value. Choose Vitest for new Vite-based or ESM-first projects, and for Node services written as ESM with TypeScript. Choose `node:test` for small packages, scripts and tools where zero dependencies is a feature.

The API surface is close enough that migrating Jest to Vitest is mostly a find-and-replace of `jest.` to `vi.` plus config. Watch for differences: `vi.mock` factories, `globals: true` if you rely on global `describe` and `expect`, and fake-timer details.

### 19. How do you write a unit test with mocks in Jest and in Vitest?

Inject collaborators so the test can replace them. The service below takes a repository and a mailer.

```js
// src/orderService.js
export function createOrderService({ repo, mailer, clock = () => new Date() }) {
  return {
    async placeOrder({ userId, items }) {
      if (items.length === 0) throw new Error('Order must contain at least one item');
      const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
      const order = await repo.save({ userId, items, total, createdAt: clock().toISOString() });
      await mailer.send(userId, `Order ${order.id} confirmed`);
      return order;
    },
  };
}
```

Vitest:

```js
// tests/orderService.test.js
import { describe, it, expect, vi } from 'vitest';
import { createOrderService } from '../src/orderService.js';

describe('placeOrder', () => {
  const items = [{ sku: 'A', price: 10, qty: 2 }, { sku: 'B', price: 5, qty: 1 }];

  it('saves the order with the computed total and sends a confirmation', async () => {
    // Arrange
    const repo = { save: vi.fn(async (o) => ({ ...o, id: 'o-1' })) }; // stub + spy
    const mailer = { send: vi.fn().mockResolvedValue(undefined) };    // spy
    const service = createOrderService({ repo, mailer, clock: () => new Date('2026-12-01T10:00:00Z') });

    // Act
    const order = await service.placeOrder({ userId: 'u-1', items });

    // Assert
    expect(order).toMatchObject({ id: 'o-1', total: 25, createdAt: '2026-12-01T10:00:00.000Z' });
    expect(repo.save).toHaveBeenCalledOnce();
    expect(mailer.send).toHaveBeenCalledWith('u-1', 'Order o-1 confirmed');
  });

  it('rejects an empty order and does not touch collaborators', async () => {
    const repo = { save: vi.fn() };
    const mailer = { send: vi.fn() };
    const service = createOrderService({ repo, mailer });

    await expect(service.placeOrder({ userId: 'u-1', items: [] })).rejects.toThrow(/at least one item/);
    expect(repo.save).not.toHaveBeenCalled();
    expect(mailer.send).not.toHaveBeenCalled();
  });

  it('does not send mail when saving fails', async () => {
    const repo = { save: vi.fn().mockRejectedValue(new Error('db down')) };
    const mailer = { send: vi.fn() };
    const service = createOrderService({ repo, mailer });

    await expect(service.placeOrder({ userId: 'u-1', items })).rejects.toThrow('db down');
    expect(mailer.send).not.toHaveBeenCalled();
  });
});
```

Jest (CommonJS) uses the same ideas with `jest.fn()`, `jest.spyOn` and `jest.useFakeTimers()`:

```js
// jest/notifier.test.js
const { createNotifier } = require('./notifier');

describe('notifyOverdue', () => {
  const today = new Date('2026-12-01');
  const invoices = [
    { id: 'i1', due: '2026-11-01', paid: false, customerEmail: 'a@x.co' },
    { id: 'i2', due: '2026-11-01', paid: true, customerEmail: 'b@x.co' },
    { id: 'i3', due: '2026-12-31', paid: false, customerEmail: 'c@x.co' },
  ];

  it('emails only unpaid, past-due invoices', async () => {
    const emailClient = { send: jest.fn().mockResolvedValue(undefined) };
    const notifier = createNotifier({ emailClient, logger: { error: jest.fn() } });

    const count = await notifier.notifyOverdue(invoices, today);

    expect(count).toBe(1);
    expect(emailClient.send).toHaveBeenCalledTimes(1);
    expect(emailClient.send).toHaveBeenCalledWith({ to: 'a@x.co', subject: 'Invoice i1 is overdue' });
  });

  it('logs and continues when one email fails', async () => {
    const emailClient = { send: jest.fn().mockRejectedValueOnce(new Error('smtp')).mockResolvedValue(undefined) };
    const logger = { error: jest.fn() };
    const two = [invoices[0], { ...invoices[0], id: 'i4', customerEmail: 'd@x.co' }];

    await createNotifier({ emailClient, logger }).notifyOverdue(two, today);

    expect(logger.error).toHaveBeenCalledWith('failed to notify i1', expect.any(Error));
    expect(emailClient.send).toHaveBeenCalledTimes(2);
  });

  it('jest.spyOn wraps a real method and can be restored', () => {
    const calc = { add: (a, b) => a + b };
    const spy = jest.spyOn(calc, 'add');
    expect(calc.add(2, 3)).toBe(5);
    expect(spy).toHaveBeenCalledWith(2, 3);
    spy.mockRestore();
  });

  it('fake timers and system time', () => {
    jest.useFakeTimers().setSystemTime(new Date('2026-12-25T00:00:00Z'));
    const cb = jest.fn();
    setTimeout(cb, 1000);
    jest.advanceTimersByTime(1000);
    expect(cb).toHaveBeenCalled();
    expect(new Date().getUTCDate()).toBe(25);
    jest.useRealTimers();
  });
});
```

Points to say in an interview: the test checks the result and the one collaboration that matters (mail sent after save), it covers the failure path (no mail when save fails), and `mockReset` or fresh doubles per test avoid leakage.

### 20. How does module mocking work in Jest and Vitest, and what are the pitfalls?

`jest.mock(path)` and `vi.mock(path)` replace a module for the whole test file. Both calls are hoisted above imports, so the mock is in place when the module under test is loaded.

```js
// tests/moduleMock.test.js
import { it, expect, vi, beforeEach } from 'vitest';

vi.mock('../src/priceApi.js', () => ({ fetchPrice: vi.fn() }));
import { fetchPrice } from '../src/priceApi.js';
import { totalFor } from '../src/cart.js';

beforeEach(() => vi.mocked(fetchPrice).mockReset());

it('sums prices returned by the (mocked) module', async () => {
  vi.mocked(fetchPrice).mockResolvedValueOnce(10).mockResolvedValueOnce(2.5);
  expect(await totalFor(['a', 'b'])).toBe(12.5);
  expect(fetchPrice).toHaveBeenCalledTimes(2);
});
```

Pitfalls:

- Module mocks are global to the file and easy to forget to reset. Reset in `beforeEach`.
- The hoisting means you cannot reference a variable defined in the test file from the factory unless it is created with `vi.hoisted` (or named with a `mock` prefix in Jest).
- Mocking your own modules couples the test to the file structure. Prefer dependency injection for your code and module mocks for third-party or hard-to-inject code.
- With ESM in Jest, `jest.mock` needs extra configuration. Vitest handles ESM natively.
- Mocking too much means the test only proves that your mocks agree with your code.

### 21. What is property-based testing, and how do you use fast-check?

Instead of hand-picked examples, you state a property that must hold for all inputs, and the library generates many random inputs and shrinks a failure to a minimal counterexample.

```js
// src/chunk.js
export function chunk(items, size) {
  if (!Number.isInteger(size) || size < 1) throw new RangeError('size must be a positive integer');
  const out = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}
```

```js
// tests/chunk.property.test.js
import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { chunk } from '../src/chunk.js';

describe('chunk (properties)', () => {
  it('concatenating the chunks gives back the input', () => {
    fc.assert(
      fc.property(fc.array(fc.integer()), fc.integer({ min: 1, max: 20 }), (arr, size) => {
        expect(chunk(arr, size).flat()).toEqual(arr);
      }),
    );
  });

  it('every chunk is non-empty and at most `size` long; only the last may be short', () => {
    fc.assert(
      fc.property(fc.array(fc.integer()), fc.integer({ min: 1, max: 20 }), (arr, size) => {
        const parts = chunk(arr, size);
        parts.forEach((p, i) => {
          expect(p.length).toBeGreaterThan(0);
          expect(p.length).toBeLessThanOrEqual(size);
          if (i < parts.length - 1) expect(p.length).toBe(size);
        });
      }),
    );
  });

  it('rejects invalid sizes', () => {
    fc.assert(fc.property(fc.integer({ max: 0 }), (size) => {
      expect(() => chunk([1], size)).toThrow(RangeError);
    }));
  });
});
```

Good properties to look for: round trips (`decode(encode(x)) === x`), idempotence (`sort(sort(x))` equals `sort(x)`), invariants (the total is preserved), and comparison with a simple oracle. Property tests find edge cases such as empty arrays or boundary sizes that examples miss. When one fails, fast-check prints the seed so you can replay it, and you should then add the shrunk case as a normal example test.

### 22. How do you test code that uses timers, debounce, retries or the current time?

Use fake timers so tests run instantly and deterministically, or inject a clock.

```js
// src/timing.js
export function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

export async function retry(fn, { retries = 3, delayMs = 100 } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < retries) await new Promise((r) => setTimeout(r, delayMs * 2 ** attempt));
    }
  }
  throw lastError;
}

export function isBusinessHours(now = new Date()) {
  const day = now.getUTCDay();
  const hour = now.getUTCHours();
  return day >= 1 && day <= 5 && hour >= 9 && hour < 17;
}

export class TtlCache {
  #map = new Map();
  constructor(ttlMs, now = () => Date.now()) { this.ttlMs = ttlMs; this.now = now; }
  set(k, v) { this.#map.set(k, { v, expires: this.now() + this.ttlMs }); }
  get(k) {
    const e = this.#map.get(k);
    if (!e) return undefined;
    if (this.now() >= e.expires) { this.#map.delete(k); return undefined; }
    return e.v;
  }
}
```

```js
// tests/timing.test.js
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { debounce, retry, isBusinessHours, TtlCache } from '../src/timing.js';

describe('with fake timers', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('debounce calls once with the last arguments', () => {
    const fn = vi.fn();
    const d = debounce(fn, 200);
    d('a'); d('b'); d('c');
    vi.advanceTimersByTime(199);
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(fn).toHaveBeenCalledExactlyOnceWith('c');
  });

  it('retry backs off exponentially and then succeeds', async () => {
    const fn = vi.fn().mockRejectedValueOnce(new Error('x')).mockRejectedValueOnce(new Error('x')).mockResolvedValue('ok');
    const promise = retry(fn, { retries: 3, delayMs: 100 });
    await vi.advanceTimersByTimeAsync(100); // first backoff
    expect(fn).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(200); // second backoff
    await expect(promise).resolves.toBe('ok');
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it('retry gives up after the last attempt', async () => {
    const fn = vi.fn().mockRejectedValue(new Error('always'));
    const promise = retry(fn, { retries: 1, delayMs: 10 });
    const assertion = expect(promise).rejects.toThrow('always'); // attach handler before advancing
    await vi.advanceTimersByTimeAsync(10);
    await assertion;
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it('depends on the current time without touching the real clock', () => {
    vi.setSystemTime(new Date('2026-12-07T09:00:00Z')); // Monday
    expect(isBusinessHours()).toBe(true);
    vi.setSystemTime(new Date('2026-12-06T12:00:00Z')); // Sunday
    expect(isBusinessHours()).toBe(false);
  });

  it('TtlCache expires entries (fixed version of a flaky sleep-based test)', () => {
    const cache = new TtlCache(50);
    cache.set('k', 1);
    vi.advanceTimersByTime(49);
    expect(cache.get('k')).toBe(1);
    vi.advanceTimersByTime(1);
    expect(cache.get('k')).toBeUndefined();
  });
});

it('TtlCache with an injected clock needs no fake timers at all', () => {
  let now = 1_000;
  const cache = new TtlCache(50, () => now);
  cache.set('k', 1);
  now += 50;
  expect(cache.get('k')).toBeUndefined();
});
```

Notes:

- `advanceTimersByTimeAsync` also flushes promise callbacks between timers, which retry loops need. The sync version does not.
- `setSystemTime` fixes `Date.now()` and `new Date()` without moving timers.
- Always restore real timers in `afterEach`. A leaked fake timer causes later tests in the same file to hang.
- Injecting `now` (the last test) is the most robust, since it needs no global patching.
- Node's built-in runner offers the same through `t.mock.timers.enable({ apis: ['setTimeout'] })` and `t.mock.timers.tick(ms)`.

### 23. How does the Node.js built-in test runner look in practice?

```js
// nodetest/debounce.test.js
import { test, describe, mock } from 'node:test';
import assert from 'node:assert/strict';
import { debounce } from '../src/timing.js';

describe('debounce with node:test', () => {
  test('fires once after the delay using mocked timers', (t) => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const fn = mock.fn();
    const d = debounce(fn, 200);
    d('a');
    d('b');
    t.mock.timers.tick(200);
    assert.equal(fn.mock.callCount(), 1);
    assert.deepEqual(fn.mock.calls[0].arguments, ['b']);
  });

  test('async test with a rejected promise', async () => {
    await assert.rejects(Promise.reject(new TypeError('bad')), TypeError);
  });
});
```

Run it with `node --test "nodetest/*.test.js"`. Useful flags: `--experimental-test-coverage` for a built-in coverage report, `--test-reporter=spec` for readable output, `--watch` for re-runs, and `--test-name-pattern` to filter. The runner is stable since Node 20, but its mocking and assertion API is smaller than Jest or Vitest, and there is no jsdom integration, while snapshot support is newer than in the larger tools. The repository's `.nvmrc` pins Node 20, where `node:test` is available; verify newer options such as coverage flags against the Node version you run in CI.

### 24. What are the principles of React Testing Library?

The guiding principle: the more your tests resemble the way your software is used, the more confidence they give. In practice:

- Render the component the way an app does and interact like a user (click, type, tab).
- Query by what users perceive: role, accessible name, label text, visible text. Avoid class names, component names and internal state.
- Do not test implementation details such as `useState` values, instance methods or the number of renders.
- Assert on what the user sees: text, enabled or disabled state, `role="alert"` messages.
- Mock only what crosses the system boundary (network, browser APIs), not child components.

A side effect is that refactoring (switching from Redux to Zustand, splitting a component) does not break the tests when behavior is unchanged.

### 25. Which RTL queries should you prefer, and why `getByRole` first?

Priority order from the Testing Library docs:

1. Accessible to everyone: `getByRole` (with `name`), `getByLabelText`, `getByPlaceholderText`, `getByText`, `getByDisplayValue`.
2. Semantic: `getByAltText`, `getByTitle`.
3. Last resort: `getByTestId`.

`getByRole('button', { name: /save/i })` checks that the element has the right role and an accessible name, so the test doubles as a light accessibility check. If you cannot find an element by role, the markup is often not accessible, which is a real defect.

Query variants: `getBy` throws if missing (use for presence), `queryBy` returns `null` (use to assert absence), `findBy` returns a promise that waits (use for async appearance). Use `within(...)` to scope a query to a region, and `screen` instead of destructuring from `render`.

### 26. `user-event` or `fireEvent`?

Use `@testing-library/user-event`. `fireEvent.click` dispatches one DOM event. `userEvent.click` simulates a real interaction: pointer events, focus, hover, and for typing, keydown, keypress, input and keyup for each character. That catches bugs such as a disabled button that still handles clicks, or an input that depends on focus.

```js
const user = userEvent.setup();   // create once per test, before render
await user.type(screen.getByLabelText(/email/i), 'ada@example.com');
await user.click(screen.getByRole('button', { name: /submit/i }));
```

All `user-event` v14 calls are async, so `await` them. Use `fireEvent` only for events the library cannot produce, such as `scroll` or custom events.

### 27. How do you mock network calls in component tests with MSW?

Mock Service Worker intercepts requests at the network layer (in Node via `msw/node`, in the browser via a service worker). The component calls the real `fetch`, so the test covers URL building, headers, status handling and JSON parsing.

```jsx
// src/UserSearch.jsx
import { useState } from 'react';

export function UserSearch() {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState('idle');

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('loading');
    try {
      const url = new URL('/api/users', window.location.origin);
      url.searchParams.set('q', query);
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setUsers(await res.json());
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="q">Search users</label>
      <input id="q" value={query} onChange={(e) => setQuery(e.target.value)} />
      <button type="submit">Search</button>
      {status === 'loading' && <p role="status">Loading...</p>}
      {status === 'error' && <p role="alert">Something went wrong</p>}
      {status === 'done' && users.length === 0 && <p>No users found</p>}
      <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>
    </form>
  );
}
```

```jsx
// tests/UserSearch.test.jsx
// @vitest-environment jsdom
import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import axe from 'axe-core';
import { UserSearch } from '../src/UserSearch.jsx';

const server = setupServer(
  http.get('*/api/users', ({ request }) => {
    const q = new URL(request.url).searchParams.get('q');
    return HttpResponse.json(q === 'ada' ? [{ id: 1, name: 'Ada Lovelace' }] : []);
  }),
);
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('UserSearch', () => {
  it('shows matching users after the user types and submits', async () => {
    const user = userEvent.setup();
    render(<UserSearch />);

    await user.type(screen.getByRole('textbox', { name: /search users/i }), 'ada');
    await user.click(screen.getByRole('button', { name: /search/i }));

    expect(await screen.findByText('Ada Lovelace')).toBeInTheDocument();
  });

  it('shows an empty state', async () => {
    const user = userEvent.setup();
    render(<UserSearch />);
    await user.type(screen.getByLabelText(/search users/i), 'nobody');
    await user.click(screen.getByRole('button', { name: /search/i }));
    expect(await screen.findByText('No users found')).toBeInTheDocument();
  });

  it('shows an accessible error when the API fails', async () => {
    server.use(http.get('*/api/users', () => new HttpResponse(null, { status: 500 })));
    const user = userEvent.setup();
    render(<UserSearch />);
    await user.click(screen.getByRole('button', { name: /search/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong');
  });

  it('has no detectable axe violations', async () => {
    const { container } = render(<UserSearch />);
    const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } }); // jsdom has no layout
    expect(results.violations).toEqual([]);
  });
});
```

Notes:

- `onUnhandledRequest: 'error'` fails the test if the component makes a call you did not mock. That finds accidental calls.
- `server.use(...)` overrides a handler for one test; `resetHandlers` in `afterEach` restores defaults.
- The same handlers can serve Storybook, local development and Playwright, so the mocks are written once.
- Compared with `jest.mock('axios')` or mocking `fetch`, MSW survives a switch of HTTP client.
- The last test uses `axe-core` directly. jsdom has no layout, so the color-contrast rule is turned off. See [question 33](#33-how-do-you-automate-accessibility-testing).

### 28. How do you test custom hooks and components that need providers?

For a hook, use `renderHook`; for state updates wrap calls in `act`. If the hook needs context (router, query client, theme), pass a `wrapper`.

```jsx
import { renderHook, act } from '@testing-library/react';

const wrapper = ({ children }) => <QueryClientProvider client={makeTestClient()}>{children}</QueryClientProvider>;

it('toggles', () => {
  const { result } = renderHook(() => useToggle(false), { wrapper });
  act(() => result.current.toggle());
  expect(result.current.value).toBe(true);
});
```

Create a fresh provider per test (a new `QueryClient` with `retry: false`) so cache state does not leak between tests. If a hook is only used by one component, test it through that component, which matches real usage better. Create a custom `render` helper that wraps providers once, and export it from a test utilities file. See [React hooks](../react/hooks.md).

### 29. What is a component test, and where do Storybook interaction tests fit?

A component test renders one component or a small tree in isolation, with the network mocked, and checks behavior. It can run in jsdom (fast, no real layout) or in a real browser (Vitest browser mode, Playwright component testing, Storybook).

Storybook turns each story into a test. A `play` function simulates interactions and assertions after render, and the Storybook Vitest addon runs stories as tests in a real browser, with optional accessibility and coverage reporting. The older `@storybook/test-runner` is the previous generation. Use it when the team already writes stories as a living component catalog, because the same story serves documentation, manual review, interaction tests and visual tests.

Choose by cost and fidelity: jsdom with RTL for logic and behavior, a real browser for layout, focus, scrolling and CSS, and e2e for flows across pages. I have not run Storybook tests for this guide, so check its current setup docs before adopting.

### 30. How does visual regression testing work, and what are its risks?

The tool renders a page or story, captures a screenshot, and compares it with an approved baseline. Playwright has `await expect(page).toHaveScreenshot()`. Hosted services (Chromatic, Percy) add cross-browser rendering and a review UI.

Risks: baselines differ across operating systems and font rendering (generate them in the same Docker image as CI), animations and dynamic data cause false positives (freeze time, disable animations, mask dynamic regions), and large screenshots become noise. Limit visual tests to design-system components and a few key pages, and keep review of diffs a part of the pull request.

### 31. Playwright or Cypress: how do you choose?

| Aspect | Playwright | Cypress |
|--------|------------|---------|
| Browsers | Chromium, Firefox, WebKit | Chrome family, Firefox, WebKit (experimental) |
| Architecture | Out-of-process, controls the browser by protocol | Runs inside the browser |
| Multi-tab, multi-origin, iframes | Supported | More limited |
| Parallelism | Built-in sharding and workers, free | Load-balanced parallel runs rely on Cypress Cloud |
| Debugging | Trace viewer, codegen, UI mode | Interactive time-travel runner |
| Language | JavaScript, TypeScript, Python, Java, .NET | JavaScript and TypeScript |
| Network mocking | `page.route` | `cy.intercept` |

For a new project, Playwright is the common default today because of free parallelism, cross-browser coverage and the trace viewer. Cypress remains a good choice for teams that value its runner and already have a large suite. I ran Playwright for this guide, not Cypress.

### 32. How do you write reliable Playwright tests?

```js
// e2e/tasks.spec.js
import { test, expect } from '@playwright/test';

test('user adds a task and sees it in the list', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('New task').fill('Write tests');
  await page.getByRole('button', { name: 'Add task' }).click();

  await expect(page.getByRole('list', { name: 'Task list' })).toContainText('Write tests'); // auto-waits
  await expect(page.getByLabel('New task')).toHaveValue('');
});

test('shows an error when the API fails (network stubbed with page.route)', async ({ page }) => {
  await page.route('**/api/tasks', (route) => route.fulfill({ status: 500, body: '{}' }));
  await page.goto('/');
  await page.getByLabel('New task').fill('Will fail');
  await page.getByRole('button', { name: 'Add task' }).click();

  await expect(page.getByRole('status')).toHaveText('Could not save task');
  await expect(page.getByRole('listitem')).toHaveCount(0);
});
```

```js
// playwright.config.js
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://localhost:4173', trace: 'on-first-retry' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: { command: 'node e2e/server.js', url: 'http://localhost:4173', reuseExistingServer: !process.env.CI },
});
```

Practices that remove flakiness:

- Use locators by role and label (`getByRole`, `getByLabel`). Avoid CSS and XPath chains.
- Use web-first assertions (`expect(locator).toHaveText(...)`), which retry until a timeout. Do not use `waitForTimeout`.
- Make each test independent: create its own data through the API and log in by reusing `storageState` instead of the UI.
- Stub third-party services with `page.route`, so a payment sandbox outage does not fail your build.
- Keep `retries` low and enable `trace: 'on-first-retry'`, so a failure produces a trace you can open. A retry that passes is reported as flaky and should be tracked.
- Shard across CI machines with `--shard=1/4`.

### 33. How do you automate accessibility testing?

Automated tools such as axe-core find a large share, but not all, of WCAG issues (missing labels, bad ARIA, low contrast, duplicate IDs). They do not replace keyboard and screen reader checks.

Layers:

1. Lint: `eslint-plugin-jsx-a11y` in the editor and CI.
2. Component tests: run `axe.run(container)` as in the sample in question 27, or use `jest-axe` or `vitest-axe` matchers. Disable the contrast rule in jsdom.
3. Browser tests: `@axe-core/playwright` scans a rendered page, including contrast.
4. Storybook: the a11y addon reports violations per story.
5. Manual: keyboard-only pass and a screen reader check for key flows before release.

RTL's `getByRole` usage in tests also enforces accessible names. Fail the build on new serious and critical violations, and track existing ones as tech debt.

### 34. How do you test Express APIs with Supertest?

Separate the app from the server: export `createApp(deps)` from one file and call `listen` in another. Supertest then calls the app without opening a port, and you inject a fake repository.

```js
// src/app.js
import express from 'express';

export function createApp({ userRepo }) {
  const app = express();
  app.use(express.json());

  app.get('/users/:id', async (req, res, next) => {
    try {
      const user = await userRepo.findById(req.params.id);
      if (!user) return res.status(404).json({ error: 'not_found' });
      res.json(user);
    } catch (err) { next(err); }
  });

  app.post('/users', async (req, res, next) => {
    const { email, name } = req.body ?? {};
    if (typeof email !== 'string' || !email.includes('@') || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'invalid_body' });
    }
    try {
      const user = await userRepo.create({ email, name: name.trim() });
      res.status(201).location(`/users/${user.id}`).json(user);
    } catch (err) { next(err); }
  });

  app.use((err, _req, res, _next) => res.status(500).json({ error: 'internal' }));
  return app;
}
```

```js
// tests/app.test.js
import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';

function makeApp(overrides = {}) {
  const userRepo = { findById: vi.fn(), create: vi.fn(), ...overrides };
  return { app: createApp({ userRepo }), userRepo };
}

describe('GET /users/:id', () => {
  it('returns the user', async () => {
    const { app } = makeApp({ findById: vi.fn().mockResolvedValue({ id: '1', name: 'Ada' }) });
    const res = await request(app).get('/users/1').expect(200).expect('Content-Type', /json/);
    expect(res.body).toEqual({ id: '1', name: 'Ada' });
  });

  it('returns 404 for an unknown id', async () => {
    const { app } = makeApp({ findById: vi.fn().mockResolvedValue(null) });
    await request(app).get('/users/nope').expect(404, { error: 'not_found' });
  });

  it('returns 500 without leaking the error message', async () => {
    const { app } = makeApp({ findById: vi.fn().mockRejectedValue(new Error('secret db detail')) });
    const res = await request(app).get('/users/1').expect(500);
    expect(JSON.stringify(res.body)).not.toContain('secret');
  });
});

describe('POST /users', () => {
  it('creates a user and returns 201 with a Location header', async () => {
    const { app, userRepo } = makeApp({ create: vi.fn().mockResolvedValue({ id: '7', email: 'a@b.co', name: 'Ada' }) });
    const res = await request(app).post('/users').send({ email: 'a@b.co', name: '  Ada ' }).expect(201);
    expect(res.headers.location).toBe('/users/7');
    expect(userRepo.create).toHaveBeenCalledWith({ email: 'a@b.co', name: 'Ada' });
  });

  it.each([
    [{}],
    [{ email: 'bad', name: 'Ada' }],
    [{ email: 'a@b.co', name: '   ' }],
  ])('rejects invalid body %j with 400', async (body) => {
    const { app, userRepo } = makeApp();
    await request(app).post('/users').send(body).expect(400);
    expect(userRepo.create).not.toHaveBeenCalled();
  });
});
```

What to cover on every endpoint: success, validation failures (a table with `it.each`), not found, authorization (no token, wrong role), and an internal error that must not leak details. Also test middleware (auth, rate limit, error handler) through the route or as a unit with fake `req`, `res` and `next`. See [Express](../express/README.md) for middleware and error handling.

### 35. In-memory database or a real database for tests?

| Option | Fidelity | Speed | Risk |
|--------|----------|-------|------|
| Mock the repository | Low: no queries run | Fastest | Query bugs, index and schema errors go unseen |
| In-memory fake (a `Map`) | Low for queries | Fastest | Same, and the fake can drift from the real behavior |
| Embedded engine of a different kind (SQLite for Postgres) | Medium | Fast | SQL dialect, types and constraint differences hide bugs |
| Real engine, throwaway (mongodb-memory-server, Testcontainers) | High | Seconds to start, then fast | Needs a binary download or Docker |
| Shared dev or staging database | High | Slow | Tests interfere, flaky, data pollution |

For a data layer, use the same engine as production. Mock the repository in unit tests of business logic, and run repository and query tests against a real engine. A pattern that works: one container or server per test run, a clean database or collection per test file, and `deleteMany` in `beforeEach`.

### 36. How do you use Testcontainers?

Testcontainers starts real services (PostgreSQL, MongoDB, Redis, LocalStack, Kafka) in throwaway Docker containers from test code, waits until they are ready, maps random host ports and removes them afterwards. The Node.js library is `testcontainers`, with ready modules such as `@testcontainers/postgresql`, `@testcontainers/mongodb` and `@testcontainers/localstack`.

```js
import { PostgreSqlContainer } from '@testcontainers/postgresql';

let container;
beforeAll(async () => {
  container = await new PostgreSqlContainer('postgres:17').start();
  process.env.DATABASE_URL = container.getConnectionUri();
}, 120_000);
afterAll(() => container.stop());
```

Requirements: a Docker-compatible runtime on the developer machine and in CI. CircleCI's machine executor or a remote Docker setup works; Docker-in-Docker needs care. Start the container once per run (global setup), not once per test, and pin image tags to production versions. I did not run this example for this guide; the mongodb-memory-server sample in the next question was run instead.

### 37. How do you test Mongoose models and repositories?

`mongodb-memory-server` downloads a real `mongod` binary (cached after the first run) and starts it on a random port, so queries, indexes and validators behave like production without Docker.

```js
// src/userModel.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  name: { type: String, required: true },
  active: { type: Boolean, default: true },
});
export const User = mongoose.models.User ?? mongoose.model('User', userSchema);

export const userRepo = {
  create: (data) => User.create(data),
  findByEmail: (email) => User.findOne({ email: email.toLowerCase() }).lean(),
  listActive: () => User.find({ active: true }).sort({ name: 1 }).lean(),
};
```

```js
// tests/userRepo.test.js
import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { User, userRepo } from '../src/userModel.js';

let mongod;
beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  await User.init(); // build the unique index before tests rely on it
}, 120_000);
afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});
beforeEach(() => User.deleteMany({}));

describe('userRepo (real MongoDB engine)', () => {
  it('normalizes email and applies defaults', async () => {
    const u = await userRepo.create({ email: '  ADA@Example.COM ', name: 'Ada' });
    expect(u.email).toBe('ada@example.com');
    expect(u.active).toBe(true);
  });

  it('enforces the unique email index', async () => {
    await userRepo.create({ email: 'a@b.co', name: 'A' });
    await expect(userRepo.create({ email: 'A@b.co', name: 'B' })).rejects.toMatchObject({ code: 11000 });
  });

  it('fails validation when name is missing', async () => {
    await expect(userRepo.create({ email: 'a@b.co' })).rejects.toThrow(/name/);
  });

  it('lists only active users sorted by name', async () => {
    await User.create([
      { email: 'c@b.co', name: 'Cy' },
      { email: 'a@b.co', name: 'Al' },
      { email: 'x@b.co', name: 'Xi', active: false },
    ]);
    expect((await userRepo.listActive()).map((u) => u.name)).toEqual(['Al', 'Cy']);
  });
});
```

Key points:

- `await User.init()` waits for index creation. Without it, the unique-index test can pass or fail depending on timing, which is a classic flaky test.
- Do not test that Mongoose works. Test your schema rules (required fields, defaults, normalization), your indexes, your queries and your transactions.
- Transactions and change streams need a replica set. Start the memory server as a replica set (`MongoMemoryReplSet`) for those.
- The first run needs network access to download the binary. In CI, cache the download directory or point to a preinstalled `mongod`.
- Mongoose 9 returns promises everywhere; no callbacks.

### 38. How do you test AWS code (Lambda, SQS, SNS, DynamoDB)?

Use layers, from cheap to realistic:

| Layer | Tool | What it proves |
|-------|------|----------------|
| Unit | `aws-sdk-client-mock` (SDK v3), or inject the client | Your logic builds the right commands and handles responses and errors |
| Local integration | LocalStack (via Testcontainers) or DynamoDB Local | Real API behavior: conditional writes, queue delivery, topic fan-out |
| Local invocation | AWS SAM CLI: `sam local invoke -e event.json`, `sam local start-api` | The packaged function, handler path and event shape work |
| Deployed | A dev or ephemeral stack per branch, with a few e2e tests | IAM permissions, VPC, real service limits |

What no mock can show: missing IAM permissions, wrong environment variables, timeouts, concurrency limits, and real throttling. Keep a small set of tests against a deployed stack for these. LocalStack emulates most of the API but not every behavior, so treat it as a fast integration layer, not as proof for production. I ran only the `aws-sdk-client-mock` layer here.

### 39. How do you test a Lambda handler?

Keep the handler thin: parse the event, call a function that holds the logic, shape the response. Build the dependencies outside the handler (so they are reused between invocations) but allow injection for tests with a factory.

```js
// src/consumer.js
import { PutCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';

export function createHandler({ ddb, table, processOrder }) {
  return async (event) => {
    const batchItemFailures = [];
    for (const record of event.Records) {
      const { orderId } = JSON.parse(record.body);
      const key = { pk: `order#${orderId}` };
      try {
        await ddb.send(new PutCommand({
          TableName: table,
          Item: { ...key, startedAt: Date.now() },
          ConditionExpression: 'attribute_not_exists(pk)',
        }));
      } catch (err) {
        if (err.name === 'ConditionalCheckFailedException') continue; // already handled: ack silently
        batchItemFailures.push({ itemIdentifier: record.messageId });
        continue;
      }
      try {
        await processOrder(orderId);
      } catch {
        await ddb.send(new DeleteCommand({ TableName: table, Key: key })); // release so the retry can run
        batchItemFailures.push({ itemIdentifier: record.messageId });
      }
    }
    return { batchItemFailures };
  };
}
```

```js
// tests/consumer.test.js
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mockClient } from 'aws-sdk-client-mock';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';
import { createHandler } from '../src/consumer.js';

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({ region: 'eu-west-1' }));
const ddbMock = mockClient(DynamoDBDocumentClient);

const sqsEvent = (...ids) => ({
  Records: ids.map((id, i) => ({ messageId: `m-${i}`, body: JSON.stringify({ orderId: id }) })),
});
const alreadyExists = Object.assign(new Error('exists'), { name: 'ConditionalCheckFailedException' });

describe('SQS order consumer', () => {
  let processOrder;
  let handler;
  beforeEach(() => {
    ddbMock.reset();
    processOrder = vi.fn().mockResolvedValue(undefined);
    handler = createHandler({ ddb, table: 'idempotency', processOrder });
  });

  it('processes a new message and claims the idempotency key first', async () => {
    ddbMock.on(PutCommand).resolves({});
    const res = await handler(sqsEvent('o-1'));
    expect(res).toEqual({ batchItemFailures: [] });
    expect(processOrder).toHaveBeenCalledWith('o-1');
    const put = ddbMock.commandCalls(PutCommand)[0].args[0].input;
    expect(put.Item.pk).toBe('order#o-1');
    expect(put.ConditionExpression).toBe('attribute_not_exists(pk)');
  });

  it('skips a duplicate delivery without reprocessing or failing the batch', async () => {
    ddbMock.on(PutCommand).rejects(alreadyExists);
    const res = await handler(sqsEvent('o-1'));
    expect(res.batchItemFailures).toEqual([]);
    expect(processOrder).not.toHaveBeenCalled();
  });

  it('reports only the failed record and releases its key', async () => {
    ddbMock.on(PutCommand).resolves({});
    ddbMock.on(DeleteCommand).resolves({});
    processOrder.mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('downstream'));
    const res = await handler(sqsEvent('o-1', 'o-2'));
    expect(res.batchItemFailures).toEqual([{ itemIdentifier: 'm-1' }]);
    expect(ddbMock.commandCalls(DeleteCommand)[0].args[0].input.Key).toEqual({ pk: 'order#o-2' });
  });

  it('reports a failure when DynamoDB itself is unavailable', async () => {
    ddbMock.on(PutCommand).rejects(new Error('ProvisionedThroughputExceeded'));
    const res = await handler(sqsEvent('o-1'));
    expect(res.batchItemFailures).toEqual([{ itemIdentifier: 'm-0' }]);
    expect(processOrder).not.toHaveBeenCalled();
  });
});
```

Checks that are specific to Lambda: the event shape (use a sample event from `sam local generate-event` as a fixture), the response format (API Gateway needs `statusCode` and a string `body`), error paths (throwing causes a retry for async invocations, an error response for API Gateway), and the context object (`getRemainingTimeInMillis`) when you stop work before the timeout. Build a `buildSqsEvent(...)` helper once and reuse it.

### 40. How do you test SQS or SNS consumers that must be idempotent?

SQS standard queues deliver at least once, and Lambda can retry a batch, so duplicates are normal. Idempotency means that processing the same message twice has the same effect as once. Tests need to prove four things, which the sample in question 39 covers:

1. A new message is processed and its idempotency key is claimed first with a conditional write (`attribute_not_exists`).
2. A duplicate (`ConditionalCheckFailedException`) is acknowledged without reprocessing.
3. A failure releases the key and reports only the failed record in `batchItemFailures`, so the rest of the batch is not retried. This needs `ReportBatchItemFailures` enabled on the event source mapping.
4. A failure of the idempotency store itself fails the record instead of processing without protection.

Add a test for out-of-order and poison messages (a malformed body goes to the dead-letter queue after `maxReceiveCount`). For SNS to SQS fan-out, test the envelope: with SNS, the SQS body is a JSON wrapper whose `Message` field holds your payload unless raw message delivery is on.

The sample claims the key before processing and releases it on failure. A crash between claim and release would leave a stuck key, so a production design adds a TTL or a status field (`IN_PROGRESS`, `DONE`) with an expiry. AWS Lambda Powertools provides an idempotency utility that does this.

### 41. What is contract testing, and how does Pact work?

A contract test checks that a consumer and a provider agree on the interface without running both together. With consumer-driven contracts (Pact):

1. The consumer test runs against a Pact mock server and records the requests it makes and the responses it expects into a pact file.
2. The pact file is published to a broker (PactFlow or self-hosted).
3. The provider verifies by replaying the recorded requests against the real provider and comparing responses.
4. `can-i-deploy` checks the broker before deployment to confirm that all versions that will run together are compatible.

Benefits: independent deployments without a shared integration environment, and a failure that names the exact field that broke. Pact is a fit for REST between your own services; for events (SQS, SNS) use Pact message contracts. Limits: it checks shape and basic behavior, not business correctness, and it needs team agreement on the broker workflow. Alternatives include schema-based checks (OpenAPI validation, JSON Schema in CI) and TypeScript types shared from a schema. I did not run Pact for this guide.

### 42. How do you do API testing with Postman and Newman?

Postman collections hold requests with test scripts (`pm.test`, `pm.expect`) and environments for URL and secrets. Newman is the command-line runner, so the same collection runs in CI: `newman run collection.json -e staging.json --reporters cli,junit`.

Good for: exploratory work, smoke tests against a deployed environment, and sharing examples with QA and partners. Weak for: complex setup logic, large suites and code review, since collections are JSON blobs. For the service you own, prefer code-based API tests (Supertest in process, or Playwright's `request` fixture against a deployed URL) that live next to the code, and keep Newman for smoke checks and for teams that already depend on Postman. Never commit secrets in environment files.

### 43. How do you do load and performance testing?

Purpose: find capacity limits, regressions and bottlenecks before users do.

- k6 (JavaScript scripts, runs as a Go binary) and Artillery (YAML or JS scenarios, Node-based, has a Lambda and Fargate runner) are common choices.
- Test types: smoke (1 virtual user), load (expected traffic), stress (beyond expected), spike (sudden surge) and soak (hours, to find leaks).
- Define pass or fail with thresholds, for example `p(95) < 300ms` and error rate below 1%, and run a short load test in CI against a staging environment so regressions fail the pipeline.
- Test against a production-like environment with realistic data volume, and watch the system under test (CPU, event-loop lag, DB connections, DynamoDB throttling, Lambda concurrency), not only the client numbers.
- Do not load-test third-party services, and do not run against production without agreement.

```js
// k6 example (not run in this guide)
import http from 'k6/http';
import { check } from 'k6';
export const options = { vus: 20, duration: '1m', thresholds: { http_req_duration: ['p(95)<300'], http_req_failed: ['rate<0.01'] } };
export default function () {
  const res = http.get('https://staging.example.com/health');
  check(res, { 'status is 200': (r) => r.status === 200 });
}
```

### 44. What security testing belongs in a CI pipeline?

| Practice | What it finds | Example tooling |
|----------|---------------|-----------------|
| Dependency audit (SCA) | Known vulnerable packages | `npm audit --omit=dev`, Dependabot or Renovate, Snyk |
| SAST | Insecure code patterns in source | CodeQL, Semgrep, `eslint-plugin-security` |
| Secret scanning | Keys committed to the repo | gitleaks, GitHub secret scanning |
| DAST | Vulnerabilities in a running app | OWASP ZAP baseline scan against staging |
| Container and IaC scanning | Image CVEs, open security groups | Trivy, Checkov |
| Security unit tests | Authz rules, input validation, headers | Your own tests: wrong role gets 403, injection payloads are rejected |

Make the gate meaningful: fail on high and critical findings in production dependencies, keep an allowlist with expiry dates for accepted risk, and run the quick checks on every pull request and the slow ones (DAST) nightly or on the staging deploy. Write tests for your authorization rules, since scanners cannot know your business rules. See [Security](../security/README.md).

---

## Strategy and Leadership

### 45. How do you design a testing strategy for a team?

Start from risk, not from a coverage number.

1. List what hurts when it breaks: money (payments, billing), data loss, security, regulatory, and the top user journeys.
2. For each risk, pick the cheapest test level that can catch it (see question 2) and the owner.
3. Define the standards: tools (one runner per language), naming, where tests live, how to build test data, and a template for new services.
4. Set the pipeline: what runs on every commit, on merge, nightly and after deploy (question 48).
5. Set quality gates and a flaky-test policy (questions 49 and 50).
6. Measure outcomes that matter: change failure rate, time to restore, escaped defects, pipeline duration and flake rate. Coverage is a supporting metric.
7. Review it every quarter and delete tests and tooling that no longer pay for themselves.

Write it down in a one-page document in the repository so new joiners and AI tools can follow it.

### 46. What should you test, and what should you not test?

Test:

- Business rules and calculations, especially money and permissions.
- Boundaries and error paths: empty, null, max size, timeout, duplicate, partial failure.
- Integrations with real engines: queries, indexes, serialization.
- Contracts with other services.
- Bugs that happened once (a regression test per fix).

Do not spend effort on:

- Framework or library behavior (that React renders, that Mongoose saves).
- Trivial getters, setters and pass-through code.
- Exact markup and styling through unit tests.
- Private implementation details and call order of internal helpers.
- Code you are about to delete.
- Duplicates of the same check at three levels. Cover each behavior once at the cheapest effective level, and keep a thin set of higher-level tests for wiring.

### 47. How do you test legacy code that has no tests?

Goal: make a safe change, not to cover everything.

1. Write characterization tests: call the existing code with realistic inputs and record what it does now, including strange behavior. The tests describe current behavior, not correct behavior. A snapshot or approval test is a fast way to capture a large output.
2. Find seams, which are places where behavior can change without editing the code: constructor parameters, function arguments, module boundaries (an import you can replace), or an HTTP boundary (record and replay with MSW or `nock`).
3. Make minimal, safe edits to create seams: extract a function, pass a dependency as a parameter with the old default (Sprout and Wrap techniques from Michael Feathers' book), wrap `Date.now()` in a clock.
4. Add the change test-first, then refactor under the tests.
5. Raise the floor gradually: a rule that every changed file gets tests (the boy-scout rule) beats a big-bang rewrite.

Cover the seams used in production-like paths with a few high-level tests first (an API-level test through Supertest is often the cheapest big net for an Express monolith).

### 48. How do you run tests effectively in a CI pipeline (stages and parallelization)?

Stages ordered by cost, so cheap checks fail fast:

1. Install with a cached lockfile (`npm ci`), then lint and type-check in parallel.
2. Unit tests, parallel by file.
3. Integration tests (database, LocalStack), in their own job with services.
4. Build and deploy to an ephemeral or staging environment.
5. Smoke tests, then e2e tests sharded across machines.
6. Nightly: mutation tests, full cross-browser, load and DAST scans.

A CircleCI example with sharding by timing data (sample config; not executed here):

```yaml
version: 2.1
jobs:
  unit:
    docker: [{ image: cimg/node:24.0 }]
    parallelism: 4
    steps:
      - checkout
      - restore_cache: { keys: ['npm-{{ checksum "package-lock.json" }}'] }
      - run: npm ci
      - save_cache: { key: 'npm-{{ checksum "package-lock.json" }}', paths: [~/.npm] }
      - run:
          name: Run this shard
          command: |
            FILES=$(circleci tests glob "tests/**/*.test.js" | circleci tests split --split-by=timings)
            npx vitest run $FILES --reporter=junit --outputFile=results/junit.xml
      - store_test_results: { path: results }
workflows:
  main:
    jobs: [unit]
```

`store_test_results` enables CircleCI's timing-based splitting and the flaky-test insights view. Other levers: run only tests related to changed files on pull requests (`vitest related`), cache dependencies and Playwright browsers, and keep a full run on the main branch. See [Git, CI/CD and DevOps](../git-cicd-devops/README.md).

### 49. What quality gates would you set in a pipeline?

A gate is a rule that blocks a merge or a deploy. Useful ones:

- All required checks green: lint, types, unit, integration.
- Coverage on changed lines (diff coverage) above an agreed floor, such as 80%, with no drop below the module baseline. Avoid a global 100% target.
- No new high or critical vulnerabilities in production dependencies.
- Smoke tests pass after deploy, with automatic rollback if they fail.
- Performance budget on key endpoints (p95 threshold) for services with an SLO.
- At least one reviewer, and for risky changes, a reviewer who owns the area (CODEOWNERS).

Keep the number of gates small and each one trusted. A gate that fails randomly trains people to rerun and ignore it. Review gates as you review code: if a gate never fails, check whether it is useful, and if it fails for no reason, fix or remove it.

### 50. What is a good policy for flaky tests?

A flaky test passes and fails on the same code. It destroys trust in the suite, so the policy must be explicit:

1. Detect: track retries and intermittent failures (CircleCI test insights, Playwright's "flaky" status, Jest or Vitest retry reports). Rerun a failing test several times on the main branch to confirm.
2. Triage within a day: assign an owner (the team that owns the code, found through CODEOWNERS), open a ticket with the failure logs and the trace.
3. Quarantine, do not ignore: move the test to a non-blocking job or tag it `@flaky`, so the main pipeline stays green and the test still runs and reports.
4. Fix within a deadline (for example two weeks). If nobody fixes it by then, delete it. A test that cannot be trusted has negative value.
5. Prevent: review for common causes (question 51), and never merge a test with `sleep`.
6. Report the flake rate and quarantine count as a team metric.

Blanket automatic retries hide real defects, such as race conditions in production code. Allow retries for e2e tests only, with a low count and a visible report.

### 51. What causes flaky tests, and how do you fix each cause?

| Cause | Symptom | Fix |
|-------|---------|-----|
| Fixed sleeps and timing races | Passes locally, fails on slow CI | Wait on conditions (`findBy`, `waitFor`, web-first assertions), use fake timers |
| Shared state and order dependence | Fails only in a full run or in a different order | Reset in `beforeEach`; unique data per test; run in random order to expose it |
| Real clock, time zone or randomness | Fails near midnight, on month end, or in another zone | Inject the clock, pin `TZ`, seed the random generator |
| Real network or third-party service | Fails during outages or rate limits | Mock at the boundary (MSW, `page.route`), keep a few contract tests |
| Async work not awaited | Assertions run before the effect, errors after the test ends | `await` everything, return promises, clean up listeners and servers |
| Resource conflicts | Port in use, file collisions in parallel workers | Port 0, temp directories per worker, unique database names |
| Missing index or schema setup | Unique-constraint tests intermittently pass | `await Model.init()`, run migrations before tests |
| Resource starvation in CI | Timeouts only under load | Right-size runners, avoid giant parallelism, set realistic timeouts |
| Animation and rendering in e2e | Click lands on a moving element | Use auto-waiting actions, disable animations in test mode |

Here is the TTL cache case from the sample in question 22. The flaky version:

```js
it('expires entries', async () => {
  const cache = new TtlCache(50);
  cache.set('k', 1);
  await new Promise((r) => setTimeout(r, 50)); // may wake up at 49 or 51 ms relative to the cache clock
  expect(cache.get('k')).toBeUndefined();
});
```

This test is slow and racy, because the timer and the clock read are not aligned. The fixed versions in `tests/timing.test.js` advance a fake clock (`vi.advanceTimersByTime(49)` then `1`) or inject `now`, and run in microseconds with exact boundary checks.

---

## AI-Assisted Testing

### 52. How do you review AI-generated tests? What are the red flags?

AI tools (Kiro, Copilot, Cursor) write plausible tests quickly. The risk is tests that pass and prove nothing. Review them as carefully as production code, and start from the question "if I break the code, does this test fail?"

Red flags:

- Weak or missing assertions: `expect(result).toBeDefined()`, `toBeTruthy()`, or only `expect(fn).not.toThrow()`.
- Mirror tests: the test recomputes the expected value with the same logic as the implementation, so a wrong formula passes.
- Over-mocking: every collaborator is mocked and the test asserts the mocks were called in the order the code calls them. It passes today and fails on any refactor, yet catches no bug.
- Asserting on implementation details: private helper calls, internal state, number of renders.
- Happy path only: no error, boundary, empty or duplicate cases.
- Snapshot of everything, accepted blindly.
- Tests written to match buggy current behavior, so the bug becomes "expected".
- Copy-paste variations with different names but the same assertion.
- Skipped, `.only` or commented tests, and hard-coded sleeps.

Verification techniques: temporarily break the code (change `>` to `>=`, remove a line) and confirm a test fails, run a mutation tool on the module, check that failing messages are readable, and read the test title against the body to see they match.

Weak AI test and a better one:

```js
// Weak: passes for almost any implementation
it('calculates total', () => {
  const total = calculateTotal(items);
  expect(total).toBeDefined();
});

// Better: independent expected value, boundary and error case
it('adds items and applies the 10% discount at 100 or more', () => {
  expect(calculateTotal([{ price: 40, qty: 2 }])).toBe(80);
  expect(calculateTotal([{ price: 50, qty: 2 }])).toBe(90);  // 100 * 0.9, boundary
});
it('rejects negative quantities', () => {
  expect(() => calculateTotal([{ price: 10, qty: -1 }])).toThrow(RangeError);
});
```

### 53. How do you use AI to generate tests and fix CI failures responsibly?

Treat AI as a fast junior pair: it drafts, a human owns the result.

- Give context: the requirement, the code under test, the testing conventions (runner, how to mock, builders) and a good example test from the repo. Steering files in Kiro or rules files in Cursor and Copilot instructions keep this consistent across the team.
- Ask for behavior, not coverage. "List the behaviors and edge cases first, then write tests for them" gives better output than "write tests for 100% coverage".
- Review every generated test with the checklist in question 52, and run the break-the-code check.
- Do not paste secrets, customer data or proprietary code into tools your company has not approved.
- For CI failures: give the tool the log, the failing test and the diff. Check the fix is a fix of the cause. Red flags are `skip`, a longer timeout, a loosened assertion, a retry, or a mock of the failing dependency. Reproduce locally and ask why the test failed before accepting the change.
- Make generated code pass the same gates as human code: lint, types, review and mutation checks on critical modules.
- Keep the person who opens the pull request accountable: "the AI wrote it" is not an explanation in code review.

### 54. Who owns tests, and how do you build a quality culture?

Developers own the tests for the code they write, including e2e tests for their features. QA engineers act as quality coaches: they shape strategy, do exploratory testing, review test design and own shared tooling, not as a gate at the end. A separate "tester" role fixing tests after the fact leads to slow feedback and weak ownership.

Practical steps: CODEOWNERS for test directories, a test section in the pull request template (what was tested, what was not), definition of done that includes tests (see question 57), flake and pipeline-duration dashboards shown in team reviews, and pairing between developers and QA on test design for new features. As a lead, review tests in pull requests as closely as code, and teach by example.

### 55. What does shifting left mean for testing?

Moving quality checks earlier in the lifecycle, where defects are cheaper to fix:

- Requirements: define acceptance criteria and examples before coding (three amigos: product, developer, QA).
- Design: threat modeling and contract definitions before implementation.
- Coding: TypeScript, linting, unit tests in watch mode, pre-commit hooks for fast checks.
- Pull request: automated tests and security scans run before review.
- After merge: smoke tests, feature flags and monitoring (shift right) as a complement.

It does not mean developers do QA's job. It means the whole team finds problems at the earliest possible point, with QA involved from the start.

### 56. How do you test in production safely?

Pre-production tests cannot cover real traffic, data and infrastructure, so teams add controlled checks in production:

- Feature flags: deploy dark, enable for internal users, then a percentage, and turn off without a deploy.
- Canary or blue-green deploys: send 1 to 5% of traffic to the new version (Lambda aliases with weighted routing, CodeDeploy, ALB weighted target groups), compare error rate and latency with the baseline, and roll back automatically on alarms.
- Synthetic monitoring: scheduled scripted checks (CloudWatch Synthetics canaries, Playwright against production) for key journeys, running every few minutes.
- Observability: structured logs, metrics, traces and alerts tied to SLOs, so a regression is seen in minutes.
- Safe test traffic: dedicated test accounts and tenants, clearly marked, with no real charges and no emails to customers.

Rules: use only non-destructive or isolated operations, protect real data, and have a rollback path before the release starts.

### 57. What goes into a definition of done for testing?

A concrete checklist the team agrees on:

- Acceptance criteria are covered by automated tests at the right level.
- New and changed logic has unit tests, including error and boundary cases.
- Bugs fixed have a regression test.
- Integration or contract tests are updated for changed APIs, queues or schemas.
- No new flaky tests, skipped tests or `.only`.
- Pipeline is green, with lint, types and security checks.
- Accessibility check for UI changes.
- Feature behind a flag if risky, with a rollback plan, dashboards and alerts updated.
- Documentation is updated, and an exploratory session with QA is done where the team agreed one is needed.

### 58. How do you work with QA, and how do you estimate testing effort?

Work with QA from refinement: review acceptance criteria together, agree on test levels (what QA automates, what developers cover), share test data and environments, and use QA exploratory sessions on risky features to find what automation missed. Keep one shared backlog for quality work.

Estimating test effort: do not add a flat percentage. Include testing in the story estimate, and size it by risk and complexity:

- Logic with many rules and edge cases: high unit-test effort.
- Integration with an external system: contract or sandbox setup, mocks, error simulation.
- New UI flow: component tests, one e2e path, accessibility check.
- Data migration or legacy area: characterization tests first.
- New test infrastructure (first Testcontainers setup, new pipeline stage): separate story.

A common rule of thumb in teams is that testing takes 30 to 50 percent of feature effort when done well, but treat it as a range to check against your history, not a fact. Track actual versus estimated effort for a few sprints and adjust.

---

## Scenario Questions

### 59. Your CI is red because of a flaky test. What do you do?

1. Confirm it is flaky: look at the failure on the pull request, check whether the same test failed on other branches in the past days (CircleCI test insights), and rerun it. Do not just rerun and merge.
2. Unblock the team: if the failure is unrelated to the change, rerun once and note the test. If it fails often on `main`, quarantine it in a non-blocking job with a ticket.
3. Find the cause: reproduce locally by running the single test in a loop (a shell loop for unit tests, `npx playwright test --repeat-each=20` for e2e) and with CPU limits. Check the table in question 51: sleeps, shared state, time, order, network, port conflicts.
4. Fix at the root, for example replace a sleep with a condition wait, inject a clock, or give each test its own data. If the failure shows a race in production code, that is a real bug, so fix it there.
5. Prevent: add a lint rule against `waitForTimeout` and `.only`, run tests in random order on one CI job, and share the finding with the team.
6. Communicate: tell the team what happened and which tests are in quarantine.

In an interview, stress that rerun-until-green and raising timeouts are not fixes.

### 60. Your team has 100% coverage, but bugs still reach production. What do you do?

100% coverage shows that every line ran, not that behavior was verified. Investigate:

1. Look at the bugs: classify them. Missing validation, integration mismatch, concurrency, bad data, configuration, or wrong requirements? Coverage tools cannot see most of these.
2. Run mutation testing on the modules where bugs occurred. Survivors show assertions that are missing or weak.
3. Audit tests for assertion-free or weak tests (`toBeDefined`), over-mocked tests, and mirror tests.
4. Check what is not unit-testable: wiring, configuration, IAM, environment variables, schema drift, third-party behavior. Add integration, contract and smoke tests, and check against production-like data.
5. Add regression tests for every escaped bug, and require one in the bug-fix pull request.
6. Change the metric: replace the global coverage target with diff coverage, mutation score for critical modules, and escaped-defect count.
7. Improve feedback: monitoring, feature flags and canaries catch what tests miss.

Say that the target was wrong, not that the team did poorly: a coverage number was rewarded, so people optimized it.

### 61. How would you test a payment webhook handler?

The risks: forged requests, duplicate deliveries, out-of-order events, failures that lose money state, and slow responses that make the provider retry.

Design for testability: verify the signature over the raw body (do not parse JSON first), de-duplicate by event ID, acknowledge quickly, and return 5xx on failure so the provider retries. For heavier work, store the event and process it asynchronously (SQS).

```js
// src/webhook.js
import crypto from 'node:crypto';
import express from 'express';

export function verifySignature(rawBody, header, secret) {
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const given = Buffer.from(header ?? '', 'hex');
  const wanted = Buffer.from(expected, 'hex');
  return given.length === wanted.length && crypto.timingSafeEqual(given, wanted);
}

export function createWebhookApp({ secret, seenEvents, handleEvent }) {
  const app = express();
  // The signature covers the raw bytes, so do not use express.json() on this route.
  app.post('/webhooks/payments', express.raw({ type: 'application/json' }), async (req, res) => {
    if (!verifySignature(req.body, req.get('x-signature'), secret)) return res.sendStatus(401);
    const event = JSON.parse(req.body.toString('utf8'));
    if (!(await seenEvents.markIfNew(event.id))) return res.sendStatus(200); // duplicate delivery
    try {
      await handleEvent(event);
      res.sendStatus(200);
    } catch {
      await seenEvents.unmark(event.id);
      res.sendStatus(500); // provider will retry
    }
  });
  return app;
}
```

```js
// tests/webhook.test.js
import { describe, it, expect, vi } from 'vitest';
import crypto from 'node:crypto';
import request from 'supertest';
import { createWebhookApp } from '../src/webhook.js';

const secret = 'whsec_test';
const sign = (body) => crypto.createHmac('sha256', secret).update(body).digest('hex');

function setup() {
  const seen = new Set();
  const seenEvents = {
    markIfNew: async (id) => (seen.has(id) ? false : (seen.add(id), true)), // fake, not a mock
    unmark: async (id) => { seen.delete(id); },
  };
  const handleEvent = vi.fn().mockResolvedValue(undefined);
  return { app: createWebhookApp({ secret, seenEvents, handleEvent }), handleEvent };
}
const event = JSON.stringify({ id: 'evt_1', type: 'payment.succeeded', orderId: 'o-9' });
const post = (app, body, sig) =>
  request(app).post('/webhooks/payments').set('Content-Type', 'application/json').set('x-signature', sig).send(body);

describe('payment webhook', () => {
  it('rejects a bad signature without processing', async () => {
    const { app, handleEvent } = setup();
    await post(app, event, 'deadbeef').expect(401);
    expect(handleEvent).not.toHaveBeenCalled();
  });

  it('rejects a body that was modified after signing', async () => {
    const { app, handleEvent } = setup();
    await post(app, event.replace('o-9', 'o-1'), sign(event)).expect(401);
    expect(handleEvent).not.toHaveBeenCalled();
  });

  it('processes a valid event once, even when delivered twice', async () => {
    const { app, handleEvent } = setup();
    await post(app, event, sign(event)).expect(200);
    await post(app, event, sign(event)).expect(200);
    expect(handleEvent).toHaveBeenCalledTimes(1);
  });

  it('returns 500 on handler failure and accepts the retry', async () => {
    const { app, handleEvent } = setup();
    handleEvent.mockRejectedValueOnce(new Error('boom'));
    await post(app, event, sign(event)).expect(500);
    await post(app, event, sign(event)).expect(200);
    expect(handleEvent).toHaveBeenCalledTimes(2);
  });
});
```

More cases for a real handler: a timestamp tolerance to reject replays, unknown event types (return 200 and log), events arriving out of order (refund before payment, so apply by state machine and not by arrival order), amount and currency validation against your own order, a concurrency test for two identical deliveries at once (needs an atomic conditional write in the dedupe store), and a sandbox end-to-end test against the provider's test mode and CLI (such as `stripe trigger`) that runs outside the main pipeline. See [Payments](../payments/README.md).

### 62. How do you test an SQS consumer that must be idempotent?

Short answer, for an interview: make the idempotency key explicit (business ID or message deduplication ID), claim it atomically with a DynamoDB conditional write, and test four paths: new message processed, duplicate skipped, processing failure releases the key and reports only that record, store failure fails the record. The full sample is in question 39, and the design points are in question 40.

Then extend beyond unit tests:

- Integration test with LocalStack: send the same message twice to a real queue and assert the side effect happened once.
- Concurrency test: two consumers receive the same message at once, and exactly one wins the conditional write.
- Dead-letter test: a poison message moves to the DLQ after `maxReceiveCount` and raises an alarm.
- Visibility timeout: processing time is below the timeout, or the message reappears while still being processed.
- FIFO queues: with `MessageDeduplicationId`, SQS drops duplicates within five minutes, but consumer idempotency is still needed for retries after that window.

### 63. How do you test code that depends on the current time?

Do not let the code under test call the real clock directly in places that matter. Options, in order of preference:

1. Inject the clock: `createService({ clock = () => new Date() })`, as in the order service sample. The test passes a fixed function.
2. Fake the system time: `vi.useFakeTimers(); vi.setSystemTime(new Date('2026-12-07T09:00:00Z'))` (Jest has `jest.useFakeTimers().setSystemTime(...)`), as in `isBusinessHours`.
3. Pin the time zone: `TZ=UTC` in the test command, or test with several zones explicitly.

Cases to include: boundaries (exactly at the limit), midnight and month and year end, leap day, daylight-saving changes, and different time zones. Compute expected values as constants, not from the same date library call as the code. For scheduled jobs, test the function the schedule calls, and test the cron expression separately. Remember that fake timers also stop `setTimeout` from firing until you advance them, so advance explicitly. In Playwright, `page.clock` can control time in the browser.

### 64. How do you speed up a slow test suite?

First measure: get the slowest files and tests from the runner's verbose reporter and from CircleCI timing insights. Typical wins:

- Move checks down the pyramid: replace e2e tests that verify logic with component or unit tests.
- Parallelize: runner workers locally, sharding across CI containers by timing data.
- Run only affected tests on pull requests, the full suite on `main`.
- Start expensive dependencies once (one container or memory server per run, not per file) and reset data between tests.
- Stop doing real work: no real sleeps, no real retries with long backoff (use fake timers), small fixtures.
- Cache dependencies and browsers; use a faster runner (Vitest or a transform like SWC instead of `ts-jest` with type checking; run type checks as a separate job).
- Delete tests that duplicate others or protect nothing.

Set a budget (for example, pull request feedback under ten minutes) and treat creeping duration as a defect.
