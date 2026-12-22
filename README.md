# Interview Questions and Answers

Topic-wise interview questions with answers, code samples, and runnable programs. Each topic lives in its own folder, and the main guide is that folder's `README.md`. Questions are ordered from basic to advanced, and every guide starts with a table of contents.

## How to use this repository

1. Pick a topic from the tables below and read its guide from top to bottom.
2. Run the code samples where they are Node.js or JavaScript. Use the Node version in `.nvmrc` (`nvm use`), or a newer one.
3. Use the `programs.md` files and sample projects to practice coding questions.
4. Check version-specific answers (framework versions, standards, product names) against current official documentation before an interview.

## Topics

### Frontend

| Topic | Guide | Notes |
|-------|-------|-------|
| JavaScript | [javascript/](javascript/README.md) | Core language, [async and the event loop](javascript/async.md), [browser APIs](javascript/browser-apis.md), [programming problems](javascript/programs.md), and a [vanilla todo example](javascript/examples/todo-list-vanilla.js) |
| TypeScript | [typescript/](typescript/README.md) | Type system, tooling, TypeScript 5 to 7 |
| React | [react/](react/README.md) | Core React, [hooks](react/hooks.md), [performance](react/performance.md), [React 19](react/react-19.md), [microfrontends](react/microfrontends.md), and [examples](react/examples/) |
| Next.js | [next/](next/README.md) | App Router, Server Components, caching, Next.js 16 |
| TanStack Query | [react-query/](react-query/README.md) | Server state management (v5) |
| Redux | [redux/](redux/README.md) | Redux Toolkit and RTK Query |
| HTML | [html/](html/README.md) | Semantics, accessibility, performance |
| CSS | [css/](css/README.md) | Layout, cascade, modern CSS |
| Tailwind CSS | [tailwind/](tailwind/README.md) | Tailwind v4 |
| Web performance | [web-performance/](web-performance/README.md) | Rendering pipeline, Core Web Vitals, caching, bundling, Vite vs webpack, PWA |

### Backend

| Topic | Guide | Notes |
|-------|-------|-------|
| Node.js | [node/](node/README.md) | Runtime, event loop, streams, security. [Programs](node/programs.md), [libuv samples](node/libuv-samples/README.md), [SSE server](node/sse-server/README.md), and a [todo API with tests](node/todoApplication/README.md) |
| Express.js | [express/](express/README.md) | Express 5 |
| GraphQL | [graphql/](graphql/README.md) | Schema design, resolvers, federation |
| Java | [java/](java/README.md) | Core Java and modern Java features, plus [Hibernate and JPA](java/hibernate.md) |
| Payments | [payments/](payments/README.md) | Card and bank payments, reliability, PCI DSS |

### Databases

| Topic | Guide |
|-------|-------|
| SQL | [sql/](sql/README.md) |
| PostgreSQL | [postgresql/](postgresql/README.md) |
| MongoDB | [mongodb/](mongodb/README.md) |

### Architecture and design

| Topic | Guide |
|-------|-------|
| System design | [system-design/](system-design/README.md) |
| Microservices | [microservices/](microservices/README.md) |
| Design patterns | [design-patterns/](design-patterns/README.md) |
| SOLID principles | [solid/](solid/README.md) |
| Object-oriented programming | [oop/](oop/README.md) |
| Data structures and algorithms | [dsa/](dsa/README.md) |

### Infrastructure and security

| Topic | Guide |
|-------|-------|
| AWS | [aws/](aws/README.md), plus [DynamoDB](aws/dynamodb.md) |
| Docker and Kubernetes | [docker-kubernetes/](docker-kubernetes/README.md) |
| Application security | [security/](security/README.md) |

## Repository layout

```text
.
├── README.md                  # This index
├── .nvmrc                     # Node.js version for the samples
├── <topic>/README.md          # Main question-and-answer guide for a topic
├── aws/dynamodb.md            # Extra guides sit next to the main one
├── java/hibernate.md
├── javascript/
│   ├── async.md, browser-apis.md
│   ├── programs.md            # Coding problems with solutions
│   └── examples/
├── node/
│   ├── programs.md
│   ├── libuv-samples/         # Event loop and libuv demos (npm project)
│   ├── sse-server/            # Server-Sent Events example
│   └── todoApplication/       # Express + MongoDB API with tests
├── web-performance/           # Rendering, Web Vitals, caching, tooling
└── react/
    ├── hooks.md, performance.md, react-19.md
    ├── microfrontends.md
    └── examples/              # Timer, SSE client, optimized todo list
```

## Conventions

- Every guide has one H1, a table of contents, and questions numbered as `### N. Question`.
- Sections run from Basic to Intermediate to Advanced, or by topic where that reads better.
- Code blocks have a language tag. Vulnerable or discouraged code is labeled as such.
- Files are UTF-8 with LF line endings.
