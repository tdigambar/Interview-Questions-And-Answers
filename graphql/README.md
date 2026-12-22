# GraphQL Interview Questions and Answers

Questions and answers on GraphQL, ordered from basic to advanced. Server examples use Node.js with Apollo Server 4 or later (`@apollo/server`) and GraphQL Yoga. Both `apollo-server` (v3 and earlier) and `subscriptions-transport-ws` are deprecated and no longer used here.

Related: general security concepts (authentication, authorization, API security, rate limiting, CORS and CSRF) are in the [Application Security guide](../security/README.md). The GraphQL answers below cover only what is specific to GraphQL.

## Table of Contents

- [Basic](#basic)
  - [1. What is GraphQL and how does it differ from REST?](#1-what-is-graphql-and-how-does-it-differ-from-rest)
  - [2. What are the operation types in GraphQL?](#2-what-are-the-operation-types-in-graphql)
  - [3. What is a GraphQL schema?](#3-what-is-a-graphql-schema)
  - [4. What are scalars, enums and input types?](#4-what-are-scalars-enums-and-input-types)
  - [5. How does nullability work?](#5-how-does-nullability-work)
  - [6. What are resolvers?](#6-what-are-resolvers)
  - [7. What are arguments, variables and aliases?](#7-what-are-arguments-variables-and-aliases)
- [Intermediate](#intermediate)
  - [8. What are fragments?](#8-what-are-fragments)
  - [9. What are interfaces and unions?](#9-what-are-interfaces-and-unions)
  - [10. What are directives?](#10-what-are-directives)
  - [11. What is the N+1 problem and how does DataLoader solve it?](#11-what-is-the-n1-problem-and-how-does-dataloader-solve-it)
  - [12. How do you implement pagination?](#12-how-do-you-implement-pagination)
  - [13. How should you handle errors?](#13-how-should-you-handle-errors)
  - [14. How do you design mutations?](#14-how-do-you-design-mutations)
  - [15. How do you implement authentication and authorization?](#15-how-do-you-implement-authentication-and-authorization)
  - [16. How do you evolve a GraphQL schema without versioning?](#16-how-do-you-evolve-a-graphql-schema-without-versioning)
- [Advanced](#advanced)
  - [17. How do subscriptions work?](#17-how-do-subscriptions-work)
  - [18. How do you secure a GraphQL API?](#18-how-do-you-secure-a-graphql-api)
  - [19. What are persisted queries?](#19-what-are-persisted-queries)
  - [20. How do you cache GraphQL responses?](#20-how-do-you-cache-graphql-responses)
  - [21. What are schema stitching and federation?](#21-what-are-schema-stitching-and-federation)
  - [22. How do you test a GraphQL API?](#22-how-do-you-test-a-graphql-api)
  - [23. What changed in the September 2025 GraphQL specification?](#23-what-changed-in-the-september-2025-graphql-specification)
  - [24. How does GraphQL execute a query?](#24-how-does-graphql-execute-a-query)

---

## Basic

### 1. What is GraphQL and how does it differ from REST?

GraphQL is a query language for APIs and a runtime for executing those queries against a typed schema. It was created at Facebook and is now governed by the GraphQL Foundation. The current specification is the [September 2025 edition](https://spec.graphql.org/September2025/).

| GraphQL | REST |
|---------|------|
| Usually one endpoint (`/graphql`) | One URL per resource |
| Client chooses the fields returned | Server defines the response shape |
| Avoids over-fetching and under-fetching | Often needs several calls or returns extra fields |
| Strongly typed, introspectable schema | Typing is optional (for example OpenAPI) |
| HTTP caching is harder (mostly POST) | HTTP caching works naturally with GET |
| Errors usually return HTTP 200 with an `errors` array | Status codes carry the result |

```graphql
query {
  user(id: "1") {
    name
    email
    posts {
      title
    }
  }
}
```

The equivalent REST flow is typically `GET /users/1` followed by `GET /users/1/posts`.

### 2. What are the operation types in GraphQL?

- **Query**: reads data. Top-level fields may be executed in parallel.
- **Mutation**: writes data. Top-level fields execute serially, in the order written.
- **Subscription**: a long-lived operation that pushes events to the client.

```graphql
query Users {
  users { id name }
}

mutation CreateUser {
  createUser(input: { name: "John", email: "john@example.com" }) {
    id
    name
  }
}

subscription OnMessage {
  messageAdded(channelId: "1") { id content }
}
```

### 3. What is a GraphQL schema?

A schema describes the types and operations of an API, usually in Schema Definition Language (SDL). Every schema has a `Query` root type. `Mutation` and `Subscription` are optional.

```graphql
type User {
  id: ID!
  name: String!
  email: String!
  age: Int
  posts: [Post!]!
}

type Post {
  id: ID!
  title: String!
  author: User!
  createdAt: DateTime!
}

type Query {
  user(id: ID!): User
  users: [User!]!
}

type Mutation {
  createUser(input: CreateUserInput!): CreateUserPayload!
}
```

`!` marks a non-null type. `[Post!]!` is a non-null list of non-null posts. Fields are nullable by default.

### 4. What are scalars, enums and input types?

The built-in scalars are `Int` (32-bit signed), `Float`, `String`, `Boolean` and `ID` (serialized as a string). Custom scalars such as `DateTime` need a serialization implementation on the server, and should link their specification with `@specifiedBy`.

```graphql
scalar DateTime @specifiedBy(url: "https://scalars.graphql.org/andimarek/date-time")

enum Role {
  USER
  ADMIN
}

input CreateUserInput {
  name: String!
  email: String!
  role: Role = USER
}
```

Output types (`type`, `interface`, `union`) cannot be used as arguments. Arguments use scalars, enums and `input` types. Input types cannot have resolvers and cannot reference output types.

### 5. How does nullability work?

If a non-null field resolves to `null` or throws, GraphQL sets the nearest nullable parent to `null` and records an error. The null propagates upward past every non-null ancestor. Marking too many fields `!` can turn one failing field into a mostly empty response.

Guidance: make a field non-null only when it can always be resolved. Fields backed by flaky or remote data sources are safer as nullable.

### 6. What are resolvers?

A resolver is a function that produces the value of one field. Fields without a resolver use the default resolver, which reads the property of the same name from the parent object.

```javascript
const resolvers = {
  Query: {
    user: (_parent, { id }, { db }) => db.users.findById(id),
  },
  Mutation: {
    createUser: async (_parent, { input }, { db }) => {
      const user = await db.users.create(input);
      return { user };
    },
  },
  User: {
    posts: (user, _args, { loaders }) => loaders.postsByAuthor.load(user.id),
  },
};
```

Arguments: `parent` (result of the parent resolver), `args`, `context` (per-request shared object such as the user and data loaders) and `info` (AST and schema details).

### 7. What are arguments, variables and aliases?

Pass dynamic values as typed **variables** rather than building query strings. Variables are sent in a separate JSON object, which avoids injection and allows the server to cache and persist the document.

```graphql
query GetUsers($limit: Int = 10, $role: Role!) {
  admins: users(role: $role, limit: $limit) { name }
  recent: users(limit: 3) { name }
}
```

```json
{ "role": "ADMIN" }
```

**Aliases** (`admins:`, `recent:`) rename a field in the response so the same field can be requested more than once with different arguments.

---

## Intermediate

### 8. What are fragments?

Fragments are reusable sets of fields. Type conditions let a fragment apply to an interface or union member.

```graphql
fragment UserInfo on User {
  id
  name
  avatar
}

query {
  user(id: "1") {
    ...UserInfo
    posts { title }
  }
  me {
    ...UserInfo
  }
}
```

Client libraries such as Relay colocate a fragment with each component, so the component declares the data it needs.

### 9. What are interfaces and unions?

An **interface** defines fields that implementing types must have. A **union** groups types that need not share fields. Clients select type-specific fields with inline fragments, and `__typename` identifies the concrete type.

```graphql
interface Node {
  id: ID!
}

type User implements Node {
  id: ID!
  name: String!
}

type Post implements Node {
  id: ID!
  title: String!
}

union SearchResult = User | Post

type Query {
  node(id: ID!): Node
  search(term: String!): [SearchResult!]!
}
```

```graphql
{
  search(term: "graphql") {
    __typename
    ... on User { name }
    ... on Post { title }
  }
}
```

The server needs a way to resolve the concrete type, such as `__resolveType` or an `isTypeOf` check.

### 10. What are directives?

Directives annotate queries or schemas and change how they are executed or validated. Standard directives are `@include(if:)`, `@skip(if:)`, `@deprecated(reason:)` and `@specifiedBy(url:)`. The September 2025 spec adds `@oneOf` for input objects (see question 23).

```graphql
query User($withEmail: Boolean!) {
  user(id: "1") {
    name
    email @include(if: $withEmail)
  }
}

type User {
  name: String!
  fullName: String @deprecated(reason: "Use `name`.")
}
```

Custom schema directives are declared in SDL and implemented by transforming the executable schema (for example with `mapSchema` from `@graphql-tools/utils`). See question 15 for an `@auth` example. The old `SchemaDirectiveVisitor` class was removed in graphql-tools v8.

### 11. What is the N+1 problem and how does DataLoader solve it?

Resolving a list of N items where each item triggers its own query (for example `User.posts` for 100 users) causes 1 + N queries. **DataLoader** collects all `load(key)` calls made in one tick of the event loop and calls your batch function once with all keys. It also caches results per instance.

```javascript
import DataLoader from 'dataloader';

export function createLoaders(db) {
  return {
    userById: new DataLoader(async (ids) => {
      const rows = await db.users.findMany({ where: { id: { in: [...ids] } } });
      const byId = new Map(rows.map((r) => [r.id, r]));
      // Must return one result per key, in the same order as `ids`.
      return ids.map((id) => byId.get(id) ?? new Error(`User ${id} not found`));
    }),
  };
}

// Create the loaders once per request, never globally.
const context = async ({ req }) => ({ db, loaders: createLoaders(db) });

// Post.author resolver
const resolvers = {
  Post: { author: (post, _args, { loaders }) => loaders.userById.load(post.authorId) },
};
```

Rules: create loaders per request (a global instance leaks cached data between users and goes stale), and return results in key order. Other options are joins or look-ahead queries using `info`, which couple the resolver to the database schema.

### 12. How do you implement pagination?

**Offset**: simple (`limit`, `offset`), but gives unstable results when data changes and is slow for large offsets.

**Cursor-based (Relay connections)**: stable and efficient. Cursors should be opaque strings.

```graphql
type Query {
  users(first: Int, after: String, last: Int, before: String): UserConnection!
}

type UserConnection {
  edges: [UserEdge!]!
  pageInfo: PageInfo!
}

type UserEdge {
  node: User!
  cursor: String!
}

type PageInfo {
  hasNextPage: Boolean!
  hasPreviousPage: Boolean!
  startCursor: String
  endCursor: String
}
```

```graphql
query {
  users(first: 10, after: "opaqueCursor") {
    edges { node { name } }
    pageInfo { hasNextPage endCursor }
  }
}
```

Always enforce a maximum page size. A `totalCount` field is optional and can be expensive.

### 13. How should you handle errors?

A response can contain both `data` and `errors`. Each error has `message`, `locations`, `path` and an optional `extensions` map. Use `extensions.code` for machine-readable codes.

**Protocol-level errors** (unexpected failures, auth, validation of syntax or types):

```javascript
import { GraphQLError } from 'graphql';

throw new GraphQLError('Invalid email', {
  extensions: { code: 'BAD_USER_INPUT', argumentName: 'email' },
});
```

**Expected domain errors** are better modeled in the schema, so clients handle them with types:

```graphql
union CreateUserResult = CreateUserSuccess | EmailTaken | ValidationError

type CreateUserSuccess { user: User! }
type EmailTaken { message: String! }
type ValidationError { message: String! field: String! }
```

**Masking internals** in Apollo Server:

```javascript
const server = new ApolloServer({
  typeDefs,
  resolvers,
  formatError: (formatted, error) => {
    if (formatted.extensions?.code === 'INTERNAL_SERVER_ERROR') {
      return { message: 'Internal server error', extensions: { code: 'INTERNAL_SERVER_ERROR' } };
    }
    return formatted;
  },
});
```

Log the original `error` on the server. Apollo Server 4 also supports `extensions.http` (`{ status, headers }`) to set the HTTP status of an error.

### 14. How do you design mutations?

Use one `input` argument and return a payload type. This lets you add fields later without breaking clients, and lets you return the changed object plus domain errors.

```graphql
type Mutation {
  updateUser(input: UpdateUserInput!): UpdateUserPayload!
}

input UpdateUserInput {
  id: ID!
  name: String
}

type UpdateUserPayload {
  user: User
  userErrors: [UserError!]!
}

type UserError {
  field: [String!]
  message: String!
}
```

Name mutations by action (`createUser`, `archivePost`) and make them idempotent where possible (for example by accepting a client-generated request ID).

### 15. How do you implement authentication and authorization?

This answer shows the GraphQL implementation. For authentication versus authorization, token handling and access-control models (RBAC, ABAC), see the [Application Security guide](../security/README.md#6-what-is-the-difference-between-authentication-and-authorization).

**Authentication** happens before execution, typically in the HTTP layer. Put the verified user in the context.

```javascript
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

const server = new ApolloServer({ typeDefs, resolvers });

const { url } = await startStandaloneServer(server, {
  context: async ({ req }) => {
    const token = req.headers.authorization?.replace(/^Bearer /, '');
    return { user: token ? await verifyToken(token) : null };
  },
});
```

**Authorization** decides what that user can do. Enforce it in a shared business-logic layer, so it also applies to non-GraphQL entry points, and check it per field or object, not only at the top-level query. A schema directive is a convenient way to declare it:

```graphql
directive @auth(requires: Role = USER) on FIELD_DEFINITION

type Query {
  users: [User!]! @auth(requires: ADMIN)
}
```

```javascript
import { mapSchema, getDirective, MapperKind } from '@graphql-tools/utils';
import { defaultFieldResolver, GraphQLError } from 'graphql';

export function authDirective(schema) {
  return mapSchema(schema, {
    [MapperKind.OBJECT_FIELD]: (field) => {
      const dir = getDirective(schema, field, 'auth')?.[0];
      if (!dir) return field;
      const resolve = field.resolve ?? defaultFieldResolver;
      field.resolve = (source, args, ctx, info) => {
        if (!ctx.user) {
          throw new GraphQLError('Not authenticated', { extensions: { code: 'UNAUTHENTICATED' } });
        }
        if (!ctx.user.roles.includes(dir.requires)) {
          throw new GraphQLError('Forbidden', { extensions: { code: 'FORBIDDEN' } });
        }
        return resolve(source, args, ctx, info);
      };
      return field;
    },
  });
}
```

### 16. How do you evolve a GraphQL schema without versioning?

GraphQL APIs usually avoid `/v2` endpoints. Additive changes (new fields, types, optional arguments) are safe. For removals, mark the field `@deprecated`, monitor field usage (schema registry or tracing), and remove it only when usage reaches zero. Breaking changes include removing fields, making a nullable field non-null in output, adding required arguments, and changing types. Run a schema check (for example `graphql-inspector` or Apollo Studio checks) in CI against real client operations.

---

## Advanced

### 17. How do subscriptions work?

Subscriptions deliver events from the server over a long-lived connection. Common transports are WebSocket with the `graphql-ws` protocol and Server-Sent Events (SSE). The old `subscriptions-transport-ws` library is unmaintained and deprecated. Apollo Server 4 has no built-in subscription support, so you wire up `graphql-ws` yourself. GraphQL Yoga supports subscriptions over SSE out of the box.

```javascript
import { createServer } from 'node:http';
import { createYoga, createSchema, createPubSub } from 'graphql-yoga';

const pubSub = createPubSub();

const yoga = createYoga({
  schema: createSchema({
    typeDefs: /* GraphQL */ `
      type Message { id: ID! content: String! }
      type Query { _empty: String }
      type Mutation { sendMessage(channelId: ID!, content: String!): Message! }
      type Subscription { messageAdded(channelId: ID!): Message! }
    `,
    resolvers: {
      Mutation: {
        sendMessage: (_, { channelId, content }) => {
          const message = { id: crypto.randomUUID(), content };
          pubSub.publish('messageAdded', channelId, message);
          return message;
        },
      },
      Subscription: {
        messageAdded: {
          subscribe: (_, { channelId }) => pubSub.subscribe('messageAdded', channelId),
          resolve: (payload) => payload,
        },
      },
    },
  }),
});

createServer(yoga).listen(4000);
```

The in-memory pub/sub works for one process only. With several instances, use a shared broker (Redis, Kafka or NATS). Authenticate during connection setup, and authorize each event, because the subscription outlives the initial check.

### 18. How do you secure a GraphQL API?

GraphQL lets clients write arbitrary queries, so limit what they can ask for. These are the GraphQL-specific threats. General API security (authentication, object-level authorization, rate limiting, input validation) is in [Security question 31](../security/README.md#31-how-do-you-secure-an-api), and BOLA/IDOR applies to resolvers too ([question 32](../security/README.md#32-what-are-bola-and-idor-and-how-do-you-prevent-them)).

- **Depth limit**: reject deeply nested queries (for example `graphql-depth-limit`).
- **Complexity or cost limit**: assign costs to fields and lists and reject queries above a budget (`graphql-query-complexity`). Always cap list sizes (`first`/`limit`).
- **Rate limiting**: by cost or per client, not just by request count, since one request can contain many operations.
- **Timeouts and body size limits**.
- **Batching and alias abuse**: limit the number of operations per batch and the number of aliases, which can multiply expensive fields or brute-force logins.
- **Introspection**: Apollo Server 4 and later disables it when `NODE_ENV=production`. Disabling it is not a security boundary. Authorization is. Field suggestions ("Did you mean...") can also leak schema details.
- **Persisted queries or operation allowlists** for first-party clients (question 19).
- **CSRF**: Apollo Server 4 enables CSRF prevention by default. It blocks "simple" requests that lack a preflight-triggering header. For CSRF in general, see [Security question 9](../security/README.md#9-what-is-csrf-and-how-do-you-prevent-it).
- **Error masking** (question 13) and **input validation**.

```javascript
import depthLimit from 'graphql-depth-limit';

const server = new ApolloServer({
  typeDefs,
  resolvers,
  introspection: process.env.NODE_ENV !== 'production',
  validationRules: [depthLimit(7)],
});
```

The `@escape.tech/graphql-armor` package bundles depth, cost, alias and token limits for several servers. I did not verify its current version compatibility.

### 19. What are persisted queries?

A persisted query is an operation stored on the server and invoked by ID or hash instead of sending the full text.

- **Automatic Persisted Queries (APQ)**: the client sends a SHA-256 hash. On a miss the server replies `PersistedQueryNotFound`, and the client retries with the full query, which the server then caches. This saves bandwidth and allows CDN-cacheable GET requests.
- **Safelisting (trusted documents)**: operations are extracted at build time and registered. The server rejects anything else. This is also a security control.

```text
GET /graphql?extensions={"persistedQuery":{"version":1,"sha256Hash":"<hash>"}}&variables={"id":"1"}
```

APQ alone does not stop malicious queries, because any client can register new ones. Use safelisting for that.

### 20. How do you cache GraphQL responses?

- **Client**: normalized caches (Apollo Client, urql Graphcache, Relay) keyed by type and `id`.
- **HTTP/CDN**: only practical for GET requests, typically with persisted queries.
- **Server response cache**: Apollo Server `@cacheControl` hints and the `@apollo/server-plugin-response-cache` plugin. The policy of a response is the most restrictive of its fields.
- **Resolver and data layer**: DataLoader (per request), Redis or in-memory caches for expensive calls.

```graphql
type Query {
  product(id: ID!): Product @cacheControl(maxAge: 300)
  me: User @cacheControl(maxAge: 0, scope: PRIVATE)
}
```

### 21. What are schema stitching and federation?

Both combine several GraphQL services into one API.

**Schema stitching** merges schemas at the gateway with custom code (`@graphql-tools/stitch`). The gateway owns the merge logic. It is flexible and works with schemas you do not control, but it can become hard to maintain.

**Federation** is declarative. Each **subgraph** marks the types it shares as entities with `@key`. A composition step builds a **supergraph schema**. A **router** plans each query and calls the subgraphs. Federation 2 uses `@link` to import directives (and `@shareable`, `@override`, `@external`, `@requires`, `@provides`). The `extend type ... @external` style belongs to Federation 1.

```graphql
# users subgraph
extend schema @link(url: "https://specs.apollo.dev/federation/v2.5", import: ["@key"])

type User @key(fields: "id") {
  id: ID!
  name: String!
}

type Query {
  user(id: ID!): User
}
```

```graphql
# posts subgraph
extend schema @link(url: "https://specs.apollo.dev/federation/v2.5", import: ["@key"])

type User @key(fields: "id") {
  id: ID!
  posts: [Post!]!
}

type Post @key(fields: "id") {
  id: ID!
  title: String!
  author: User!
}
```

```javascript
// users subgraph: resolve an entity from its key
import { buildSubgraphSchema } from '@apollo/subgraph';

const schema = buildSubgraphSchema({
  typeDefs,
  resolvers: {
    Query: { user: (_, { id }, { db }) => db.users.findById(id) },
    User: { __resolveReference: (ref, { db }) => db.users.findById(ref.id) },
  },
});
```

Clients call the router, which resolves `User.posts` by fetching the entity from the users subgraph and then the posts subgraph. The older `ApolloGateway` with `serviceList` is not recommended: current Apollo documentation uses a composed supergraph schema (Rover) with Apollo Router. Other federation-compatible routers exist (for example Hive Gateway and WunderGraph Cosmo). Federation is a trade-off: extra operational complexity and a query-planning hop in exchange for independent team ownership. Avoid it for a small API owned by one team.

### 22. How do you test a GraphQL API?

Test resolvers and business logic as plain functions. Test the schema and execution pipeline with `executeOperation`, which runs an operation against the server without an HTTP listener (Apollo Server 4 and later; `apollo-server-testing` is gone).

```javascript
import { ApolloServer } from '@apollo/server';
import assert from 'node:assert/strict';
import { test } from 'node:test';

test('fetches user by id', async () => {
  const server = new ApolloServer({ typeDefs, resolvers });

  const res = await server.executeOperation(
    {
      query: 'query GetUser($id: ID!) { user(id: $id) { id name } }',
      variables: { id: '1' },
    },
    { contextValue: { user: { id: 'u1', roles: ['USER'] }, db: fakeDb } },
  );

  assert.equal(res.body.kind, 'single');
  assert.equal(res.body.singleResult.errors, undefined);
  assert.deepEqual(res.body.singleResult.data, { user: { id: '1', name: 'Ada' } });
});
```

Also useful: contract tests of the schema (schema checks against client operations), tests for authorization on every protected field, and a few end-to-end tests over HTTP (for example with `supertest`).

### 23. What changed in the September 2025 GraphQL specification?

The [September 2025 edition](https://graphql.org/blog/2025-09-08-september-edition/) is the first since October 2021. Notable additions include **OneOf input objects** (`@oneOf`) and **schema coordinates**, a standard notation for referring to schema elements such as `User.name`. I verified only these two items. Check the spec's changelog for the full list.

```graphql
input UserBy @oneOf {
  id: ID
  email: String
}

type Query {
  user(by: UserBy!): User
}
```

Exactly one field of a `@oneOf` input must be provided and non-null. This models "either/or" inputs, which previously required runtime checks. Support depends on your server library version.

### 24. How does GraphQL execute a query?

1. **Parse** the document into an AST.
2. **Validate** it against the schema (known fields, argument types, fragment rules, plus custom rules such as depth limits).
3. **Execute**: resolve the root fields, then resolve selected sub-fields recursively. Sibling fields may run concurrently. Top-level mutation fields run serially.
4. **Serialize** the result into `data` and `errors`.

Syntax and validation errors return no `data` and a 4xx status in most servers. Resolver errors return partial data. Understanding this order explains why validation rules (depth, complexity) run before any resolver executes.
