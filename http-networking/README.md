# HTTP, REST API Design and Networking Interview Questions and Answers

Interview questions on HTTP, REST API design, real-time communication and networking, from fundamentals to production concerns on AWS. The guide is written for senior and lead full-stack engineers working with Node.js, Express and AWS. Code samples use ES modules, Express 5 and `ws` 8, and were run on Node.js 24. Standards are cited by RFC number (RFC 9110 for HTTP semantics, RFC 9111 for caching, RFC 9457 for problem details), and facts about AWS quotas and browser support change, so check current documentation before quoting numbers.

**Related:** [Security](../security/README.md) | [Node.js](../node/README.md) | [System Design](../system-design/README.md) | [Web Performance](../web-performance/README.md) | [Study Guide](../study-guide/README.md)

## Table of Contents
- [Basic Level](#basic-level)
  - [1. What happens when you type a URL in the browser and press Enter?](#1-what-happens-when-you-type-a-url-in-the-browser-and-press-enter)
  - [2. What are the main HTTP methods, and which are safe and idempotent?](#2-what-are-the-main-http-methods-and-which-are-safe-and-idempotent)
  - [3. Which HTTP status code classes exist, and which codes matter most?](#3-which-http-status-code-classes-exist-and-which-codes-matter-most)
  - [4. When do you use 400, 401, 403, 404, 409, 422, 429 and the 5xx codes?](#4-when-do-you-use-400-401-403-404-409-422-429-and-the-5xx-codes)
  - [5. Which HTTP headers do you need to know?](#5-which-http-headers-do-you-need-to-know)
  - [6. What is the difference between cookies and tokens for authentication?](#6-what-is-the-difference-between-cookies-and-tokens-for-authentication)
  - [7. How do HTTP/1.1, HTTP/2 and HTTP/3 differ?](#7-how-do-http11-http2-and-http3-differ)
  - [8. What are keep-alive and connection pooling, and why do they matter?](#8-what-are-keep-alive-and-connection-pooling-and-why-do-they-matter)
  - [9. What is chunked transfer encoding, and how does streaming work in HTTP?](#9-what-is-chunked-transfer-encoding-and-how-does-streaming-work-in-http)
  - [10. How do compression and content negotiation work?](#10-how-do-compression-and-content-negotiation-work)
  - [11. What is the difference between the redirect status codes 301, 302, 303, 307 and 308?](#11-what-is-the-difference-between-the-redirect-status-codes-301-302-303-307-and-308)
  - [12. How do HTTP caching and conditional requests work?](#12-how-do-http-caching-and-conditional-requests-work)
  - [13. What are range requests and when are they used?](#13-what-are-range-requests-and-when-are-they-used)
  - [14. How does the HTTPS and TLS handshake work, and what do certificates do?](#14-how-does-the-https-and-tls-handshake-work-and-what-do-certificates-do)
  - [15. What is HSTS?](#15-what-is-hsts)
  - [16. What are the OSI and TCP/IP layers, and where do common protocols sit?](#16-what-are-the-osi-and-tcpip-layers-and-where-do-common-protocols-sit)
  - [17. What is the difference between TCP and UDP?](#17-what-is-the-difference-between-tcp-and-udp)
  - [18. How does the TCP three-way handshake work, and how does it close?](#18-how-does-the-tcp-three-way-handshake-work-and-how-does-it-close)
  - [19. What are ports, latency, bandwidth and throughput?](#19-what-are-ports-latency-bandwidth-and-throughput)
  - [20. How does DNS work? Which record types and TTL behavior should you know?](#20-how-does-dns-work-which-record-types-and-ttl-behavior-should-you-know)
- [Intermediate Level](#intermediate-level)
  - [21. How do you model resources and name URLs in a REST API?](#21-how-do-you-model-resources-and-name-urls-in-a-rest-api)
  - [22. What is the difference between PUT, PATCH and POST?](#22-what-is-the-difference-between-put-patch-and-post)
  - [23. How do you design pagination? Compare offset and cursor (keyset) pagination.](#23-how-do-you-design-pagination-compare-offset-and-cursor-keyset-pagination)
  - [24. How do you design filtering, sorting and searching?](#24-how-do-you-design-filtering-sorting-and-searching)
  - [25. What are the API versioning strategies, and which do you recommend?](#25-what-are-the-api-versioning-strategies-and-which-do-you-recommend)
  - [26. What error response format should an API use? What is RFC 9457?](#26-what-error-response-format-should-an-api-use-what-is-rfc-9457)
  - [27. What is an idempotency key, and how do you implement it?](#27-what-is-an-idempotency-key-and-how-do-you-implement-it)
  - [28. How do you implement rate limiting, and which headers do you return?](#28-how-do-you-implement-rate-limiting-and-which-headers-do-you-return)
  - [29. How does CORS work, including preflight requests?](#29-how-does-cors-work-including-preflight-requests)
  - [30. What does the cookie SameSite attribute do?](#30-what-does-the-cookie-samesite-attribute-do)
  - [31. What are the differences between a forward proxy, a reverse proxy and an API gateway?](#31-what-are-the-differences-between-a-forward-proxy-a-reverse-proxy-and-an-api-gateway)
  - [32. What is the difference between L4 and L7 load balancers?](#32-what-is-the-difference-between-l4-and-l7-load-balancers)
  - [33. What does a CDN do, and how do you configure caching correctly?](#33-what-does-a-cdn-do-and-how-do-you-configure-caching-correctly)
  - [34. How do proxies and X-Forwarded-For work, and how do you get the real client IP safely?](#34-how-do-proxies-and-x-forwarded-for-work-and-how-do-you-get-the-real-client-ip-safely)
  - [35. How should clients handle timeouts and retries, including backoff and jitter?](#35-how-should-clients-handle-timeouts-and-retries-including-backoff-and-jitter)
  - [36. Compare polling, long polling, SSE and WebSockets. When do you use each?](#36-compare-polling-long-polling-sse-and-websockets-when-do-you-use-each)
  - [37. How do you implement a Server-Sent Events endpoint in Express?](#37-how-do-you-implement-a-server-sent-events-endpoint-in-express)
  - [38. How do you build a WebSocket server in Node.js with the `ws` library?](#38-how-do-you-build-a-websocket-server-in-nodejs-with-the-ws-library)
  - [39. What are OpenAPI and API-first design, and why do they matter?](#39-what-are-openapi-and-api-first-design-and-why-do-they-matter)
  - [40. How do you design bulk operations and partial responses?](#40-how-do-you-design-bulk-operations-and-partial-responses)
  - [41. How do you handle file uploads in an API?](#41-how-do-you-handle-file-uploads-in-an-api)
  - [42. How do you design long-running operations over HTTP?](#42-how-do-you-design-long-running-operations-over-http)
  - [43. How do you design webhooks, and how do you sign them?](#43-how-do-you-design-webhooks-and-how-do-you-sign-them)
  - [44. How do IP addresses, subnets, CIDR and NAT work?](#44-how-do-ip-addresses-subnets-cidr-and-nat-work)
  - [45. Which tools help debug HTTP and network problems, and how do you use them?](#45-which-tools-help-debug-http-and-network-problems-and-how-do-you-use-them)
  - [46. What are TLS termination and mutual TLS (mTLS)?](#46-what-are-tls-termination-and-mutual-tls-mtls)
- [Advanced Level](#advanced-level)
  - [47. What are HATEOAS and the Richardson maturity model? What is a realistic opinion on them?](#47-what-are-hateoas-and-the-richardson-maturity-model-what-is-a-realistic-opinion-on-them)
  - [48. How do REST, GraphQL, gRPC and tRPC compare?](#48-how-do-rest-graphql-grpc-and-trpc-compare)
  - [49. How do you keep an API backward compatible, and how do you deprecate it?](#49-how-do-you-keep-an-api-backward-compatible-and-how-do-you-deprecate-it)
  - [50. How do you scale WebSocket servers?](#50-how-do-you-scale-websocket-servers)
  - [51. What are Socket.IO and WebRTC, and how do they relate to WebSockets?](#51-what-are-socketio-and-webrtc-and-how-do-they-relate-to-websockets)
  - [52. How do TCP flow control and congestion control work?](#52-how-do-tcp-flow-control-and-congestion-control-work)
  - [53. How does DNS-based load balancing work, and what are Route 53 routing policies?](#53-how-does-dns-based-load-balancing-work-and-what-are-route-53-routing-policies)
  - [54. How do circuit breakers, bulkheads and load shedding protect a system at the network layer?](#54-how-do-circuit-breakers-bulkheads-and-load-shedding-protect-a-system-at-the-network-layer)
  - [55. How do you design a VPC? Explain public and private subnets, and security groups versus NACLs.](#55-how-do-you-design-a-vpc-explain-public-and-private-subnets-and-security-groups-versus-nacls)
  - [56. What are VPC endpoints and PrivateLink, and when do you use them?](#56-what-are-vpc-endpoints-and-privatelink-and-when-do-you-use-them)
  - [57. How do you choose between ALB, NLB and API Gateway?](#57-how-do-you-choose-between-alb-nlb-and-api-gateway)
  - [58. How does CloudFront fit into an AWS architecture?](#58-how-does-cloudfront-fit-into-an-aws-architecture)
  - [59. An API behind an ALB returns intermittent 502 and 504 errors. How do you troubleshoot?](#59-an-api-behind-an-alb-returns-intermittent-502-and-504-errors-how-do-you-troubleshoot)

## Basic Level

### 1. What happens when you type a URL in the browser and press Enter?

This is the standard end-to-end question. A strong answer names each stage, says what it costs in round trips, and points out where caching can skip a stage.

```mermaid
sequenceDiagram
    participant B as Browser
    participant D as DNS resolver
    participant S as Server or CDN edge
    B->>B: Parse URL, check HSTS list, check caches
    B->>D: Resolve example.com (A/AAAA/HTTPS)
    D-->>B: IP address(es)
    B->>S: TCP SYN, SYN-ACK, ACK (or QUIC handshake)
    B->>S: TLS ClientHello, ServerHello, certificate, Finished
    B->>S: GET / HTTP/1.1 or HTTP/2 or HTTP/3
    S-->>B: 200 OK, headers, HTML
    B->>B: Parse HTML, build DOM and CSSOM
    B->>S: Fetch CSS, JS, images (parallel, reused connection)
    B->>B: Layout, paint, composite, run JS
```

1. **URL parsing and input handling.** The browser decides whether the input is a URL or a search query. It normalizes the scheme, host, port and path. If the host is on the HSTS preload list or was seen with `Strict-Transport-Security`, it upgrades `http://` to `https://` before any network call.
2. **Cache checks.** The browser checks the HTTP cache (fresh entries skip the network entirely), service worker, and in-memory caches.
3. **DNS resolution.** The browser cache, the OS cache and `hosts` file, then the configured recursive resolver (ISP, corporate, or DNS-over-HTTPS). The resolver walks root, TLD and authoritative servers if it has no cached answer. The result is one or more A/AAAA records. Modern browsers also query the `HTTPS` record type for ALPN and HTTP/3 hints.
4. **Connection setup.** For HTTP/1.1 and HTTP/2 this is a TCP three-way handshake (1 RTT). For HTTP/3 the browser uses QUIC over UDP, which combines transport and TLS setup. Browsers try an IPv6 and IPv4 race ("Happy Eyeballs") and may reuse an existing connection to the same origin.
5. **TLS handshake.** TLS 1.3 takes 1 RTT for a new session and can resume with 0-RTT data on later visits. The client verifies the certificate chain, hostname (SAN), validity dates and revocation signals, and agrees on a cipher suite and ALPN protocol (`h2` or `http/1.1`).
6. **HTTP request and response.** The browser sends the request with cookies, `Accept-*` headers and cache validators. The server (often behind a CDN, load balancer and reverse proxy) returns a status, headers and body. Redirects restart some of these steps.
7. **Rendering.** The browser streams HTML into the parser, builds the DOM, discovers sub-resources (CSS, JS, fonts, images), builds the CSSOM, runs scripts, computes layout, paints and composites. Render-blocking CSS and synchronous scripts delay first paint.
8. **After load.** JavaScript fetches data (`fetch`, WebSocket, SSE), the browser keeps connections alive for reuse, and metrics such as LCP, INP and CLS are recorded.

Points that show depth: DNS and TCP+TLS cost 2 to 3 RTTs before the first byte of HTTP on a cold HTTP/1.1 or HTTP/2 connection; `preconnect` and `dns-prefetch` hints, connection reuse, CDNs, and HTTP/3 reduce that. See [web performance](../web-performance/README.md) for the rendering side.

### 2. What are the main HTTP methods, and which are safe and idempotent?

Definitions come from RFC 9110 (HTTP Semantics).

- **Safe** means the method is read-only in intent. The client does not request a state change.
- **Idempotent** means that making the same request N times has the same intended effect on the server as making it once. The response may differ.

| Method | Safe | Idempotent | Typical use |
| --- | --- | --- | --- |
| GET | Yes | Yes | Read a resource |
| HEAD | Yes | Yes | Headers only, for existence or cache checks |
| OPTIONS | Yes | Yes | Capabilities, CORS preflight |
| POST | No | No | Create, or run an action |
| PUT | No | Yes | Replace a resource at a known URL |
| PATCH | No | Not guaranteed | Partial update |
| DELETE | No | Yes | Remove a resource |

Why it matters: clients, proxies and retry libraries may automatically retry idempotent requests after a connection failure. A `POST` retry can create duplicates unless you add an idempotency key (see question 27). `GET` must not change state, because crawlers, prefetchers and caches assume it is safe. `PATCH` can be made idempotent (for example, JSON Merge Patch that sets fields) but a patch such as "increment by one" is not.

### 3. Which HTTP status code classes exist, and which codes matter most?

| Class | Meaning | Codes you use often |
| --- | --- | --- |
| 1xx | Informational | 101 Switching Protocols (WebSocket upgrade), 103 Early Hints |
| 2xx | Success | 200 OK, 201 Created, 202 Accepted, 204 No Content, 206 Partial Content |
| 3xx | Redirection | 301, 302, 304 Not Modified, 307, 308 |
| 4xx | Client error | 400, 401, 403, 404, 405, 409, 410, 412, 415, 422, 429 |
| 5xx | Server error | 500, 502, 503, 504 |

Rules of thumb: return `201` with a `Location` header on creation, `204` for success with no body (typical for `DELETE` and `PUT`), and `202` when you accepted work that finishes later. Do not return `200` with an error in the body, because it breaks monitoring, caches and client libraries. Status codes are registered by IANA; RFC 9110 defines the core set.

### 4. When do you use 400, 401, 403, 404, 409, 422, 429 and the 5xx codes?

| Code | Use it when | Notes |
| --- | --- | --- |
| 400 Bad Request | The request is malformed: invalid JSON, wrong types, missing required parameter | Some teams use 400 for all validation failures |
| 401 Unauthorized | Credentials are missing or invalid (it means unauthenticated) | Must include `WWW-Authenticate` |
| 403 Forbidden | The caller is authenticated but not allowed | Do not leak existence if that is sensitive; 404 can be used instead |
| 404 Not Found | The resource does not exist (or you hide it) | Also for unknown routes |
| 405 Method Not Allowed | Route exists, method does not | Send an `Allow` header |
| 409 Conflict | State conflict: duplicate unique value, edit on a stale version, wrong lifecycle state | Fits optimistic locking failures when no precondition header is used |
| 412 Precondition Failed | `If-Match` or `If-Unmodified-Since` failed | The standard way to signal a lost update |
| 415 Unsupported Media Type | Unsupported `Content-Type` | |
| 422 Unprocessable Content | Syntax is valid but semantic validation fails (for example, end date before start date) | Widely used for field-level validation |
| 429 Too Many Requests | Rate limit exceeded | Send `Retry-After` (RFC 6585) |
| 500 Internal Server Error | Unhandled bug | Never expose stack traces |
| 502 Bad Gateway | A proxy got an invalid response from upstream | Common at load balancers when the app crashes |
| 503 Service Unavailable | Overloaded or in maintenance | Send `Retry-After` |
| 504 Gateway Timeout | The proxy timed out waiting for upstream | Check timeout settings across layers |

Pick one convention for 400 versus 422 and document it. Consistent use matters more than which one you choose.

### 5. Which HTTP headers do you need to know?

| Header | Direction | Purpose |
| --- | --- | --- |
| `Content-Type` | Both | Media type of the body, for example `application/json; charset=utf-8` |
| `Content-Length` / `Transfer-Encoding` | Both | Body framing |
| `Accept`, `Accept-Language`, `Accept-Encoding` | Request | Content negotiation |
| `Authorization` | Request | Credentials, such as `Bearer <token>` |
| `Cache-Control` | Both | Caching rules: `max-age`, `no-store`, `no-cache`, `private`, `public`, `s-maxage`, `immutable`, `stale-while-revalidate` |
| `ETag` / `If-None-Match` / `If-Match` | Both | Validators and conditional requests |
| `Last-Modified` / `If-Modified-Since` | Both | Time-based validators |
| `Location` | Response | Redirect target or created resource URL |
| `Set-Cookie` / `Cookie` | Response / Request | Cookies |
| `Origin`, `Access-Control-*` | Both | CORS (see question 29) |
| `Retry-After` | Response | Seconds or date to wait after 429, 503 or a redirect |
| `Vary` | Response | Which request headers change the response; vital for caches |
| `Strict-Transport-Security` | Response | HSTS |
| `Content-Security-Policy` and other security headers | Response | See [security](../security/README.md) |
| `X-Forwarded-For`, `Forwarded` | Request | Original client address behind proxies |
| `Idempotency-Key` | Request | Safe retries for POST (Internet-Draft, see question 27) |

`no-cache` does not mean "do not cache". It means "cache, but revalidate before reuse". `no-store` forbids storing. Header names are case-insensitive, and HTTP/2 and HTTP/3 transmit them in lowercase.

### 6. What is the difference between cookies and tokens for authentication?

A **cookie** is a browser-managed name/value pair that the browser sends automatically to matching origins. A **token** (such as a JWT or opaque access token) is a string your code stores and attaches, usually in `Authorization: Bearer`.

| Aspect | Cookie (session ID or token in cookie) | Token in `Authorization` header |
| --- | --- | --- |
| Sent automatically | Yes, hence CSRF risk | No, code must attach it, so no CSRF |
| XSS exposure | Safe from JS if `HttpOnly` | Readable by JS if kept in `localStorage` or memory |
| Works for non-browser clients | Awkward | Natural |
| Cross-site / cross-domain | Needs `SameSite=None; Secure`, third-party cookie limits apply | Simple |
| Revocation | Easy with server-side sessions | Hard for self-contained JWTs without a deny list or short expiry |

A common, defensible pattern for a first-party web app: a short-lived access token plus a refresh token held in an `HttpOnly; Secure; SameSite=Lax` cookie, with the BFF (backend for frontend) pattern keeping tokens out of browser JavaScript entirely. For mobile and service-to-service calls, use bearer tokens. Details on JWT, CSRF and XSS are in [security](../security/README.md).

### 7. How do HTTP/1.1, HTTP/2 and HTTP/3 differ?

| Feature | HTTP/1.1 | HTTP/2 | HTTP/3 |
| --- | --- | --- | --- |
| Specification | RFC 9112 | RFC 9113 | RFC 9114 |
| Transport | TCP | TCP | QUIC (RFC 9000) over UDP |
| Format | Text | Binary frames | Binary frames |
| Multiplexing | No (one request at a time per connection, so browsers open ~6 connections per host) | Yes, many streams on one connection | Yes, with independent streams |
| Head-of-line blocking | At HTTP level | At TCP level (one lost packet stalls all streams) | Removed between streams (per-stream loss recovery) |
| Header compression | None | HPACK | QPACK |
| Encryption | Optional | Optional in the spec, TLS in practice | Always TLS 1.3 built into QUIC |
| Connection setup | TCP + TLS | TCP + TLS | 1 RTT, 0-RTT on resumption |
| Connection migration | No | No | Yes (connection IDs survive a network change) |

Status as of late 2026: HTTP/3 is a published standard (RFC 9114, June 2022), supported by all major browsers and by CloudFront, Cloudflare, Google and most large CDNs. Origin servers often still speak HTTP/1.1 or HTTP/2 behind the CDN. Servers advertise HTTP/3 through the `Alt-Svc` header or the `HTTPS` DNS record, and clients fall back to HTTP/2 if UDP is blocked. HTTP/2 server push was removed from browsers (Chrome dropped it); use `103 Early Hints` and `preload` instead. For Node.js, `node:http2` is stable, but native HTTP/3 is not in core, so most teams terminate HTTP/3 at a CDN or load balancer.

### 8. What are keep-alive and connection pooling, and why do they matter?

HTTP/1.0 closed the TCP connection after each response. HTTP/1.1 keeps connections open by default (persistent connections, `Connection: keep-alive` is implicit). Reusing a connection saves the TCP handshake and TLS handshake for every request.

**Connection pooling** is the client-side counterpart: the HTTP client keeps a set of open connections per origin and hands them to requests. Considerations:

- The server idle timeout must be longer than the client's idle timeout. Otherwise the client reuses a socket the server just closed and fails with `ECONNRESET`. This is a classic cause of intermittent errors behind an AWS ALB (idle timeout 60 seconds by default), so set the Node `server.keepAliveTimeout` above the ALB idle timeout, for example 65 seconds, and `headersTimeout` slightly above that.
- In Node.js 19 and later the global agent uses keep-alive by default. Node's built-in `fetch` uses undici, which pools connections per origin. For older code, create an `http.Agent({ keepAlive: true, maxSockets: 50 })`.
- Pool limits protect downstream services. Unbounded concurrency can exhaust sockets, ephemeral ports or file descriptors.
- HTTP/2 multiplexes on one connection, so a pool of few connections is enough.
- For databases, the same idea applies to connection pools.

### 9. What is chunked transfer encoding, and how does streaming work in HTTP?

When a server does not know the body size up front, HTTP/1.1 uses `Transfer-Encoding: chunked`. The body is sent as a series of length-prefixed chunks, ending with a zero-length chunk. This lets servers stream large or generated responses (reports, logs, LLM output, SSE) without buffering them in memory.

In HTTP/2 and HTTP/3 there is no chunked encoding because the framing layer already delimits data; responses without `Content-Length` simply stream as DATA frames.

In Node.js, writing to `res` with `res.write()` without setting `Content-Length` makes Node use chunked encoding automatically for HTTP/1.1. Use `stream.pipeline(readable, res)` to respect backpressure. Proxies and CDNs may buffer streamed responses unless configured otherwise (for example `X-Accel-Buffering: no` for nginx), which is a common reason SSE appears to "hang".

### 10. How do compression and content negotiation work?

**Content negotiation** lets one URL serve different representations. The client states preferences with `Accept` (media type), `Accept-Language`, `Accept-Encoding` and optional quality values (`Accept: application/json;q=1, text/html;q=0.5`). The server picks one, replies with `Content-Type`, `Content-Language` or `Content-Encoding`, and adds `Vary` so caches key on those headers. If it cannot satisfy the request it may return `406 Not Acceptable` (or serve a default). For request bodies it returns `415` for unsupported types.

**Compression**: the client sends `Accept-Encoding: gzip, br, zstd`, and the server replies with `Content-Encoding: br`. Brotli compresses text better than gzip at a higher CPU cost and is best used at maximum levels for static assets precompressed at build time. Zstandard (`zstd`) is supported by recent Chrome and Firefox releases; check browser support before relying on it. Do not compress already compressed formats (JPEG, PNG, MP4). For dynamic API responses use a moderate level (gzip 4 to 6 or Brotli 4 to 5). Be careful when compressing responses that mix secrets with attacker-controlled input over TLS (BREACH attack).

### 11. What is the difference between the redirect status codes 301, 302, 303, 307 and 308?

| Code | Permanent | Method on follow-up | Use |
| --- | --- | --- | --- |
| 301 Moved Permanently | Yes | Clients may change POST to GET | Legacy permanent moves, SEO moves of GET pages |
| 302 Found | No | Clients may change POST to GET | Historical; behavior is ambiguous |
| 303 See Other | No | Always GET | Redirect after POST (Post/Redirect/Get) |
| 307 Temporary Redirect | No | Method and body preserved | Temporary redirect of an API call |
| 308 Permanent Redirect | Yes | Method and body preserved | Permanent API move or HTTP to HTTPS for APIs |

Use `307` and `308` when the method must be preserved. Browsers cache `301` and `308` aggressively, so test before deploying them; a wrong permanent redirect is hard to undo. Always set `Location`. Avoid redirect chains because each adds a round trip.

### 12. How do HTTP caching and conditional requests work?

Caching rules are in RFC 9111. A response is **fresh** while its age is below `max-age` (or `s-maxage` for shared caches). After that the cache must revalidate with a validator:

```http
GET /api/products/42 HTTP/1.1
If-None-Match: "v17"
```

```http
HTTP/1.1 304 Not Modified
ETag: "v17"
Cache-Control: max-age=60
```

- **ETag** is an opaque version identifier, either strong (`"abc"`) or weak (`W/"abc"`). **Last-Modified** is a timestamp with one-second resolution.
- A `304` carries no body, which saves bandwidth but still costs a round trip.
- **Conditional writes** use `If-Match: "v17"` on `PUT` or `PATCH` and return `412 Precondition Failed` when the resource changed. This implements optimistic concurrency over HTTP.
- Typical policies: fingerprinted static assets `Cache-Control: public, max-age=31536000, immutable`; HTML `no-cache` with an ETag; personalized API responses `private, no-store` or `private, max-age=0`.
- `stale-while-revalidate` and `stale-if-error` let caches serve stale content while they refresh or when the origin fails.
- Always set `Vary` for headers that change the response (`Accept-Encoding`, `Accept-Language`, `Authorization` when relevant).

### 13. What are range requests and when are they used?

A client asks for part of a resource with `Range: bytes=0-1023`. If the server supports it, it answers `206 Partial Content` with `Content-Range: bytes 0-1023/5000` and advertises support with `Accept-Ranges: bytes`. An unsatisfiable range returns `416 Range Not Satisfiable`.

Uses: resuming interrupted downloads, video and audio seeking, parallel chunked downloads, PDF viewers. `If-Range` combines a validator with a range, so the client gets the full new file if the resource changed. S3 and CloudFront support range requests natively. In Node, `fs.createReadStream(path, { start, end })` implements the server side. Range requests need identity encoding or consistent compression to make byte offsets meaningful.

### 14. How does the HTTPS and TLS handshake work, and what do certificates do?

TLS provides confidentiality, integrity and server authentication (and optionally client authentication). A TLS 1.3 handshake (RFC 8446) for a full session:

1. **ClientHello**: supported cipher suites, key share (an ephemeral ECDHE public key), supported versions, SNI (the host name), ALPN protocols.
2. **ServerHello**: chosen cipher suite and the server key share. Both sides now derive shared secrets, and everything after this message is encrypted.
3. **Server certificate and CertificateVerify**: the certificate chain and a signature proving possession of the private key.
4. **Finished** messages from both sides. Application data can flow after 1 RTT.

TLS 1.2 needs 2 RTTs. TLS 1.3 removed weak ciphers and static RSA key exchange and always gives forward secrecy. Session resumption with tickets allows 0-RTT early data, which is replayable, so use it only for idempotent requests.

**Certificates**: an X.509 certificate binds a public key to names (the Subject Alternative Name list). A client trusts it if it chains to a root CA in its trust store, the name matches, the dates are valid, and it is not revoked. Revocation relies on OCSP stapling and short-lived certificates because CRLs and live OCSP are weak in practice. Let's Encrypt and AWS Certificate Manager (ACM) automate issuance and renewal; ACM public certificates attach to ALB, CloudFront and API Gateway but cannot be exported. Certificate lifetimes are shrinking under CA/Browser Forum rules, so automate renewal and monitor expiry.

### 15. What is HSTS?

HTTP Strict Transport Security (RFC 6797) is a response header, sent only over HTTPS, that tells browsers to use HTTPS for the host for a given period:

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

After the first visit the browser upgrades every `http://` request internally, which blocks SSL stripping attacks and removes the insecure first redirect. The first visit is still exposed unless the domain is on the browser **preload list** (submit at hstspreload.org; it needs `includeSubDomains` and `preload` with a long `max-age`). Roll out with a short `max-age` first, because a mistake can lock users out of any subdomain that lacks valid HTTPS. In CloudFront, set it with a response headers policy. More on transport security in [security](../security/README.md).

### 16. What are the OSI and TCP/IP layers, and where do common protocols sit?

| OSI layer | TCP/IP layer | Examples | Unit |
| --- | --- | --- | --- |
| 7 Application, 6 Presentation, 5 Session | Application | HTTP, DNS, TLS (spans 5 and 6 conceptually), SMTP, SSH | Message |
| 4 Transport | Transport | TCP, UDP, QUIC (on UDP) | Segment or datagram |
| 3 Network | Internet | IP (IPv4, IPv6), ICMP | Packet |
| 2 Data link | Link | Ethernet, Wi-Fi, ARP | Frame |
| 1 Physical | Link | Cables, radio | Bits |

In interviews, the layers matter because they define what each device can see. An L4 load balancer routes on IP and port. An L7 load balancer reads HTTP (host, path, headers). A security group filters at L3 and L4. A WAF inspects L7. Debugging goes bottom-up: link and IP reachability (`ping`), port reachability (`nc`, `Test-NetConnection`), TLS (`openssl s_client`), then HTTP (`curl -v`).

### 17. What is the difference between TCP and UDP?

| Aspect | TCP | UDP |
| --- | --- | --- |
| Connection | Connection-oriented (handshake) | Connectionless |
| Delivery | Reliable, ordered, retransmits lost data | Best effort; no ordering or retransmission |
| Flow and congestion control | Yes | None (application must handle it) |
| Overhead | Higher (20-byte header minimum, state) | Lower (8-byte header) |
| Use | HTTP/1.1, HTTP/2, databases, SSH, SMTP | DNS, video and voice, games, QUIC (HTTP/3), WebRTC media |

QUIC builds reliability, ordering per stream, congestion control and encryption on top of UDP in user space, which avoids TCP head-of-line blocking and OS-level protocol ossification. Choose UDP-based protocols when low latency matters more than perfect delivery, or when you need your own reliability model.

### 18. How does the TCP three-way handshake work, and how does it close?

1. Client sends `SYN` with an initial sequence number.
2. Server replies `SYN-ACK` with its own sequence number and acknowledges the client's.
3. Client sends `ACK`. Data can be sent from this point (the client may send data with the third packet).

That costs one round trip before data. Closing uses `FIN` and `ACK` in each direction (four-way close), or `RST` for an abrupt abort. After closing, the side that closed first keeps the socket in `TIME_WAIT` (typically 60 seconds on Linux) to absorb late packets. A very high number of `TIME_WAIT` sockets on a client making many short connections points to missing connection reuse. A full `SYN` backlog and SYN floods are handled with SYN cookies. TCP Fast Open and TLS 1.3 0-RTT shave round trips but are rarely relied on.

### 19. What are ports, latency, bandwidth and throughput?

A **port** (16 bits, 0 to 65535) identifies a process endpoint on a host: 80 (HTTP), 443 (HTTPS), 22 (SSH), 53 (DNS), 5432 (PostgreSQL), 1433 (SQL Server), 27017 (MongoDB), 6379 (Redis). Ports 0 to 1023 are well known and need elevated privileges on Linux. A TCP connection is identified by the four-tuple of source IP, source port, destination IP and destination port. Clients use ephemeral ports (about 32768 to 60999 on Linux), and a single client IP making huge numbers of connections to one server IP and port can exhaust them.

- **Latency** is the time for a packet to travel (often measured as round-trip time, RTT). It is bounded by distance and the speed of light in fiber, roughly 5 ms per 1000 km one way, so New York to London (about 5,600 km) is around 60 to 70 ms RTT at best.
- **Bandwidth** is the maximum data rate of a link.
- **Throughput** is the actual achieved rate, limited by bandwidth, latency (window size divided by RTT), loss and server speed.

For web pages and APIs, latency matters more than bandwidth because most requests are small and each handshake costs round trips. Fixes: move content closer (CDN, regional deployments), reduce round trips (connection reuse, HTTP/2 and 3, fewer sequential calls, batching).

### 20. How does DNS work? Which record types and TTL behavior should you know?

DNS maps names to data. Resolution for `www.example.com`:

1. The application asks the **stub resolver** in the OS, which checks its cache and `hosts`.
2. It queries a **recursive resolver** (ISP, corporate, 1.1.1.1, 8.8.8.8, or the VPC resolver at the `.2` address in AWS), which checks its cache.
3. On a miss, the recursive resolver asks a **root server** (which refers it to the `.com` TLD servers), then the TLD server (which refers it to the domain's authoritative name servers), then the **authoritative server** that returns the answer.
4. The answer is cached for its **TTL**.

| Record | Purpose |
| --- | --- |
| A / AAAA | Name to IPv4 / IPv6 address |
| CNAME | Alias to another name (not allowed at the zone apex) |
| ALIAS / Route 53 Alias | Apex-friendly alias to AWS resources (ALB, CloudFront, S3 website) |
| MX | Mail servers |
| TXT | Arbitrary text: SPF, DKIM, domain verification |
| NS | Delegates a zone to name servers |
| SOA | Zone authority and negative caching parameters |
| SRV | Host and port for a service |
| CAA | Which CAs may issue certificates |
| HTTPS / SVCB | Service parameters: ALPN, HTTP/3 hints, ECH keys |
| PTR | Reverse lookup |

TTL trade-off: low TTL (30 to 60 seconds) allows fast failover and migration but increases query load and latency; high TTL is cheap and fast but slow to change. Lower the TTL before a planned migration, not during. Negative answers (NXDOMAIN) are cached too. Some resolvers and JVMs ignore or extend TTLs (the JVM `networkaddress.cache.ttl` setting is a Java-era gotcha), and Node does not cache DNS lookups by itself, so each new connection calls `getaddrinfo` on the libuv thread pool, which can bottleneck under load.


## Intermediate Level

### 21. How do you model resources and name URLs in a REST API?

REST (from Roy Fielding's dissertation) is an architectural style: resources identified by URIs, manipulated through a uniform interface, with stateless requests and cacheable responses. In practice, "REST API" means resource-oriented HTTP and JSON.

Conventions that hold up in reviews:

- Use **nouns, plural collections**: `/orders`, `/orders/42`, `/orders/42/items`. The HTTP method carries the verb.
- Keep nesting shallow (one or two levels). Prefer `/items/9` or `/orders/42/items?status=open` over `/customers/1/orders/42/items/9/notes`.
- Use lowercase and hyphens (`/purchase-orders`); use `camelCase` or `snake_case` in JSON consistently, and do not mix.
- Model actions that do not fit CRUD as sub-resources or state changes: `POST /orders/42/cancellation` or `POST /payments/7/refunds`. A pragmatic `POST /orders/42:cancel` (Google style) is also acceptable if consistent.
- Do not put secrets or sensitive IDs in URLs, because URLs land in logs, referrers and browser history.
- Return full URLs or stable IDs for relations. Use opaque, non-sequential IDs (UUIDv7, ULID) if enumeration is a risk, and still check authorization on every object.
- Resources are not tables. Design around what clients need, and expose aggregates (an order with its lines) as one resource when they change together.

### 22. What is the difference between PUT, PATCH and POST?

- **POST** to a collection creates a resource and the server assigns the ID (`POST /orders` returns `201` with `Location: /orders/43`). It is also the general-purpose method for actions. It is not idempotent.
- **PUT** replaces the whole resource at a known URL (`PUT /orders/43`). It is idempotent, and it can also create at a client-chosen ID. Missing fields in the body mean "unset" or default, which is a common source of accidental data loss when clients send partial objects.
- **PATCH** applies a partial change. Two common formats: **JSON Merge Patch** (RFC 7396, send only changed fields, `null` removes a field, but arrays are replaced whole) and **JSON Patch** (RFC 6902, an array of operations like `{"op":"replace","path":"/status","value":"paid"}`; precise, and supports arrays and tests).

Practical advice: support `PATCH` for update-heavy resources and guard against lost updates with `ETag` and `If-Match` (see question 12). Return the updated representation or `204`. Return `200` with the resource if clients commonly need the new state.

### 23. How do you design pagination? Compare offset and cursor (keyset) pagination.

| Aspect | Offset (`?page=3&limit=20`, `OFFSET 40 LIMIT 20`) | Cursor / keyset (`?cursor=abc&limit=20`) |
| --- | --- | --- |
| Jump to page N | Yes | No, only next and previous |
| Performance on deep pages | Degrades: the database scans and discards `OFFSET` rows | Constant: uses an index seek on `WHERE id > :last` |
| Consistency under writes | Rows shift, so items may be duplicated or skipped | Stable position |
| Total count | Easy but `COUNT(*)` is costly on large tables | Usually omitted or approximate |
| Implementation | Simple | Needs a stable, unique sort key (add `id` as a tiebreaker) |

Use offset for small admin tables and UIs that need page numbers. Use keyset for feeds, infinite scroll, exports and any large or fast-changing data. Make cursors **opaque** (base64url-encoded) so you can change internals. DynamoDB's `LastEvaluatedKey` is a keyset cursor by nature. In SQL Server use `OFFSET ... FETCH` for offset paging, and `WHERE (created_at, id) < (...)`-style predicates (written as `created_at < @t OR (created_at = @t AND id < @id)`) for keyset.

A response shape that works for both styles, tested with Express 5 on Node 24:

```js
import express from 'express';

const app = express();
const items = Array.from({ length: 25 }, (_, i) => ({ id: i + 1, name: `item-${i + 1}` }));
const encode = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const decode = (s) => JSON.parse(Buffer.from(s, 'base64url').toString());

app.get('/items', (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 10, 100);
  const after = req.query.cursor ? decode(req.query.cursor).id : 0;
  const rows = items.filter((i) => i.id > after).slice(0, limit + 1); // fetch one extra row
  const hasMore = rows.length > limit;
  const data = rows.slice(0, limit);
  res.json({
    data,
    page: { limit, hasMore, nextCursor: hasMore ? encode({ id: data.at(-1).id }) : null },
  });
});
```

Fetching `limit + 1` rows tells you whether another page exists without a count query. Also validate and cap `limit`, and reject malformed cursors with `400`. Optionally add `Link` headers (`rel="next"`, RFC 8288).

### 24. How do you design filtering, sorting and searching?

- Filtering: simple equality as query parameters (`?status=open&customerId=7`). For ranges and operators use a consistent convention, such as `?createdAt[gte]=2026-01-01` or `?created_after=...`. Document it, and whitelist allowed fields.
- Sorting: `?sort=-createdAt,name` (a leading minus means descending). Whitelist sortable columns that have indexes, and always append a unique tiebreaker for stable paging.
- Search: full-text search should use a search engine or database full-text index (`GET /products?q=shoe`), not `LIKE '%term%'` on large tables.
- Never build queries by concatenating user input. Use parameterized queries and an allow-list for column names (see [security](../security/README.md)).
- Complex filter languages push you toward GraphQL, or toward a `POST /products/search` endpoint with a JSON body. A search `POST` that does not change state is a pragmatic exception, but it loses caching and should be documented.
- Cap result sizes and query complexity to protect the database.

### 25. What are the API versioning strategies, and which do you recommend?

| Strategy | Example | Pros | Cons |
| --- | --- | --- | --- |
| URI path | `/v1/orders` | Obvious, easy to route and cache, easy in API Gateway stages | Version spreads into every URL and client; "not RESTful" purists object |
| Header | `Api-Version: 2026-10-01` | Clean URLs | Hidden, harder to test in a browser, needs `Vary` |
| Media type | `Accept: application/vnd.acme.v2+json` | Fine-grained, per resource | Complex for clients and tooling |
| Query parameter | `?version=2` | Easy to try | Easily dropped by caches and proxies |
| Date-based (Stripe style) | Pinned per account, new date for breaking changes | Smooth upgrades, small diffs | Needs a transformation layer in the server |

Recommendation: prefer **additive, backward-compatible evolution** and avoid versions as long as possible. When you need a breaking change, a major version in the path (`/v2`) is the simplest to operate for most teams, and it matches how API Gateway, ALB rules and CDN behaviors route. Version only the major number, keep old versions alive for a published deprecation window, and measure usage per version. See question 49 for compatibility rules and deprecation signals.

### 26. What error response format should an API use? What is RFC 9457?

RFC 9457 "Problem Details for HTTP APIs" (July 2023) obsoletes RFC 7807 and is backward compatible with it. The media type is `application/problem+json`. Members:

- `type`: URI that identifies the problem type (defaults to `about:blank`). Should be stable and ideally documented.
- `title`: short, human-readable summary of the type (should not change per occurrence).
- `status`: the HTTP status code.
- `detail`: explanation specific to this occurrence.
- `instance`: URI for this occurrence (for example, a request or trace ID URL).
- Extension members, such as `errors` for field-level validation, or `traceId`. RFC 9457 also clarifies that multiple problems can be reported in one response, and it adds guidance on registering problem types.

```http
HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{
  "type": "https://api.example.com/problems/validation-error",
  "title": "Validation failed",
  "status": 422,
  "detail": "2 fields are invalid.",
  "instance": "/orders",
  "errors": [
    { "pointer": "/items/0/quantity", "message": "must be at least 1" }
  ]
}
```

An Express error handler (tested):

```js
import { STATUS_CODES } from 'node:http';

app.get('/orders/:id', (req, res, next) => {
  next(Object.assign(new Error(`Order ${req.params.id} does not exist`), {
    status: 404,
    type: 'https://api.example.com/problems/order-not-found',
  }));
});

// Error-handling middleware: four arguments, registered last
app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  res.status(status).type('application/problem+json').json({
    type: err.type ?? 'about:blank',
    title: STATUS_CODES[status],
    status,
    detail: status >= 500 ? undefined : err.message, // never leak internals on 5xx
    instance: req.originalUrl,
  });
});
```

Log the full error with a correlation ID on the server, and return only that ID to the client. See [Express](../express/README.md) for middleware ordering and async error handling.

### 27. What is an idempotency key, and how do you implement it?

`POST` is not idempotent, and networks fail after the server processed the request but before the client saw the response. A client that retries then risks charging twice. An **idempotency key** is a unique value (usually a UUID) the client sends with the request: `Idempotency-Key: 7c9e...`. The server stores the key with the result, and a repeat with the same key returns the stored result instead of repeating the work. Stripe popularized the pattern. The `Idempotency-Key` header is being standardized in the IETF HTTP API working group as an Internet-Draft; it was still a draft at the time of writing, so check its status before citing it as an RFC.

Design rules:

- Scope keys per client or tenant, and expire them (24 hours is common).
- Store a **fingerprint** of the request. If the same key arrives with a different payload, return `422` (the draft suggests this), because that is a client bug.
- Handle **concurrent duplicates**: mark the key `in-progress` atomically, and return `409` (with `Retry-After`) to a second request while the first runs.
- Make the claim atomic: Redis `SET key value NX EX`, a DynamoDB conditional `PutItem` with `attribute_not_exists`, or a unique index in SQL. A read-then-write check has a race.
- Cache the response status and body, including error responses that are final (not transient 5xx).
- For consumers of SQS or SNS (at-least-once delivery), apply the same idea with a message ID or business key; see [system design](../system-design/README.md).

A sketch (in-memory store for illustration; tested):

```js
import { createHash } from 'node:crypto';

const store = new Map(); // production: Redis NX or DynamoDB conditional put, with a TTL

export function idempotency(req, res, next) {
  const key = req.get('Idempotency-Key');
  if (!key) return next();
  const fingerprint = createHash('sha256')
    .update(req.method + req.path + JSON.stringify(req.body))
    .digest('hex');
  const hit = store.get(key);
  if (hit) {
    if (hit.fingerprint !== fingerprint) {
      return next(Object.assign(new Error('Idempotency-Key reused with a different request'), { status: 422 }));
    }
    if (hit.state === 'in-progress') {
      res.set('Retry-After', '1');
      return next(Object.assign(new Error('A request with this key is still processing'), { status: 409 }));
    }
    res.set('Idempotent-Replayed', 'true');
    return res.status(hit.status).json(hit.body);
  }
  store.set(key, { state: 'in-progress', fingerprint });
  const json = res.json.bind(res);
  res.json = (body) => {
    store.set(key, { state: 'done', fingerprint, status: res.statusCode, body });
    return json(body);
  };
  next();
}
```

The sketch does not handle crashes between claiming the key and storing the result. A real implementation needs a lock timeout, and ideally the business write and the key record share one transaction.

### 28. How do you implement rate limiting, and which headers do you return?

Algorithms: **fixed window** (simple, bursty at boundaries), **sliding window** (smoother), **token bucket** (allows bursts up to bucket size, refills at a steady rate; the most common), and **leaky bucket** (smooths output). Limit per API key, user, IP or tenant, and use different tiers per route (login endpoints need much lower limits than reads).

Where: at the edge (CloudFront with AWS WAF rate-based rules, API Gateway usage plans and throttling) for coarse protection, and in the application with a shared store (Redis with atomic Lua scripts or `INCR` with expiry) for per-user rules. In-process counters fail with several instances.

Response: `429 Too Many Requests` with `Retry-After` (seconds). Many APIs also send `RateLimit-Limit`, `RateLimit-Remaining` and `RateLimit-Reset`. The IETF `RateLimit` header fields draft (draft-ietf-httpapi-ratelimit-headers) is still an Internet-Draft with changing syntax, and older `X-RateLimit-*` names are widespread, so document exactly what you send. Clients should honor `Retry-After` and add jitter to retries (question 35). Related: load shedding returns `503` when the server is overloaded, regardless of caller quotas.

### 29. How does CORS work, including preflight requests?

The **same-origin policy** stops a page from reading responses from a different origin (scheme, host and port). **CORS** (Cross-Origin Resource Sharing) is how a server opts in to cross-origin reads. CORS is enforced by the browser only; curl and servers ignore it, and it is not an authentication mechanism.

- **Simple requests** (GET, HEAD, POST with `Content-Type` of `text/plain`, `application/x-www-form-urlencoded` or `multipart/form-data`, and no custom headers) are sent directly. The browser then checks `Access-Control-Allow-Origin` on the response.
- **Preflighted requests** (methods like PUT, PATCH, DELETE, a `Content-Type: application/json`, or custom headers such as `Authorization`) trigger an `OPTIONS` request first:

```http
OPTIONS /orders HTTP/1.1
Origin: https://app.example.com
Access-Control-Request-Method: PUT
Access-Control-Request-Headers: authorization, content-type
```

```http
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: authorization, content-type
Access-Control-Max-Age: 600
Vary: Origin
```

Key points:

- With credentials (cookies or `fetch(..., { credentials: 'include' })`), `Access-Control-Allow-Origin` cannot be `*`; echo a validated origin from an allow-list, add `Access-Control-Allow-Credentials: true`, and send `Vary: Origin`.
- Expose non-safelisted response headers to JS with `Access-Control-Expose-Headers` (for example `ETag`, `Retry-After`, `RateLimit-Remaining`).
- `Access-Control-Max-Age` caches the preflight; browsers cap it (Chrome allows up to 2 hours, Firefox 24 hours).
- Preflight failures show up as "blocked by CORS policy" in the console, and the actual cause is often a redirect or an auth layer rejecting the unauthenticated `OPTIONS` request (for example API Gateway authorizers or a WAF). Handle `OPTIONS` before auth middleware.
- Never reflect any `Origin` value blindly, and avoid `null` origins in the allow-list. See [security](../security/README.md) for misconfiguration risks.

### 30. What does the cookie SameSite attribute do?

`SameSite` controls whether the browser sends a cookie on cross-site requests. "Site" means the registrable domain (eTLD+1), which is broader than "origin".

| Value | Behavior |
| --- | --- |
| `Strict` | Sent only for same-site requests. Even following a link from another site arrives without the cookie |
| `Lax` | Also sent on top-level navigations with safe methods (clicking a link). Not sent on cross-site `POST`, `fetch` or iframes. This is the default in modern browsers when the attribute is absent |
| `None` | Sent on all cross-site requests. Requires `Secure` |

A hardened session cookie: `Set-Cookie: sid=...; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=3600`. Add the `__Host-` prefix to bind the cookie to one host with no `Domain` attribute. `SameSite=Lax` blocks most CSRF but is not a full replacement for CSRF tokens on state-changing endpoints, particularly if you use GET for changes or have sibling subdomains you do not trust. Embedded and third-party scenarios (SSO in iframes, widgets) need `SameSite=None; Secure`, and browsers are restricting third-party cookies, so consider Storage Access API or CHIPS (`Partitioned` cookies) for those cases.

### 31. What are the differences between a forward proxy, a reverse proxy and an API gateway?

- A **forward proxy** sits in front of clients and sends their requests to the internet (corporate egress filtering, caching, anonymity). The server sees the proxy, not the client.
- A **reverse proxy** sits in front of servers (nginx, HAProxy, Envoy, ALB). Clients talk to it as if it were the origin. It terminates TLS, load balances, caches, compresses and hides internal topology.
- An **API gateway** is a reverse proxy specialized for APIs. It adds authentication and authorization, rate limiting and quotas, request validation, transformation, API keys and usage plans, versioning and routing, and analytics. Examples: Amazon API Gateway, Kong, Apigee.

| Concern | Reverse proxy | API gateway |
| --- | --- | --- |
| Main role | Routing, TLS, caching, load balancing | API management and policy enforcement |
| Auth, quotas | Basic | Built in |
| Business logic | None | Should stay out |

Keep business logic out of the gateway, since it becomes a hard-to-test, hard-to-deploy monolith. In a microservice setup, a gateway or BFF at the edge plus a service mesh (mTLS, retries, observability) between services is a common split. See [microservices](../microservices/README.md) and [system design](../system-design/README.md).

### 32. What is the difference between L4 and L7 load balancers?

- **L4 (transport)** balances TCP or UDP connections by IP and port. It does not read HTTP. It is very fast, supports any protocol, preserves long-lived connections, and (with AWS NLB) can preserve the client IP and provide static IPs. TLS can be passed through untouched.
- **L7 (application)** understands HTTP. It routes on host, path, headers, cookies and query strings, terminates TLS, can do redirects, authentication hooks, sticky sessions, WebSocket upgrades, gRPC routing and WAF integration, and reports per-request metrics. It costs more CPU and adds a bit of latency.

Common algorithms: round robin, weighted round robin, least connections or least outstanding requests, IP hash, consistent hashing (good for caches). Health checks (active and passive) remove unhealthy targets. Note that an L7 balancer opens separate connections to backends, so the backend sees the balancer's IP and needs `X-Forwarded-For` or Proxy Protocol to learn the client IP. Long-lived connections (WebSockets, gRPC streams) balance poorly because balancing happens at connect time, so new instances stay idle after scale-out until clients reconnect.

### 33. What does a CDN do, and how do you configure caching correctly?

A CDN is a geographically distributed set of edge caches and reverse proxies. It reduces latency (content served near the user), offloads the origin, absorbs traffic spikes and DDoS, terminates TLS and HTTP/3 near the user, and can run edge code (CloudFront Functions, Lambda@Edge).

Configuration essentials:

- The **cache key** defines what makes two requests "the same" (path, query string, selected headers, cookies). Keep it minimal. Forwarding all cookies or headers destroys the hit ratio.
- Respect `Cache-Control` from the origin, or override with TTL policies. Use `s-maxage` for shared caches only.
- Fingerprint static assets (`app.3f9a1c.js`) and cache them for a year; invalidate HTML or API responses by short TTL, or purge by path or tag. Invalidations on CloudFront cost money beyond the free monthly allowance, so versioned file names are better.
- Cache negative responses briefly, enable origin shield (a mid-tier cache) to cut origin load, and use `stale-while-revalidate` and `stale-if-error` where supported.
- Never cache personalized responses without a proper cache key and `Vary` or `private`.
- Protect the origin so only the CDN can reach it (custom secret header, CloudFront origin access control for S3, or AWS-managed prefix list in a security group).

### 34. How do proxies and X-Forwarded-For work, and how do you get the real client IP safely?

Behind proxies, the TCP peer address is the last proxy. Each proxy appends the address it received the request from to `X-Forwarded-For` (or the standard `Forwarded` header, RFC 7239), plus `X-Forwarded-Proto` and `X-Forwarded-Host`.

```http
X-Forwarded-For: 203.0.113.9, 10.0.1.15
```

The leftmost value is the original client **as claimed**; a client can send its own `X-Forwarded-For`, so only entries added by proxies you control are trustworthy. Read the list from the right, skipping known proxies.

In Express, set `app.set('trust proxy', ...)` to the number of hops (`1` for a single ALB) or a CIDR list. Then `req.ip`, `req.protocol` and `req.secure` use the forwarded values. Setting `trust proxy` to `true` when exposed directly to the internet lets anyone spoof their IP, which defeats IP-based rate limiting and audit logs. On AWS: ALB appends to `X-Forwarded-For`; CloudFront adds `CloudFront-Viewer-Address`; NLB preserves the client IP for instance targets (or use Proxy Protocol v2 for IP targets). See [Express](../express/README.md).

### 35. How should clients handle timeouts and retries, including backoff and jitter?

**Timeouts**: set them everywhere, because the default in many clients is infinite. Distinguish connect timeout, TLS handshake, time to first byte, and total deadline. Propagate a **deadline** through a call chain so downstream timeouts are shorter than upstream ones. Otherwise a slow dependency holds resources up the whole stack. Layered timeouts should shrink toward the backend: client 30 s, API Gateway (max 29 s for REST APIs by default; Lambda 15 min max), ALB idle 60 s, app calls 5 s. In Node, use `AbortSignal.timeout(ms)` with `fetch`.

**Retries**: retry only when it is safe and likely to help.

- Retry on network errors, `408`, `429` (honor `Retry-After`), `502`, `503` and `504`. Do not retry other `4xx`.
- Retry non-idempotent calls only with an idempotency key.
- Use **exponential backoff with jitter** to avoid synchronized retry storms. "Full jitter" picks a random delay between 0 and `min(cap, base * 2^attempt)`.
- Limit attempts and total time, and use a **retry budget** (for example, at most 10 percent extra load). Retrying at every layer multiplies traffic: 3 layers with 3 attempts each can send 27 requests for one user action.
- Retry at one layer, usually the one closest to the failing call.

```js
async function retry(fn, { retries = 4, baseMs = 100, capMs = 5000 } = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      if (attempt >= retries) throw err;
      const delay = Math.random() * Math.min(capMs, baseMs * 2 ** attempt); // full jitter
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}
```

The AWS SDK v3 already implements retries with backoff and jitter; tune `maxAttempts` rather than wrapping it again.

### 36. Compare polling, long polling, SSE and WebSockets. When do you use each?

| Technique | How | Direction | Pros | Cons |
| --- | --- | --- | --- | --- |
| Short polling | Client calls on an interval | Client to server | Trivial, works everywhere, cacheable | Wasteful, latency up to the interval |
| Long polling | Server holds the request until data or timeout | Server to client (by re-request) | Works through old proxies, near real-time | One request per message, reconnect overhead, ordering concerns |
| Server-Sent Events (SSE) | One long-lived `text/event-stream` response | Server to client | Simple, plain HTTP, auto-reconnect with `Last-Event-ID`, works with HTTP/2 | One direction, text only, limited connections per origin on HTTP/1.1 (6) |
| WebSocket | HTTP upgrade to a full-duplex TCP-based protocol (RFC 6455) | Both | Low latency, binary, bidirectional | Custom reconnect and heartbeat logic, stateful, harder to scale and to proxy, no built-in auth beyond the handshake |
| WebTransport / WebRTC data channel | QUIC or UDP-based | Both | Unreliable and low latency options | Complex, less tooling |

Choose: **SSE** for notifications, live feeds, progress updates and LLM token streaming (server push only). **WebSocket** for chat, collaborative editing, multiplayer and anything needing frequent client-to-server messages. **Polling** for infrequent updates or when infrastructure is restrictive. Prefer the simplest option that meets the latency need. Bidirectional needs can often be met with SSE for downstream plus normal `POST` requests for upstream.

### 37. How do you implement a Server-Sent Events endpoint in Express?

Set the SSE headers, flush them, then write messages in the `field: value` format ending with a blank line. Support resume with `Last-Event-ID`, send periodic comment pings so proxies do not close idle connections, and clean up on disconnect. Tested example:

```js
app.get('/events', (req, res) => {
  res.set({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  });
  res.flushHeaders();

  let n = Number(req.get('Last-Event-ID')) || 0; // resume after reconnect
  const timer = setInterval(() => {
    n += 1;
    res.write(`id: ${n}\nevent: tick\ndata: ${JSON.stringify({ n })}\n\n`);
  }, 1000);
  const ping = setInterval(() => res.write(': ping\n\n'), 15000); // keeps idle proxies open

  req.on('close', () => {
    clearInterval(timer);
    clearInterval(ping);
  });
});
```

Browser side: `const es = new EventSource('/events'); es.addEventListener('tick', (e) => console.log(JSON.parse(e.data)));`. `EventSource` reconnects automatically and sends `Last-Event-ID`, but it cannot set custom headers (so no `Authorization` header; use cookies or a short-lived token in the URL, or use `fetch` streaming). Compression middleware and nginx or CDN buffering can stall events, so disable buffering for this route. See also the SSE sample in this repository under `node/sse-server`.

### 38. How do you build a WebSocket server in Node.js with the `ws` library?

A WebSocket starts as an HTTP `GET` with `Upgrade: websocket` and `Sec-WebSocket-Key`. The server answers `101 Switching Protocols`, and then both sides exchange frames over the same TCP connection. Tested example with a broadcast and a heartbeat to detect dead peers:

```js
import { createServer } from 'node:http';
import { WebSocketServer, WebSocket } from 'ws';

const server = createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

wss.on('connection', (ws) => {
  ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; });
  ws.on('message', (data) => {
    for (const client of wss.clients) {
      if (client.readyState === WebSocket.OPEN) client.send(data.toString());
    }
  });
});

const heartbeat = setInterval(() => {
  for (const ws of wss.clients) {
    if (!ws.isAlive) { ws.terminate(); continue; } // missed the last ping
    ws.isAlive = false;
    ws.ping();
  }
}, 30_000);
wss.on('close', () => clearInterval(heartbeat));

server.listen(3000);
```

Production concerns:

- **Authenticate during the upgrade** (cookie, or a short-lived ticket in the query string), not after. Browsers cannot set custom headers on `new WebSocket()`.
- Validate the `Origin` header on upgrade, because WebSockets are not covered by CORS (cross-site WebSocket hijacking).
- Limit message size (`maxPayload`), rate limit per connection, and validate messages like any other input.
- Handle backpressure: check `ws.bufferedAmount` before sending to slow clients.
- Use `wss://` only. Clients need **reconnect with exponential backoff and jitter** and should resynchronize state after reconnect.
- Close gracefully on deploy: send close code `1001` and let clients reconnect elsewhere.

### 39. What are OpenAPI and API-first design, and why do they matter?

**OpenAPI** (formerly Swagger; current spec 3.1, with 3.2 published in 2025) is a language-neutral description of an HTTP API in YAML or JSON: paths, operations, parameters, request and response schemas (JSON Schema in 3.1), security schemes and examples. **API-first** means designing and agreeing on the contract before writing implementation, then keeping the contract as the source of truth.

Benefits: frontend and backend teams work in parallel using mocks; generated docs (Swagger UI, Redoc), typed clients (openapi-typescript, OpenAPI Generator) and server stubs; request validation against the schema (for example with `express-openapi-validator` or Ajv); contract tests and breaking-change detection in CI (oasdiff); API Gateway can import an OpenAPI file.

Practical approach for a Node team: either hand-write the spec and validate requests and responses against it, or generate it from code-level schemas (Zod, TypeBox, or Fastify schemas) so code and spec cannot drift. Review spec diffs in pull requests like code. Use the same description in lint rules (Spectral) to enforce naming, error format and pagination conventions.

### 40. How do you design bulk operations and partial responses?

**Bulk operations**: avoid chatty clients that make hundreds of calls. Options: a collection-level batch endpoint (`POST /orders:batchCreate` or `POST /orders/batch` with an array), or a job (question 42) for very large inputs. Decide the semantics up front:

- All-or-nothing (transactional) or **partial success**. For partial success return `207 Multi-Status` (WebDAV, but used in APIs) or `200` with a per-item result array containing individual status codes and problem details.
- Cap batch size, make per-item idempotency keys possible, and keep the order of results aligned with the input.
- A batch should not hide failures behind a `200` without per-item status.

**Partial responses** reduce payload size: field selection (`?fields=id,name,price`), sparse fieldsets (JSON:API `fields[orders]=...`), or expansion of relations (`?expand=customer`, or `?include=items`). GraphQL solves this natively, which is one of its main selling points (question 48). Cache keys must include the field list. Compression and pagination often give more benefit than field selection alone.

### 41. How do you handle file uploads in an API?

| Approach | When | Notes |
| --- | --- | --- |
| `multipart/form-data` to your server | Small files, simple forms | Stream to storage with `busboy` or `multer` rather than buffering; set size limits |
| Direct upload with an S3 **presigned URL** | Most production cases | The client uploads straight to S3, so your Node servers handle no file bytes. Use `PutObject` presigned URLs or presigned `POST` policies with size and content-type conditions |
| Multipart or resumable upload (S3 multipart, tus protocol) | Large files, flaky networks | Parts upload in parallel and can resume; abort incomplete uploads with a lifecycle rule |

Typical flow: `POST /uploads` returns a presigned URL and an upload ID; the client uploads to S3; S3 emits an event (SNS, SQS or Lambda) when the object lands; a worker validates, virus-scans, and processes it; the API updates the resource status. Validate content type by sniffing the bytes (not only the extension or header), enforce size limits, generate your own object keys, store files outside the web root, and serve them with `Content-Disposition` and a separate domain. See [security](../security/README.md) for upload risks.

### 42. How do you design long-running operations over HTTP?

Do not hold a request open for minutes (gateways time out; API Gateway REST integrations have a 29-second default limit). Use the **asynchronous request-reply** pattern:

1. `POST /reports` validates the input, enqueues work (SQS, Step Functions), and returns `202 Accepted` with `Location: /operations/abc123` and optionally `Retry-After: 5`.
2. The client polls `GET /operations/abc123`, which returns `200` with `{ "status": "running", "progress": 40 }`. When finished it either returns `303 See Other` pointing at the result resource or includes the result link in the body. Failed operations return the error as problem details.
3. Alternatively, the client registers a **webhook** callback, or subscribes by SSE or WebSocket for completion events.

Other design points: make the operation resource durable (store it in DynamoDB or SQL, with a TTL), support cancellation (`DELETE /operations/abc123` or a cancel action), make creation idempotent (question 27), and expire results. Polling with `Retry-After` is the most robust default. Push mechanisms are better for latency but need fallback when the connection drops.

### 43. How do you design webhooks, and how do you sign them?

A webhook is an HTTP callback your system sends to a customer's URL when an event happens. Design points:

- **Delivery semantics**: at-least-once. Include a unique event ID so receivers can deduplicate, and document that ordering is not guaranteed (include a timestamp or sequence number).
- **Fast acknowledgement**: receivers return `2xx` quickly and process asynchronously. Sender uses a short timeout (5 to 10 seconds).
- **Retries** with exponential backoff and jitter for days, then disable and notify. Provide a delivery log, manual redelivery, and a way to fetch missed events (an events API).
- **Signing**: compute an HMAC-SHA256 over the **raw body plus a timestamp** with a per-endpoint secret, and send it in a header (for example `X-Signature: t=...,v1=...`). The receiver recomputes it with a constant-time comparison and rejects old timestamps (for example older than 5 minutes) to stop replay. Support secret rotation by accepting two secrets for a while. Asymmetric signatures (Ed25519, or HTTP Message Signatures, RFC 9421) avoid sharing a secret.
- **Security**: HTTPS only. Protect against SSRF when you call customer-provided URLs (block private and metadata IP ranges, no redirects into internal networks). Allow IP allow-listing or publish your egress IPs.
- Keep payloads small ("thin events" with an ID, then fetch details), or include full data, and version the schema.

Verification, tested:

```js
import { createHmac, timingSafeEqual } from 'node:crypto';

function sign(secret, timestamp, rawBody) {
  return createHmac('sha256', secret).update(`${timestamp}.${rawBody}`).digest('hex');
}

function verify(secret, timestamp, rawBody, signature) {
  const expected = Buffer.from(sign(secret, timestamp, rawBody));
  const given = Buffer.from(signature);
  return (
    expected.length === given.length &&
    timingSafeEqual(expected, given) &&
    Math.abs(Date.now() / 1000 - Number(timestamp)) < 300 // 5-minute tolerance
  );
}
```

In Express you must verify against the raw bytes, so capture them with `express.raw({ type: 'application/json' })` for the webhook route before JSON parsing.

### 44. How do IP addresses, subnets, CIDR and NAT work?

An IPv4 address has 32 bits; **CIDR notation** `10.0.1.0/24` means the first 24 bits are the network prefix, leaving 8 host bits (256 addresses; AWS reserves 5 per subnet, so 251 are usable). Quick math: a `/N` block has `2^(32-N)` addresses: `/16` is 65,536, `/20` is 4,096, `/24` is 256, `/28` is 16 (AWS minimum subnet size). Private ranges (RFC 1918): `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. `127.0.0.0/8` is loopback, `169.254.0.0/16` is link-local (and the EC2 metadata service at `169.254.169.254`). IPv6 uses 128-bit addresses, so address exhaustion and NAT are not needed.

A **subnet** is a slice of the address space. Hosts on the same subnet talk directly; traffic to other subnets goes through a router or gateway. Plan CIDR blocks so VPCs and on-premises networks do not overlap, because overlapping ranges block peering and VPN routing.

**NAT** (Network Address Translation) rewrites addresses so many private hosts share one public IP. Source NAT (SNAT) maps private source IP and port to the public IP and a port. In AWS, instances in private subnets reach the internet through a **NAT gateway** in a public subnet, with inbound connections blocked. NAT gateways have hourly and per-GB charges, so send S3 and DynamoDB traffic through gateway VPC endpoints instead (question 56). A NAT's port table can also be exhausted (about 55,000 concurrent connections per destination IP and port), which shows up as connection timeouts under high fan-out to a single endpoint.

### 45. Which tools help debug HTTP and network problems, and how do you use them?

```bash
# HTTP: verbose request, show headers and timings
curl -v https://api.example.com/health
curl -sS -o /dev/null -w "dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total} code=%{http_code}\n" https://api.example.com/
curl -I https://example.com                       # HEAD request, headers only
curl --http2 -I https://example.com               # force HTTP/2 (use --http3 if curl is built with it)
curl --resolve api.example.com:443:203.0.113.10 https://api.example.com/   # bypass DNS, test one origin
curl -X POST https://api.example.com/orders -H "Content-Type: application/json" -H "Idempotency-Key: abc" -d '{"sku":"x1"}'
curl -H "Origin: https://app.example.com" -H "Access-Control-Request-Method: PUT" -X OPTIONS -i https://api.example.com/orders   # CORS preflight

# DNS
dig +short A example.com
dig example.com ANY +noall +answer        # many servers refuse ANY; query specific types
dig @8.8.8.8 example.com AAAA
dig +trace example.com                     # walk root to authoritative
nslookup example.com                       # available on Windows

# Path and reachability
traceroute example.com                     # tracert on Windows, mtr for continuous
ping -c 4 10.0.1.15
nc -zv db.internal 5432                    # port check
```

```powershell
Test-NetConnection api.example.com -Port 443    # Windows port and route check
Resolve-DnsName example.com -Type A             # Windows DNS lookup
```

```bash
# TLS
openssl s_client -connect example.com:443 -servername example.com -showcerts
openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -dates -subject -issuer

# Host sockets and packets
ss -tanp | head            # Linux sockets (netstat on Windows)
tcpdump -i any -nn port 443 -w capture.pcap   # then open the file in Wireshark
```

**Browser DevTools, Network tab**: the waterfall shows queueing, DNS, initial connection, SSL, request sent, waiting (TTFB) and content download; filter by `Fetch/XHR`; check the Protocol column (`h2`, `h3`); view response headers and cache status ("from disk cache"); preserve log across navigations; throttle the connection; "Copy as cURL" reproduces a request. **Wireshark** decodes captures. For HTTPS, set the `SSLKEYLOGFILE` environment variable (Chrome, Firefox and curl honor it) and load the key log into Wireshark to decrypt traffic from your own client. For Node, `NODE_DEBUG=http,net` and `NODE_EXTRA_CA_CERTS` help; for service-to-service traces use correlation IDs and distributed tracing (OpenTelemetry, AWS X-Ray).

### 46. What are TLS termination and mutual TLS (mTLS)?

**TLS termination** means a component (CDN, load balancer, API gateway, ingress, sidecar) decrypts TLS and forwards plain HTTP, or re-encrypts to the backend. Benefits: central certificate management, offloaded CPU, L7 inspection and routing. Trade-offs: traffic inside the network is plain unless you **re-encrypt** (end-to-end TLS), which compliance regimes such as PCI often require. Use `X-Forwarded-Proto` so the app knows the original scheme and does not create redirect loops. L4 **TLS passthrough** keeps encryption end to end but loses L7 features.

**mTLS** adds client authentication: both sides present certificates. The server validates the client certificate against a trusted CA. Use it for service-to-service trust (service meshes such as Istio or Linkerd rotate short-lived certificates automatically), for B2B APIs and for IoT devices. On AWS: API Gateway custom domains support mTLS with a truststore in S3; ALB supports mTLS in verify and passthrough modes (added in late 2023); NLB can pass through TLS to the backend. Operational costs: certificate issuance, rotation, revocation and debugging handshake failures (`openssl s_client -cert client.pem -key client.key`). mTLS proves who the caller is, but you still need authorization for what they may do.


## Advanced Level

### 47. What are HATEOAS and the Richardson maturity model? What is a realistic opinion on them?

The **Richardson maturity model** grades how "RESTful" an API is:

| Level | Description |
| --- | --- |
| 0 | One endpoint, one method (RPC over HTTP, SOAP style) |
| 1 | Multiple resources with their own URIs |
| 2 | Proper HTTP verbs and status codes |
| 3 | Hypermedia controls (HATEOAS): responses include links and available actions |

**HATEOAS** (Hypermedia as the Engine of Application State) means the client discovers what it can do next from links in responses (`"_links": { "cancel": { "href": "/orders/42/cancellation" } }`), instead of hard-coding URL templates. Formats: HAL, JSON:API, Siren, and `Link` headers (RFC 8288).

Realistic view: almost all production "REST" APIs sit at level 2. Level 3 gives real value for specific cases: pagination links, workflow-driven resources where the available actions depend on state (an order that can be cancelled only before shipping), and long-running operation links. It has weak payoff when the clients are first-party apps built by the same team, which hard-code routes anyway and rely on OpenAPI-generated clients. Teams that adopt full HATEOAS pay in payload size and tooling and rarely see clients that actually follow links. A sensible compromise: use level 2, return links for pagination, created resources and state-dependent actions, and document the contract with OpenAPI. In an interview, say that you know Fielding considers hypermedia a requirement of REST, and that you choose level 2 plus selective links on pragmatic grounds.

### 48. How do REST, GraphQL, gRPC and tRPC compare?

| Aspect | REST/JSON | GraphQL | gRPC | tRPC |
| --- | --- | --- | --- | --- |
| Transport | HTTP/1.1, 2, 3 | Usually HTTP `POST` | HTTP/2 | HTTP (`fetch`), JSON |
| Contract | OpenAPI (optional) | Typed schema (SDL), introspection | Protobuf IDL | TypeScript types shared by the repo |
| Payload | JSON text | JSON | Binary protobuf, compact | JSON |
| Client picks fields | No (use `fields` params) | Yes | No (define messages) | No |
| Caching | Native HTTP caching and CDN | Hard, needs persisted queries or client cache | No HTTP cache; app-level | Via HTTP GET for queries |
| Streaming | SSE, WebSocket | Subscriptions | Native client, server and bidirectional streaming | Subscriptions (SSE or WebSocket) |
| Browser support | Native | Native | Needs gRPC-Web or a proxy | Native |
| Best for | Public APIs, CRUD, broad compatibility | Many client types with different data needs, aggregating services (BFF) | Internal service-to-service, low latency, polyglot, streaming | Full-stack TypeScript monorepos (Next.js, React) |
| Risks | Over- and under-fetching, many round trips | N+1 queries, query cost and depth limits, authorization per field | Debuggability, browser limits, load balancing needs L7 or client-side LB | Couples client and server, TypeScript only, not for public APIs |

Guidance for a MERN lead: REST (with OpenAPI) for public and partner APIs; GraphQL when several clients need flexible reads, often as a gateway over REST and microservices (see [GraphQL](../graphql/README.md)); gRPC between internal services where schema evolution and performance matter; tRPC for an internal TypeScript app where one team owns client and server. Mixing is normal: GraphQL or REST at the edge, gRPC inside. gRPC on AWS needs HTTP/2 end to end, which ALB supports (target group protocol version gRPC) but API Gateway REST APIs do not.

### 49. How do you keep an API backward compatible, and how do you deprecate it?

**Non-breaking (additive) changes**: add optional request fields, add response fields, add new endpoints, add new enum values only if clients are told to tolerate unknown values. **Breaking changes**: remove or rename fields, change types or meanings, make an optional field required, tighten validation, change error codes, change default sort or page size, remove enum values.

Practices:

- **Tolerant reader**: clients ignore unknown fields and unknown enum values. Servers accept unknown request fields or at least document the policy.
- Never repurpose a field. Add a new one and deprecate the old.
- Use contract tests and OpenAPI diff checks (oasdiff) in CI to block accidental breaks. Run consumer-driven contract tests (Pact) for internal consumers.
- Use feature flags and expand-contract migrations for data changes (add, dual write, backfill, switch reads, remove).

**Deprecation process**: announce with a date, give a published support window (6 to 12 months for external clients), emit signals, track who still calls the old version by API key, contact them, then brown out (planned short outages) before the removal date, and finally return `410 Gone`. Signals in responses: the `Deprecation` header (RFC 9745, published 2025; its value is a date as a structured field, for example `Deprecation: @1767225600`), the `Sunset` header (RFC 8594, an HTTP date for removal) and a `Link` header with `rel="deprecation"` or `rel="sunset"` pointing to migration docs. Mark deprecated operations with `deprecated: true` in OpenAPI.

### 50. How do you scale WebSocket servers?

Each WebSocket is a long-lived, stateful TCP connection, which creates problems that stateless HTTP does not have.

- **Connection limits**: a Node.js process can hold tens of thousands of idle connections, bounded by file descriptors (`ulimit -n`), memory per connection and CPU for message fan-out. Measure with a load tool (Artillery, k6) and set a per-instance connection cap.
- **Load balancing**: balance on connect; use an L7 balancer that supports upgrades (ALB does) with a long idle timeout (raise it from the default 60 seconds or send heartbeats more often than that). Because balancing is per connection, autoscale on connection count and handle rebalancing by having clients reconnect after a scale event or deploy (drain with close code `1001` and stagger reconnects with jitter to avoid a reconnect storm).
- **Sticky sessions**: needed only when the protocol has multi-request handshakes. A plain WebSocket does not need stickiness after the upgrade, since the connection itself stays on one server. Socket.IO with long-polling fallback does need it (ALB duration-based stickiness, or disable polling and use `transports: ['websocket']`).
- **Cross-node messaging with a pub/sub backplane**: a user connected to node A must receive a message produced on node B. Each node subscribes to a shared channel (Redis Pub/Sub or Streams, Amazon ElastiCache, NATS, Kafka, or SNS-to-SQS fan-out per node) and forwards to its local sockets. Socket.IO provides adapters (`@socket.io/redis-adapter`). Redis Pub/Sub is at-most-once, so for guaranteed delivery keep the message in a durable store and let the client resume from a last-seen ID.
- **Presence and state**: keep user-to-node mappings in Redis with TTLs, not in process memory. Keep nodes stateless where possible.
- **Heartbeats and reconnect**: ping/pong at an interval below every idle timeout in the path (client, CDN, load balancer, NAT). Clients reconnect with exponential backoff and jitter, and resume from the last event ID.
- **Managed options**: API Gateway WebSocket APIs (the server side is Lambda per message, with connection IDs in DynamoDB, limited by a 2-hour connection duration and 10-minute idle timeout), AWS IoT Core, AppSync subscriptions, or third parties (Ably, Pusher). They trade control and cost for less operational work.
- **Security and abuse**: authenticate on upgrade, rate limit per connection, cap message size and subscription count, and monitor open connection counts.

### 51. What are Socket.IO and WebRTC, and how do they relate to WebSockets?

**Socket.IO** is a library with its own protocol on top of WebSocket (with an HTTP long-polling fallback). It adds named events, acknowledgements, rooms and namespaces, automatic reconnection, heartbeats, binary support and a Redis adapter for multi-node broadcast. A Socket.IO client cannot talk to a plain WebSocket server and the other way around. Choose it for speed of development in chat or notification features; choose plain `ws` when you want a thin, standard protocol, interoperability with non-JS clients or lower overhead. Socket.IO's recovery of missed events after short disconnects is a feature to know, but it is not a durable queue.

**WebRTC** provides browser-to-browser real-time audio, video and arbitrary data with low latency. Pieces: **signaling** (your own channel, often WebSocket, to exchange SDP offers and answers and ICE candidates), **ICE** to find a path, **STUN** to discover public addresses, **TURN** to relay when direct connectivity fails behind strict NATs (costly, since it relays traffic), and encrypted transport (DTLS-SRTP, SCTP data channels over UDP). Peer-to-peer mesh does not scale beyond a handful of participants; larger calls use an **SFU** (Selective Forwarding Unit such as LiveKit, mediasoup, or Amazon Chime SDK). Use WebRTC for calls and screen sharing, not for general server push.

### 52. How do TCP flow control and congestion control work?

**Flow control** protects the receiver. Each side advertises a **receive window** (`rwnd`), the number of bytes it can buffer. The sender may have at most that many unacknowledged bytes in flight. If the window hits zero, the sender pauses. Window scaling (RFC 7323) allows windows beyond 64 KB, needed on high-latency links.

**Congestion control** protects the network. The sender keeps a **congestion window** (`cwnd`) and sends `min(cwnd, rwnd)` bytes at a time:

- **Slow start**: `cwnd` starts small (typically 10 segments, RFC 6928) and roughly doubles each RTT until a threshold or loss.
- **Congestion avoidance**: grows linearly after the threshold.
- **Loss reaction**: on triple duplicate ACKs, fast retransmit and fast recovery cut `cwnd` (multiplicatively in Reno and CUBIC); on a timeout it drops to the minimum. Newer algorithms such as BBR estimate bandwidth and RTT instead of reacting to loss only.

Consequences for web developers: a new connection starts slowly, so short responses never reach full speed, which is a reason to reuse connections and keep initial responses small (the first ~14 KB fits the initial window). Throughput is limited to about `window / RTT`, so long-distance links need large windows. Packet loss hurts TCP badly (head-of-line blocking in HTTP/2), which QUIC mitigates with per-stream recovery. Nagle's algorithm and delayed ACKs can add up to ~40 ms to small writes; Node sets `TCP_NODELAY` by default for HTTP.

### 53. How does DNS-based load balancing work, and what are Route 53 routing policies?

DNS load balancing returns different answers to spread or steer traffic: multiple A records (round robin), weighted records, or answers based on location or health. Limits: clients and resolvers cache answers for the TTL, some ignore TTLs, there is no knowledge of real load, and a failed target keeps receiving traffic until caches expire. So it is coarse. It suits multi-region or multi-endpoint steering, with L4 or L7 balancers doing fine-grained balancing inside each region.

Route 53 routing policies:

| Policy | Use |
| --- | --- |
| Simple | One record, or multiple values returned in random order |
| Weighted | Percentage split: canary releases, blue/green, migrations |
| Latency-based | Send users to the region with the lowest measured latency |
| Failover | Active-passive; the secondary answers when a health check on the primary fails |
| Geolocation | Route by user country or state (compliance, language) |
| Geoproximity | Route by distance with an adjustable bias (needs Traffic Flow) |
| IP-based | Route by client CIDR ranges |
| Multivalue answer | Up to 8 healthy records returned, with health checks |

Also: **Alias records** point the zone apex at ALB, CloudFront, API Gateway or S3 at no query charge, and they follow target IP changes. Health checks can monitor endpoints, other health checks or CloudWatch alarms. Keep TTLs low (60 seconds or less) on records used for failover, and remember that DNS failover is only as fast as client caching allows. For fast global failover with static IPs, AWS Global Accelerator uses anycast and health checks without DNS caching delays. Use private hosted zones for internal names within VPCs.

### 54. How do circuit breakers, bulkheads and load shedding protect a system at the network layer?

Retries and timeouts alone can turn a slow dependency into an outage: threads and sockets pile up waiting, retries add load, and the failure cascades.

- **Circuit breaker**: tracks failures to a dependency. **Closed**: calls pass through. **Open**: after the failure rate or slow-call rate passes a threshold, calls fail immediately (or return a fallback) without touching the dependency. **Half-open**: after a cool-down, a few trial calls decide whether to close again. In Node, libraries include `opossum`; in Java (your earlier stack) it was Resilience4j (Hystrix is retired). Service meshes and Envoy implement it as **outlier detection** and connection limits at the proxy.
- **Bulkhead**: isolate resource pools per dependency (separate connection pools, concurrency limits, queues), so one slow service cannot consume all capacity.
- **Timeouts and deadlines** on every call, with retry budgets and jitter (question 35).
- **Load shedding**: when overloaded, reject early with `503` and `Retry-After` rather than queue indefinitely. Prioritize critical traffic, and use a bounded queue. In Node, watch event loop lag (`monitorEventLoopDelay`) as a signal.
- **Backpressure and graceful degradation**: serve cached or partial data, disable non-essential features, and use feature flags to cut load.
- **Health checks**: separate liveness (process is alive) from readiness (can serve traffic, dependencies reachable). Do not make readiness depend on every downstream service, or one outage drains your whole fleet.
- On AWS, ALB slow start mode, target group deregistration delay, and connection draining help during deploys and scale events.

Test these with fault injection (AWS Fault Injection Service, Toxiproxy) before an incident does it for you.

### 55. How do you design a VPC? Explain public and private subnets, and security groups versus NACLs.

A **VPC** is a logically isolated network in a region with a CIDR block (for example `10.0.0.0/16`). It is divided into **subnets**, each in one Availability Zone. Typical layout across at least two or three AZs:

- **Public subnets**: route table has `0.0.0.0/0` to an **internet gateway**. Hold load balancers, NAT gateways and bastion alternatives. Instances need a public or Elastic IP to be reachable.
- **Private subnets**: no direct route from the internet. Hold application servers, ECS and EKS nodes, Lambda in VPC. Outbound access goes through a **NAT gateway** (one per AZ for resilience) or VPC endpoints.
- **Isolated (data) subnets**: no internet route in either direction. Hold RDS, SQL Server and ElastiCache.

Connectivity options: VPC peering (non-transitive, no overlapping CIDRs), **Transit Gateway** (hub and spoke), Site-to-Site VPN and Direct Connect for on-premises, and PrivateLink for service access (question 56).

| Feature | Security group | Network ACL |
| --- | --- | --- |
| Level | Network interface (instance, ENI, ALB, Lambda ENI) | Subnet |
| State | **Stateful**: return traffic is allowed automatically | **Stateless**: allow rules needed both ways (including ephemeral ports 1024-65535) |
| Rules | Allow only | Allow and deny, evaluated in numeric order |
| Default | Deny inbound, allow outbound | Default NACL allows all |
| Reference other groups | Yes (`sg-app` allows from `sg-alb`) | No, CIDR only |

Practice: do most access control with security groups chained by reference (internet to ALB SG on 443, ALB SG to app SG on 3000, app SG to DB SG on 1433 or 5432). Use NACLs as a coarse extra layer, for example to block a hostile CIDR. For Lambda that needs a VPC (to reach SQL Server or RDS), place it in private subnets and remember it then needs a NAT gateway or endpoints to reach other AWS services. Enable VPC Flow Logs to diagnose rejected traffic.

### 56. What are VPC endpoints and PrivateLink, and when do you use them?

Without endpoints, private instances reach AWS services (S3, DynamoDB, SQS, SNS, Secrets Manager) over a NAT gateway and the public service endpoints. That costs money per GB and sends traffic through the internet gateway path (still on the AWS network, but it needs an egress path).

- **Gateway endpoints** support only **S3 and DynamoDB**. They are free, added as a route in route tables, and controlled by endpoint policies. Use them by default for these two services.
- **Interface endpoints** (powered by **AWS PrivateLink**) create ENIs with private IPs in your subnets for most other AWS services (SQS, SNS, Secrets Manager, ECR, STS, CloudWatch Logs, API Gateway private APIs, and so on). They cost hourly per AZ plus per GB, use security groups, and can enable private DNS so the standard service hostname resolves to the private IP.
- **PrivateLink for your own services**: expose a service behind an **NLB** (or a Gateway Load Balancer) to other VPCs or AWS accounts without peering or overlapping CIDR concerns. Consumers create an interface endpoint to it. Traffic is one-directional (consumer to provider) and never touches the internet. This is the usual way to offer a SaaS to customers or to share services across accounts in a multi-account setup.

Benefits: security (no public IPs or internet path, endpoint policies and `aws:SourceVpce` conditions in IAM and bucket policies), lower NAT cost, and compliance. Pitfalls: interface endpoints per AZ add cost at scale (consolidate in a shared-services VPC with Route 53 Resolver rules if needed), private DNS conflicts, and forgetting that a Lambda in a VPC has no internet without NAT or endpoints.

### 57. How do you choose between ALB, NLB and API Gateway?

| Aspect | ALB (Application Load Balancer) | NLB (Network Load Balancer) | API Gateway (REST / HTTP API) |
| --- | --- | --- | --- |
| Layer | L7 | L4 (TCP, UDP, TLS) | L7, managed API front door |
| Routing | Host, path, header, query, method rules | Port and protocol | Routes, stages, resources |
| Targets | EC2, ECS, IP, Lambda | EC2, ECS, IP, ALB | Lambda, HTTP backends, AWS services, VPC links |
| Auth | OIDC and Cognito actions, mTLS | None at L4 (TLS only) | IAM, Cognito, Lambda authorizers, JWT (HTTP API), API keys, usage plans |
| WebSocket | Yes | Yes (TCP) | WebSocket APIs (separate product) |
| Throttling and quotas | No | No | Yes |
| Client IP | `X-Forwarded-For` | Preserved for instance targets | In request context |
| Latency and cost model | Hourly plus LCUs; low latency | Very high throughput, static IPs, lowest latency | Per request; adds latency; payload limit 10 MB; timeout 29 s default |
| Best for | Web apps and microservices on containers or EC2 | Non-HTTP protocols, extreme throughput, static IP or PrivateLink | Serverless APIs, public API products needing keys, throttling, caching, request validation |

Decision guide: containers or EC2 serving HTTP with path routing leads to ALB. Static IPs for allow-listing, UDP, or a PrivateLink provider leads to NLB (or NLB in front of ALB). Lambda-backed APIs with per-client quotas and managed auth leads to API Gateway: use the cheaper, faster **HTTP API** unless you need REST API features (usage plans and API keys, request validation, WAF integration, caching, private endpoints). ALB can invoke Lambda directly too, and for high steady traffic it is often cheaper than API Gateway per request. Put CloudFront in front for caching, WAF and edge TLS. Cross-check limits in current AWS documentation, because quotas change.

### 58. How does CloudFront fit into an AWS architecture?

CloudFront is AWS's CDN with 600+ edge locations (check current counts). A **distribution** has **origins** (S3, ALB, API Gateway, custom HTTP servers, MediaPackage) and **behaviors** (path patterns mapped to an origin and a cache policy).

Key features and decisions:

- **Cache, origin request and response headers policies** replace legacy cache settings. Keep the cache key small and forward only needed headers and cookies to the origin.
- **S3 origin with Origin Access Control (OAC)** keeps buckets private. For ALB or custom origins, restrict access with a secret header, the CloudFront managed prefix list in the security group, or VPC origins (private ALB access without public exposure).
- **Edge compute**: CloudFront Functions (cheap, sub-millisecond JavaScript for URL rewrites, header manipulation and simple auth) and Lambda@Edge (heavier logic, more runtime options).
- **Security**: free managed TLS via ACM (certificates for CloudFront must be in `us-east-1`), AWS WAF, signed URLs and cookies for private content, geo restrictions, field-level encryption, and Shield Standard against DDoS.
- **Performance**: HTTP/2 and HTTP/3, Brotli and gzip compression, origin shield, persistent connections to origin, and response streaming. Using CloudFront even for uncacheable APIs can cut latency because users connect to a nearby edge and the edge reuses warm connections to the origin over the AWS backbone.
- **Operations**: invalidations, custom error pages, continuous deployment (staging distribution) for safe changes, and standard or real-time logs.
- **Pitfalls**: caching `Set-Cookie` or personalized responses, forwarding `Host` or all headers (destroys hit rate), CORS headers missing from cached responses (use `Vary: Origin` or the CORS policies), and origin timeouts (response timeout default 30 seconds, adjustable).

### 59. An API behind an ALB returns intermittent 502 and 504 errors. How do you troubleshoot?

Start from what each code means at the load balancer, then correlate layers.

- **504 Gateway Timeout**: the ALB connected but did not get a response within the idle timeout (60 seconds by default), or the connection to the target timed out. Check slow queries, blocked event loop, an overloaded target, and a mismatch between ALB idle timeout and downstream timeouts. Look at `target_processing_time` and `elb_status_code` in ALB access logs, and CloudWatch metrics `TargetResponseTime`, `HTTPCode_ELB_504_Count`.
- **502 Bad Gateway**: the target sent an invalid response or closed the connection early. Common causes: the app crashed or was OOM-killed (check restarts, container exit codes), the **keep-alive timeout of the app is shorter than the ALB idle timeout** so the ALB reuses a connection the app already closed (fix: in Node set `server.keepAliveTimeout` above 60 s, such as 65 s, and `server.headersTimeout` above that), a protocol mismatch (HTTP vs HTTPS target), response headers too large, or a deploy that terminated instances without draining.
- **503**: no healthy targets, or the target group is empty. Check health check path, port, security group rules between ALB and targets, and the success codes.
- **Correlate**: use `X-Amzn-Trace-Id` from the response, ALB access logs (in S3) with `request_processing_time`, `target_processing_time`, `response_processing_time` and `target_status_code` (a `-` means the target never answered), and application logs with request IDs.
- **Reproduce and measure**: `curl -w` timing breakdown (question 45), load test, and look at event loop lag, GC pauses, connection pool saturation and database latency. Check NAT gateway `ErrorPortAllocation` and security group connection tracking limits when calls to external hosts fail.
- **Fix and prevent**: align timeouts (client greater than ALB greater than app greater than dependencies in the right order), configure deregistration delay and graceful shutdown (stop accepting, finish in-flight requests, then exit on `SIGTERM`), add readiness checks, set alarms on 5xx rate and target response time, and add retries only for idempotent requests (question 35).
