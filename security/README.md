# Application Security Interview Questions and Answers

Application security questions for backend and full-stack developers, with short Node.js examples. Code marked **Vulnerable** is intentionally insecure and must not be copied. References: OWASP Top 10:2025, OWASP API Security Top 10:2023, OWASP ASVS 5.0, NIST SP 800-63B, and the relevant RFCs.

This guide is the canonical place for security concepts. Framework and database guides link here: [SQL](../sql/README.md), [Node.js](../node/README.md), [Express](../express/README.md), [GraphQL](../graphql/README.md), [Next.js](../next/README.md), [AWS](../aws/README.md), [MongoDB](../mongodb/README.md), [PostgreSQL](../postgresql/README.md).

## Table of Contents

- [Fundamentals](#fundamentals)
  - [1. What are the core security principles?](#1-what-are-the-core-security-principles)
  - [2. What is the current OWASP Top 10 and how is it numbered?](#2-what-is-the-current-owasp-top-10-and-how-is-it-numbered)
  - [3. What are OWASP ASVS and the OWASP API Security Top 10?](#3-what-are-owasp-asvs-and-the-owasp-api-security-top-10)
  - [4. What is threat modeling and what is STRIDE?](#4-what-is-threat-modeling-and-what-is-stride)
  - [5. What is the difference between encoding, encryption and hashing?](#5-what-is-the-difference-between-encoding-encryption-and-hashing)
  - [6. What is the difference between authentication and authorization?](#6-what-is-the-difference-between-authentication-and-authorization)
- [Web Security](#web-security)
  - [7. What is Cross-Site Scripting (XSS) and how do you prevent it?](#7-what-is-cross-site-scripting-xss-and-how-do-you-prevent-it)
  - [8. What is Content Security Policy (CSP) and what are Trusted Types?](#8-what-is-content-security-policy-csp-and-what-are-trusted-types)
  - [9. What is CSRF and how do you prevent it?](#9-what-is-csrf-and-how-do-you-prevent-it)
  - [10. What is CORS and what are common misconfigurations?](#10-what-is-cors-and-what-are-common-misconfigurations)
  - [11. What is clickjacking and how do you prevent it?](#11-what-is-clickjacking-and-how-do-you-prevent-it)
  - [12. What is an open redirect and why does it matter?](#12-what-is-an-open-redirect-and-why-does-it-matter)
  - [13. Which cookie flags should session cookies use?](#13-which-cookie-flags-should-session-cookies-use)
  - [14. What is Subresource Integrity (SRI)?](#14-what-is-subresource-integrity-sri)
  - [15. Which security headers should a web application send?](#15-which-security-headers-should-a-web-application-send)
  - [16. How do you secure file uploads?](#16-how-do-you-secure-file-uploads)
  - [17. What is prototype pollution?](#17-what-is-prototype-pollution)
  - [18. What is ReDoS and how do you avoid it?](#18-what-is-redos-and-how-do-you-avoid-it)
  - [19. What is XXE?](#19-what-is-xxe)
  - [20. What is insecure deserialization?](#20-what-is-insecure-deserialization)
  - [21. What is SQL injection and how do you prevent it?](#21-what-is-sql-injection-and-how-do-you-prevent-it)
- [Authentication and Session Management](#authentication-and-session-management)
  - [22. How do you store passwords securely?](#22-how-do-you-store-passwords-securely)
  - [23. What does NIST say about password policy?](#23-what-does-nist-say-about-password-policy)
  - [24. How should sessions be managed securely?](#24-how-should-sessions-be-managed-securely)
  - [25. What are MFA, passkeys and WebAuthn?](#25-what-are-mfa-passkeys-and-webauthn)
  - [26. How do you prevent brute force and credential stuffing?](#26-how-do-you-prevent-brute-force-and-credential-stuffing)
  - [27. What is Single Sign-On (SSO)?](#27-what-is-single-sign-on-sso)
  - [28. How do OAuth 2.0 / 2.1, OIDC and PKCE work?](#28-how-do-oauth-20--21-oidc-and-pkce-work)
  - [29. What are common JWT pitfalls?](#29-what-are-common-jwt-pitfalls)
  - [30. Where should tokens be stored in a browser app?](#30-where-should-tokens-be-stored-in-a-browser-app)
- [API Security](#api-security)
  - [31. How do you secure an API?](#31-how-do-you-secure-an-api)
  - [32. What are BOLA and IDOR, and how do you prevent them?](#32-what-are-bola-and-idor-and-how-do-you-prevent-them)
  - [33. What is the difference between RBAC and ABAC?](#33-what-is-the-difference-between-rbac-and-abac)
  - [34. What is SSRF and how do you defend against it?](#34-what-is-ssrf-and-how-do-you-defend-against-it)
  - [35. What are mass assignment and excessive data exposure?](#35-what-are-mass-assignment-and-excessive-data-exposure)
  - [36. How should API keys be used?](#36-how-should-api-keys-be-used)
- [Cryptography and Transport](#cryptography-and-transport)
  - [37. What is the difference between symmetric and asymmetric encryption?](#37-what-is-the-difference-between-symmetric-and-asymmetric-encryption)
  - [38. How does HTTPS work, and what changed in TLS 1.3?](#38-how-does-https-work-and-what-changed-in-tls-13)
  - [39. What are digital signatures, HMAC, and secure randomness?](#39-what-are-digital-signatures-hmac-and-secure-randomness)
  - [40. How should secrets and keys be managed?](#40-how-should-secrets-and-keys-be-managed)
- [Infrastructure](#infrastructure)
  - [41. How do you secure containers?](#41-how-do-you-secure-containers)
  - [42. How do you secure cloud environments?](#42-how-do-you-secure-cloud-environments)
  - [43. What is zero trust?](#43-what-is-zero-trust)
  - [44. What should be logged and monitored?](#44-what-should-be-logged-and-monitored)
- [Process](#process)
  - [45. How do you secure the software supply chain?](#45-how-do-you-secure-the-software-supply-chain)
  - [46. How do you protect secrets and pipelines in CI/CD?](#46-how-do-you-protect-secrets-and-pipelines-in-cicd)
  - [47. What is a secure SDLC?](#47-what-is-a-secure-sdlc)
  - [48. What are the basics of incident response?](#48-what-are-the-basics-of-incident-response)

---

## Fundamentals

### 1. What are the core security principles?

- **Confidentiality, Integrity, Availability (CIA):** only authorized parties read data, data is not altered undetected, and systems stay usable.
- **Least privilege:** give each user, service and token only the access it needs.
- **Defense in depth:** layer controls so one failure is not fatal.
- **Fail securely:** on error, deny access instead of allowing it.
- **Secure by default and complete mediation:** check authorization on every request, on the server.
- **Never trust client input:** validate at every trust boundary.

Hiding implementation details ("security through obscurity") may add friction, but it is never a control on its own. Assume attackers know your design.

### 2. What is the current OWASP Top 10 and how is it numbered?

The current edition is **OWASP Top 10:2025**. It is an awareness document, not a standard or a checklist.

| ID | Category |
| --- | --- |
| A01:2025 | Broken Access Control (now includes SSRF) |
| A02:2025 | Security Misconfiguration |
| A03:2025 | Software Supply Chain Failures (new) |
| A04:2025 | Cryptographic Failures |
| A05:2025 | Injection (includes XSS and SQL injection) |
| A06:2025 | Insecure Design |
| A07:2025 | Authentication Failures |
| A08:2025 | Software or Data Integrity Failures |
| A09:2025 | Security Logging and Alerting Failures |
| A10:2025 | Mishandling of Exceptional Conditions (new) |

Older answers that cite "A7: Cross-Site Scripting" or "A8: Insecure Deserialization" refer to the 2017 list. Always state the year.

### 3. What are OWASP ASVS and the OWASP API Security Top 10?

- **ASVS (Application Security Verification Standard)** is a testable list of security requirements, organized by chapter and three verification levels. Version 5.0 is the current major version. Use it as a requirements source and for security reviews.
- **OWASP API Security Top 10:2023** is the current API list:

| ID | Risk |
| --- | --- |
| API1 | Broken Object Level Authorization |
| API2 | Broken Authentication |
| API3 | Broken Object Property Level Authorization |
| API4 | Unrestricted Resource Consumption |
| API5 | Broken Function Level Authorization |
| API6 | Unrestricted Access to Sensitive Business Flows |
| API7 | Server Side Request Forgery |
| API8 | Security Misconfiguration |
| API9 | Improper Inventory Management |
| API10 | Unsafe Consumption of APIs |

### 4. What is threat modeling and what is STRIDE?

Threat modeling finds and ranks design-level threats before code is written. A common process: draw a data flow diagram with trust boundaries, enumerate threats, decide mitigations, then verify them.

STRIDE categories:

| Threat | Violates | Typical mitigation |
| --- | --- | --- |
| Spoofing | Authentication | MFA, signed tokens, mTLS |
| Tampering | Integrity | Signatures, HMAC, input validation |
| Repudiation | Non-repudiation | Audit logs, signed records |
| Information disclosure | Confidentiality | Encryption, access control |
| Denial of service | Availability | Rate limits, quotas, autoscaling |
| Elevation of privilege | Authorization | Least privilege, server-side checks |

Other methods: PASTA, LINDDUN (privacy), and attack trees. Update the model when the architecture changes.

### 5. What is the difference between encoding, encryption and hashing?

| | Purpose | Reversible | Key |
| --- | --- | --- | --- |
| Encoding (Base64, URL) | Data representation | Yes, by anyone | No |
| Encryption (AES-GCM) | Confidentiality | Yes, with the key | Yes |
| Hashing (SHA-256) | Integrity fingerprint | No | No |
| Password hashing (Argon2id) | Password storage | No, deliberately slow | Salt only |
| MAC (HMAC-SHA-256) | Integrity and authenticity | No | Yes |

Base64 is not protection. A fast hash such as SHA-256 is not suitable for passwords (see question 22).

### 6. What is the difference between authentication and authorization?

- **Authentication (authn)** proves who the caller is.
- **Authorization (authz)** decides what that caller may do.

Most real breaches (A01, API1, API5) are authorization failures: the user is correctly identified but the server never checks whether they may touch the resource. Enforce authorization on the server for every request and every object.

---

## Web Security

### 7. What is Cross-Site Scripting (XSS) and how do you prevent it?

XSS lets an attacker run JavaScript in a victim's origin. Types: **reflected**, **stored**, and **DOM-based**.

Prevention, in order of importance:

1. Context-aware output encoding (HTML body, attribute, JS, URL, CSS each need different encoding). Use a templating engine that auto-escapes.
2. Avoid dangerous sinks: `innerHTML`, `document.write`, `eval`, `dangerouslySetInnerHTML`, `javascript:` URLs.
3. If HTML must be rendered, sanitize with an allow-list sanitizer such as DOMPurify.
4. Add a strict CSP and Trusted Types as defense in depth (question 8).
5. Set `HttpOnly` on session cookies to limit what injected script can steal.

```js
// Vulnerable: attacker-controlled data is parsed as HTML
el.innerHTML = comment.text;

// Secure: treated as text
el.textContent = comment.text;

// Secure: when HTML is required, sanitize first
import DOMPurify from 'dompurify';
el.innerHTML = DOMPurify.sanitize(comment.html);
```

Input validation helps but is not an XSS defense; output encoding is. The `X-XSS-Protection` header is obsolete and should not be used.

### 8. What is Content Security Policy (CSP) and what are Trusted Types?

CSP is a response header that restricts where scripts and other resources may load from, limiting XSS impact. Prefer a **nonce- or hash-based strict CSP** over host allow-lists, which are often bypassable.

```js
import crypto from 'node:crypto';

app.use((req, res, next) => {
  const nonce = crypto.randomBytes(16).toString('base64');
  res.locals.nonce = nonce;
  res.setHeader(
    'Content-Security-Policy',
    [
      `script-src 'nonce-${nonce}' 'strict-dynamic'`,
      "object-src 'none'",
      "base-uri 'none'",
      "frame-ancestors 'none'",
      "require-trusted-types-for 'script'",
    ].join('; ')
  );
  next();
});
```

- Generate a fresh nonce per response. A static nonce is useless.
- Avoid `'unsafe-inline'` and `'unsafe-eval'` for scripts.
- **Trusted Types** (`require-trusted-types-for 'script'`) forces DOM sinks such as `innerHTML` to receive vetted objects from a policy, which removes most DOM XSS. Browser support is not universal, so treat it as hardening.
- Roll out with `Content-Security-Policy-Report-Only` first.

### 9. What is CSRF and how do you prevent it?

Cross-Site Request Forgery makes a victim's browser send an authenticated, state-changing request to your site, because the browser attaches cookies automatically.

Defenses:

1. **`SameSite` cookies.** `Lax` is the browser default and blocks cookies on cross-site POSTs. `Strict` is stronger. SameSite is defense in depth, not a complete fix (same-site subdomains and top-level GET navigations remain).
2. **Anti-CSRF tokens** (synchronizer token, or signed double-submit) for cookie-authenticated state-changing requests.
3. Verify `Origin` / `Sec-Fetch-Site` headers on state-changing requests.
4. Never change state on `GET`.
5. APIs that use `Authorization: Bearer` headers (not cookies) are not CSRF-prone, because the browser does not attach the header automatically.

```js
// Vulnerable: state change on GET, cookie-authenticated
app.get('/transfer', requireSession, (req, res) => transfer(req.query));

// Secure: POST plus Origin check (token check omitted for brevity)
app.post('/transfer', requireSession, (req, res) => {
  if (req.get('Origin') !== 'https://app.example.com') return res.sendStatus(403);
  transfer(req.body);
  res.sendStatus(204);
});
```

### 10. What is CORS and what are common misconfigurations?

CORS relaxes the browser's same-origin policy so a page from one origin can read responses from another. It is enforced by the browser only. It does not protect your server from non-browser clients, and it does not stop CSRF (simple requests are still sent).

Misconfigurations:

- Reflecting the request `Origin` header back with `Access-Control-Allow-Credentials: true`.
- `Access-Control-Allow-Origin: *` on endpoints that return private data. The wildcard cannot be combined with credentials.
- Weak origin matching such as `endsWith('example.com')`, which also matches `evilexample.com`.
- Allowing `null` origin.

```js
// Vulnerable: any origin may read authenticated responses
app.use((req, res, next) => {
  res.set('Access-Control-Allow-Origin', req.get('Origin'));
  res.set('Access-Control-Allow-Credentials', 'true');
  next();
});

// Secure: exact allow-list
const allowed = new Set(['https://app.example.com']);
app.use((req, res, next) => {
  const origin = req.get('Origin');
  if (allowed.has(origin)) {
    res.set('Access-Control-Allow-Origin', origin);
    res.set('Access-Control-Allow-Credentials', 'true');
    res.vary('Origin');
  }
  next();
});
```

### 11. What is clickjacking and how do you prevent it?

An attacker frames your page in a transparent iframe and tricks the user into clicking hidden controls. Prevent it by forbidding framing:

```http
Content-Security-Policy: frame-ancestors 'none'
X-Frame-Options: DENY
```

`frame-ancestors` is the modern control. `X-Frame-Options` is kept for old browsers. Use `frame-ancestors 'self'` or a specific origin list if you must allow framing. Frame-busting JavaScript is unreliable.

### 12. What is an open redirect and why does it matter?

An open redirect sends users to an attacker-chosen URL through your trusted domain. It enables phishing and can leak OAuth codes or tokens when it is chained with a redirect flow.

```js
// Vulnerable: redirects anywhere, including https://evil.example
app.get('/login/done', (req, res) => res.redirect(req.query.next));

// Secure: allow only same-site relative paths
app.get('/login/done', (req, res) => {
  const next = String(req.query.next ?? '/');
  const safe = next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\');
  res.redirect(safe ? next : '/');
});
```

Better: map short identifiers to destinations, or compare the parsed hostname against an allow-list. For OAuth, require exact-match `redirect_uri` registration.

### 13. Which cookie flags should session cookies use?

| Attribute | Effect |
| --- | --- |
| `Secure` | Sent over HTTPS only |
| `HttpOnly` | Not readable from JavaScript |
| `SameSite=Lax` or `Strict` | Limits cross-site sending (CSRF defense in depth) |
| `__Host-` name prefix | Requires `Secure`, `Path=/`, no `Domain`, so subdomains cannot overwrite it |
| `Max-Age` / `Expires` | Bound the lifetime |

```js
res.cookie('__Host-sid', sessionId, {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
  path: '/',
  maxAge: 30 * 60 * 1000,
});
```

### 14. What is Subresource Integrity (SRI)?

SRI lets the browser verify that a script or stylesheet loaded from a CDN matches an expected hash, so a compromised CDN cannot silently change it.

```html
<script
  src="https://cdn.example.com/lib.min.js"
  integrity="sha384-BASE64_HASH_OF_THE_FILE"
  crossorigin="anonymous"></script>
```

Pin exact versions (the hash changes when the file changes). Self-hosting dependencies avoids the problem. SRI does not help with scripts that are meant to change, such as third-party tag managers.

### 15. Which security headers should a web application send?

| Header | Value / purpose |
| --- | --- |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` (add `preload` only after reading the preload requirements). Forces HTTPS. |
| `Content-Security-Policy` | Restricts resource loading (question 8) |
| `X-Content-Type-Options` | `nosniff`, stops MIME sniffing |
| `Referrer-Policy` | `strict-origin-when-cross-origin` or stricter |
| `Permissions-Policy` | Disables unused browser features |
| `Cross-Origin-Opener-Policy` | `same-origin`, isolates the browsing context |
| `frame-ancestors` (CSP) | Clickjacking defense |

```js
import helmet from 'helmet';
app.use(helmet()); // sensible defaults; tune the CSP for your app
app.disable('x-powered-by');
```

HSTS only takes effect after the first HTTPS response, so redirect HTTP to HTTPS and consider preloading. Do not set HSTS on a domain until every subdomain you include supports HTTPS.

### 16. How do you secure file uploads?

Uploads can deliver malware, web shells, XSS (SVG, HTML) and denial of service.

- Enforce size limits and a request-count limit.
- Allow-list extensions **and** verify content by magic bytes. The client `Content-Type` is attacker-controlled.
- Generate the stored file name yourself. Never use the client name, which can contain `../`.
- Store outside the web root, or in object storage with a separate, cookie-less domain.
- Serve with `Content-Disposition: attachment` and `X-Content-Type-Options: nosniff`.
- Scan with antivirus where appropriate. Re-encode images to strip payloads and metadata.
- Never execute or `require` uploaded files.

```js
import path from 'node:path';
import crypto from 'node:crypto';

// Vulnerable: path traversal and executable name
const bad = path.join('/var/www/uploads', req.file.originalname);

// Secure: server-generated name, fixed directory, extension from allow-list
const ext = { 'image/png': '.png', 'image/jpeg': '.jpg' }[detectedMime];
if (!ext) throw new Error('Unsupported type');
const good = path.join('/srv/uploads', crypto.randomUUID() + ext);
```

### 17. What is prototype pollution?

In JavaScript, attacker-controlled keys such as `__proto__`, `constructor` or `prototype` can modify `Object.prototype` during unsafe merges or deep assignments. Every object then inherits the polluted property, which can bypass authorization checks (`user.isAdmin`) or reach code execution through gadgets. Typical entry points are recursive merges, `lodash.set`-style path setters and query-string parsers.

```js
// Vulnerable: recursive merge copies "__proto__"
function merge(target, src) {
  for (const key in src) {
    if (typeof src[key] === 'object' && src[key] !== null) {
      target[key] = merge(target[key] ?? {}, src[key]);
    } else {
      target[key] = src[key];
    }
  }
  return target;
}
merge({}, JSON.parse('{"__proto__":{"isAdmin":true}}'));
({}).isAdmin; // true

// Secure: block dangerous keys and use prototype-less objects
const BLOCKED = new Set(['__proto__', 'constructor', 'prototype']);
function safeMerge(target, src) {
  for (const key of Object.keys(src)) {
    if (BLOCKED.has(key)) continue;
    if (typeof src[key] === 'object' && src[key] !== null) {
      target[key] = safeMerge(target[key] ?? Object.create(null), src[key]);
    } else {
      target[key] = src[key];
    }
  }
  return target;
}
```

Other defenses: validate input with a schema, use `Map` for key-value data, `Object.hasOwn` for checks, `Object.freeze(Object.prototype)` in hardened environments, and run Node with `--disable-proto=delete`. Keep libraries such as lodash up to date.

### 18. What is ReDoS and how do you avoid it?

Regular Expression Denial of Service happens when a regex with nested or overlapping quantifiers backtracks exponentially on crafted input. Because Node.js runs JavaScript on one thread, one slow match blocks every request.

```js
// Vulnerable: nested quantifier, catastrophic on "aaaaaaaaaaaaaaaaaaaaaaaa!"
const bad = /^(a+)+$/;

// Secure: unambiguous pattern, plus an input length cap
const good = /^a+$/;
if (input.length > 256 || !good.test(input)) throw new Error('Invalid');
```

Defenses: cap input length before matching, avoid nested quantifiers and overlapping alternations, prefer parsers or validators over hand-written regexes, test patterns with a tool such as `safe-regex` or `recheck`, and consider a linear-time engine such as RE2 (`re2` package) for untrusted input. If you must run untrusted patterns, do it in a worker with a timeout. `vm` timeouts are not a reliable protection.

### 19. What is XXE?

XML External Entity injection occurs when an XML parser resolves entities declared in attacker-supplied XML, which can read local files, trigger SSRF, or exhaust memory ("billion laughs").

```xml
<!-- Vulnerable payload -->
<!DOCTYPE foo [<!ENTITY xxe SYSTEM "file:///etc/passwd">]>
<user>&xxe;</user>
```

Prevention: disable DTDs and external entities in the parser (most modern libraries do by default, but check), prefer JSON, keep parsers updated, and validate against a schema. In Node, avoid libraries that enable entity expansion for untrusted input. For SAML, use a maintained library, because XML signature handling has a long history of bypasses.

### 20. What is insecure deserialization?

Deserializing untrusted data into objects can trigger code execution, privilege escalation or denial of service. It is the main risk in Java native serialization, Python `pickle`, PHP `unserialize` and .NET `BinaryFormatter`. In OWASP Top 10:2025 it falls under A08 (Software or Data Integrity Failures).

In Node.js:

```js
// Vulnerable: node-serialize and similar libraries execute embedded functions
import serialize from 'node-serialize';
const obj = serialize.unserialize(req.body.data);

// Secure: parse data-only formats and validate against a schema
import { z } from 'zod';
const Schema = z.object({ id: z.string().uuid(), qty: z.number().int().positive() });
const obj2 = Schema.parse(JSON.parse(req.body.data));
```

Defenses: use data-only formats (JSON), validate with a schema, sign serialized data (HMAC) when it round-trips through the client, and never use `eval` or `new Function` on input.

### 21. What is SQL injection and how do you prevent it?

SQL injection occurs when user input is concatenated into a query so that it changes the query's structure. The same flaw applies to NoSQL (`{"$ne": null}` operator injection), OS command, LDAP and template injection.

```js
// Vulnerable: string concatenation
const rows = await db.query(`SELECT * FROM users WHERE email = '${email}'`);
// email = "' OR '1'='1" returns every user

// Secure: parameterized query
const rows2 = await db.query('SELECT * FROM users WHERE email = $1', [email]);
```

Defenses:

1. **Parameterized queries / prepared statements.** ORMs are safe only when you use their parameter binding, not raw string interpolation.
2. Allow-list identifiers and keywords that cannot be parameterized (table and column names, `ORDER BY`, `ASC`/`DESC`). Map user choices to a fixed set in code. Placeholder syntax differs by driver (`$1`, `?`, `@name`).
3. Least-privilege database accounts (no `DROP`, no superuser).
4. For NoSQL, cast inputs to the expected type (`String(req.body.email)`) so objects cannot inject operators.
5. For OS commands, use `execFile` with an argument array, never `exec` with a concatenated string.

```js
import { execFile } from 'node:child_process';
// Vulnerable: exec(`convert ${name} out.png`)
execFile('convert', [name, 'out.png'], cb); // Secure: no shell
```

Avoid dynamic SQL inside stored procedures, or build it with `sp_executesql` and parameters, `QUOTENAME` (SQL Server), or `format('%I')` / `quote_ident` (PostgreSQL). Escaping functions are error-prone and depend on the connection character set. Input escaping and WAFs are not substitutes for parameterization. For the SQL-focused answer, see [SQL question 36](../sql/README.md#36-how-do-you-prevent-sql-injection).

---

## Authentication and Session Management

### 22. How do you store passwords securely?

Never store plaintext or encrypted passwords, and never use MD5, SHA-1, or a bare SHA-256/SHA-512 hash. They are fast, which lets attackers test billions of guesses per second. Use a slow, salted, memory-hard password hashing function.

OWASP Password Storage Cheat Sheet order of preference:

1. **Argon2id**, for example at least 19 MiB memory, 2 iterations, 1 degree of parallelism.
2. **scrypt**, for example N=2^17, r=8, p=1.
3. **bcrypt** with work factor 10 or more, only for legacy systems. It truncates input at 72 bytes.
4. **PBKDF2** with HMAC-SHA-256 and at least 600,000 iterations, where FIPS compliance is required.

Each hash has a unique random salt (libraries embed it in the output string). An optional server-side **pepper** held in a secrets manager or HSM adds protection if the database leaks. Re-hash on login when parameters are upgraded.

```js
import argon2 from 'argon2';

// Vulnerable: fast unsalted hash
// crypto.createHash('md5').update(password).digest('hex');

// Secure
const hash = await argon2.hash(password, { type: argon2.argon2id, memoryCost: 19456, timeCost: 2, parallelism: 1 });
const ok = await argon2.verify(hash, candidate);
```

### 23. What does NIST say about password policy?

NIST SP 800-63B (Digital Identity Guidelines):

- **Length over complexity.** Do not impose composition rules (forced symbols, digits, mixed case). Revision 4 sets a minimum of 15 characters when a password is the only authenticator, and 8 when it is used with MFA. Allow at least 64 characters, spaces and all Unicode.
- **No forced periodic rotation.** Require a change only on evidence of compromise.
- **Check against a blocklist** of breached, common and context-specific passwords (for example, Have I Been Pwned k-anonymity API).
- Allow paste and password managers. Do not use security questions or hints.
- Rate-limit guesses and prefer phishing-resistant MFA.

### 24. How should sessions be managed securely?

- Generate session IDs with a CSPRNG (at least 128 bits of entropy). Never make them guessable or put data in them.
- **Regenerate the ID on login** and privilege change to prevent session fixation.
- Cookie flags: `HttpOnly`, `Secure`, `SameSite`, `__Host-` prefix (question 13).
- Enforce an **idle timeout** and an **absolute timeout**. Invalidate on the server at logout. Clearing the cookie alone is not enough.
- Bind sensitive actions to re-authentication (password change, payment).
- Store sessions server-side (Redis, database), so they can be revoked. Allow users to see and terminate active sessions.

```js
// After successful login
req.session.regenerate((err) => {
  if (err) return next(err);
  req.session.userId = user.id;
  res.redirect('/');
});
```

### 25. What are MFA, passkeys and WebAuthn?

MFA combines two or more factor types: something you know, have, or are. Strength varies:

| Factor | Phishing resistant? | Notes |
| --- | --- | --- |
| SMS / voice OTP | No | SIM swap, interception. NIST treats it as restricted |
| TOTP app (RFC 6238) | No | A fake site can relay the code |
| Push approval | No | Prompt-bombing (MFA fatigue). Use number matching |
| WebAuthn / passkeys / FIDO2 keys | **Yes** | Credential is bound to the origin |

**WebAuthn** is a W3C browser API. The authenticator creates a public/private key pair per site, the private key never leaves the device, and the signature covers the origin, so a phishing site cannot reuse it. **Passkeys** are discoverable WebAuthn credentials, often synced across devices, that replace passwords.

Implementation notes: verify the challenge, origin and RP ID on the server (use a maintained library such as `@simplewebauthn/server`), keep recovery flows as strong as the login, and provide backup methods.

### 26. How do you prevent brute force and credential stuffing?

- **Rate limit** per IP and per account. Limit by account independently of IP, since attackers rotate IPs.
- Progressive delays or temporary lockouts. Avoid permanent lockouts, which allow denial of service against a victim.
- MFA and breached-password checks (question 23).
- Return identical responses and similar timing for "unknown user" and "wrong password" to avoid user enumeration. Apply the same to password reset and registration flows.
- CAPTCHA or proof-of-work as an escalation step. Monitor and alert on failed-login spikes.

```js
import rateLimit from 'express-rate-limit';

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
});
app.post('/login', loginLimiter, loginHandler);
```

Behind a proxy, configure `trust proxy` correctly, or all clients appear to share one IP (or a spoofed `X-Forwarded-For` bypasses the limit). Use a shared store such as Redis when you run several instances.

### 27. What is Single Sign-On (SSO)?

SSO lets a user authenticate once with an identity provider (IdP) and access multiple applications (service providers) without logging in again. Common protocols:

| Protocol | Format | Typical use |
| --- | --- | --- |
| **OpenID Connect (OIDC)** | JSON / JWT on OAuth 2.0 | Modern web, mobile, SPAs |
| **SAML 2.0** | XML | Enterprise and legacy apps |

Benefits: fewer passwords, central MFA, central offboarding. Risks: the IdP is a single point of failure and a high-value target. Always validate the token signature, `iss`, `aud`, `exp` and `nonce`, and ensure that logout and session lifetime are handled in each app.

### 28. How do OAuth 2.0 / 2.1, OIDC and PKCE work?

- **OAuth 2.0** is a delegated **authorization** framework. It issues access tokens that let a client call an API on a user's behalf.
- **OpenID Connect** adds **authentication** on top: an ID token (JWT) that says who the user is.
- **OAuth 2.1** is an IETF draft that consolidates current best practice: authorization code flow with **PKCE** for all clients, exact `redirect_uri` matching, no implicit flow, no resource owner password grant, and no bearer tokens in query strings. Check the draft's status before calling it a final standard. RFC 9700 (OAuth 2.0 Security Best Current Practice) already requires most of this.

**Authorization code flow with PKCE (RFC 7636):**

1. Client creates a random `code_verifier` and sends `code_challenge = BASE64URL(SHA256(verifier))` with the authorization request (method `S256`).
2. User authenticates and consents. The server returns a short-lived `code` to the exact registered `redirect_uri`.
3. Client exchanges `code` plus `code_verifier` at the token endpoint. A stolen code is useless without the verifier.

Also: send and verify a `state` value (CSRF) and an OIDC `nonce` (replay), use short-lived access tokens with refresh token rotation, and consider sender-constrained tokens (DPoP, RFC 9449, or mTLS). Never use the implicit flow. Do not use an access token as proof of login. Use the ID token for that.

### 29. What are common JWT pitfalls?

A JWT is a signed (JWS) or encrypted (JWE) token with `header.payload.signature`. A signed JWT is **not encrypted**, so do not put secrets in the payload. RFC 8725 is the JWT best current practice.

| Pitfall | Defense |
| --- | --- |
| `alg: none` accepted | Never accept unsigned tokens. Pin the allowed algorithms server-side |
| **Algorithm confusion** (RS256 public key used as an HS256 secret) | Specify the expected algorithm and key type per key. Do not take `alg` from the token |
| Weak HMAC secret, brute-forced offline | Use 256+ bit random secrets, or asymmetric keys |
| Not validating claims | Check `iss`, `aud`, `exp`, `nbf`; set short `exp` |
| `kid` / `jku` / `x5u` header injection | Resolve keys only from a trusted allow-listed JWKS |
| No revocation | Short lifetimes, refresh token rotation, deny-list by `jti` for emergencies |
| Sensitive data in payload | Keep claims minimal, or use JWE |

```js
import { jwtVerify, createRemoteJWKSet } from 'jose';

const jwks = createRemoteJWKSet(new URL('https://idp.example.com/.well-known/jwks.json'));

// Secure: pinned algorithm, issuer and audience
const { payload } = await jwtVerify(token, jwks, {
  algorithms: ['RS256'],
  issuer: 'https://idp.example.com/',
  audience: 'api://orders',
});

// Vulnerable: decoding without verification
// const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64url'));
```

For simple server-rendered apps, server-side sessions are often safer and simpler than JWTs.

### 30. Where should tokens be stored in a browser app?

| Storage | XSS exposure | CSRF exposure |
| --- | --- | --- |
| `localStorage` / `sessionStorage` | Any script can read the token | None |
| `HttpOnly` cookie | JavaScript cannot read it (but XSS can still make requests as the user) | Yes, mitigate with `SameSite` and CSRF tokens |
| In-memory variable | Harder to steal, lost on reload | None |

Recommended: keep tokens in an `HttpOnly; Secure; SameSite` cookie, ideally through a backend-for-frontend (BFF) that holds the OAuth tokens server-side, and have the SPA talk only to the BFF. If tokens must live in the browser, keep access tokens in memory with short lifetimes and rotate refresh tokens. In every case, prevent XSS first.

---

## API Security

### 31. How do you secure an API?

Checklist:

1. **TLS everywhere**, HSTS, no sensitive data in URLs (they appear in logs).
2. **Authentication** with standard mechanisms (OAuth 2.0 / OIDC, mTLS for service-to-service). Avoid custom schemes and HTTP Basic over anything but TLS.
3. **Authorization** on every endpoint, function and object (questions 32 and 33).
4. **Input validation** with an allow-list schema, including types, ranges, lengths and content types. Reject unknown fields.
5. **Output filtering.** Return only the fields the caller may see.
6. **Rate limiting, quotas, payload size limits and pagination caps** (API4).
7. Consistent errors that do not leak stack traces, SQL, or internal paths.
8. **Inventory.** Retire old versions and undocumented endpoints (API9). Disable unused HTTP methods.
9. Treat third-party API responses as untrusted input (API10).
10. Log and monitor authentication failures, authorization denials and unusual volume.

```js
import { z } from 'zod';

const CreateOrder = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().min(1).max(100),
}).strict(); // rejects unknown properties

app.post('/orders', authenticate, (req, res) => {
  const parsed = CreateOrder.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid request' });
  // ...
});
```

### 32. What are BOLA and IDOR, and how do you prevent them?

Broken Object Level Authorization (API1, formerly IDOR) occurs when the server accepts an object ID from the client and does not check that the caller may access that object. Changing `/orders/1001` to `/orders/1002` exposes another user's data.

```js
// Vulnerable: authenticated, but no ownership check
app.get('/orders/:id', authenticate, async (req, res) => {
  res.json(await Order.findById(req.params.id));
});

// Secure: authorization is part of the query
app.get('/orders/:id', authenticate, async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, ownerId: req.user.id });
  if (!order) return res.sendStatus(404); // 404 avoids confirming existence
  res.json(order);
});
```

Use a centralized authorization layer, check on every read and write path (including bulk, export and GraphQL resolvers), and write tests that call endpoints as a different user. Random UUIDs make IDs hard to guess, but they are **not** an access control.

### 33. What is the difference between RBAC and ABAC?

- **RBAC (role-based):** permissions are attached to roles (`admin`, `editor`), and users get roles. Simple to audit, but roles multiply ("role explosion") and cannot express per-object rules like "own documents only".
- **ABAC (attribute-based):** a policy evaluates attributes of the subject, resource, action and environment (department, owner, time, device risk). Flexible and fine-grained, but harder to reason about and test.
- **ReBAC (relationship-based)** models access as relationships ("editor of folder X"), as used in Google Zanzibar-style systems.

Many systems combine RBAC for coarse function-level access (API5) with ownership or attribute checks for object-level access.

```js
// Function-level check (RBAC)
const requireRole = (...roles) => (req, res, next) =>
  roles.includes(req.user.role) ? next() : res.sendStatus(403);

app.delete('/users/:id', authenticate, requireRole('admin'), deleteUser);

// Object-level ABAC-style check
const canEdit = (user, doc) => doc.ownerId === user.id || doc.sharedWith.includes(user.id);
```

Deny by default, keep policy in one place, and never rely on the UI hiding a button.

### 34. What is SSRF and how do you defend against it?

Server-Side Request Forgery makes the server fetch an attacker-chosen URL, reaching internal services, localhost, or cloud metadata endpoints (`169.254.169.254`) to steal credentials. It is API7 and part of A01:2025.

Defenses, layered:

1. Avoid fetching user-supplied URLs. If needed, use an **allow-list** of hosts or schemes (`https` only).
2. Resolve DNS yourself and **block private, loopback and link-local ranges** (IPv4 and IPv6, including IPv4-mapped forms). Connect to the validated IP to prevent DNS rebinding (TOCTOU).
3. Disable or re-validate **redirects**.
4. Network controls: egress filtering, a dedicated fetch proxy, and no direct route from the app to internal networks.
5. On AWS, require **IMDSv2** and set a hop limit of 1. Give workloads minimal IAM roles.
6. Do not return raw upstream responses or detailed errors.

```js
import dns from 'node:dns/promises';
import net from 'node:net';
import ipaddr from 'ipaddr.js';

// Vulnerable: fetch(req.query.url) can hit http://169.254.169.254/ or http://localhost:6379/

async function assertPublicHttpsUrl(raw) {
  const url = new URL(raw);
  if (url.protocol !== 'https:') throw new Error('https only');
  const { address } = await dns.lookup(url.hostname);
  if (ipaddr.parse(address).range() !== 'unicast') throw new Error('blocked address');
  return { url, address }; // connect to `address` to avoid DNS rebinding
}
```

String checks on the URL are easy to bypass (decimal IPs, `0x7f.1`, `[::1]`, redirects, DNS rebinding). Validate the resolved address.

### 35. What are mass assignment and excessive data exposure?

OWASP merged these into **API3:2023 Broken Object Property Level Authorization**. The server binds or returns object properties without checking whether the caller may read or write each one.

```js
// Vulnerable: attacker sends {"role":"admin"} and it is saved
await User.update(req.params.id, req.body);

// Vulnerable: returns passwordHash, internal flags, etc.
res.json(user);

// Secure: explicit allow-lists in both directions
const { name, avatarUrl } = req.body;
await User.update(req.params.id, { name, avatarUrl });
res.json({ id: user.id, name: user.name, avatarUrl: user.avatarUrl });
```

Use dedicated input and output DTOs or schemas instead of passing entire models.

### 36. How should API keys be used?

API keys identify a **calling application**, not a user, and are weak authentication on their own.

- Generate them with a CSPRNG, show them once, and store only a hash (SHA-256 is acceptable for high-entropy random keys, unlike passwords).
- Send in a header (`Authorization` or `X-API-Key`), never in the URL.
- Scope each key (least privilege), set expiry, allow rotation and revocation, and rate-limit per key.
- Never embed them in front-end code or mobile apps. Anything shipped to a client is public.
- Use OAuth 2.0 client credentials or mTLS when stronger identity is needed.

---

## Cryptography and Transport

### 37. What is the difference between symmetric and asymmetric encryption?

| | Symmetric | Asymmetric |
| --- | --- | --- |
| Keys | One shared secret | Public/private pair |
| Speed | Fast | Slow |
| Examples | AES-256-GCM, ChaCha20-Poly1305 | RSA (2048+ bits, OAEP/PSS), ECDSA, Ed25519, X25519 |
| Use | Bulk data encryption | Key exchange, signatures, certificates |

Real systems use **hybrid encryption**: asymmetric crypto exchanges a symmetric key, which encrypts the data (this is what TLS does).

Rules: use **authenticated encryption** (AES-GCM, ChaCha20-Poly1305), never ECB mode, never reuse a nonce/IV with the same key, never write your own algorithm, and use a vetted library or platform API. Private keys never leave their owner (see question 40).

```js
import crypto from 'node:crypto';

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(12); // unique per message
const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
const enc = Buffer.concat([cipher.update('secret', 'utf8'), cipher.final()]);
const tag = cipher.getAuthTag(); // store iv + tag + enc; decrypt must verify the tag
```

### 38. How does HTTPS work, and what changed in TLS 1.3?

HTTPS is HTTP over TLS. It provides confidentiality, integrity and server authentication (and optional client authentication through mTLS).

Simplified handshake: the client sends supported versions, cipher suites and a key share. The server replies with its key share and certificate. Both derive session keys using ephemeral Diffie-Hellman, the client validates the certificate chain, hostname and expiry, and encrypted application data follows.

**TLS 1.3 (RFC 8446)** versus 1.2:

- One round trip for a full handshake, with optional 0-RTT resumption (replayable, so allow it only for idempotent requests).
- Only forward-secret key exchange (ephemeral ECDHE). Static RSA key exchange is removed.
- Only AEAD ciphers. CBC, RC4, SHA-1, MD5 and compression are removed.
- More of the handshake is encrypted.

TLS 1.0 and 1.1 are deprecated (RFC 8996). Support TLS 1.2 and 1.3, disable older versions, automate certificate renewal (ACME), use HSTS, and never disable certificate verification.

```js
// Vulnerable: disables certificate validation (common "fix" for dev errors)
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
```

### 39. What are digital signatures, HMAC, and secure randomness?

- A **digital signature** (RSA-PSS, ECDSA, Ed25519) is made with the private key and verified with the public key. It gives integrity, authenticity and non-repudiation.
- An **HMAC** uses a shared secret to give integrity and authenticity between two parties (webhook signatures, signed cookies). Compare MACs in constant time.
- **Security-relevant random values** (tokens, IDs, keys, salts) must come from a CSPRNG.

```js
import crypto from 'node:crypto';

// Vulnerable: Math.random() is predictable
const badToken = Math.random().toString(36).slice(2);

// Secure
const token = crypto.randomBytes(32).toString('base64url');

// Secure webhook verification: HMAC with constant-time comparison
function verify(rawBody, signatureHex, secret) {
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest();
  const given = Buffer.from(signatureHex, 'hex');
  return given.length === expected.length && crypto.timingSafeEqual(given, expected);
}
```

Use a hash such as SHA-256 or SHA-3 for integrity. MD5 and SHA-1 are broken for collision resistance and must not be used for signatures or certificates.

### 40. How should secrets and keys be managed?

- Never commit secrets to Git, bake them into images, or print them in logs. Rotate any secret that was exposed, because deleting the commit is not enough.
- Store them in a secrets manager (AWS Secrets Manager, HashiCorp Vault, Azure Key Vault, GCP Secret Manager) and inject at runtime through the environment or a mounted file with restricted permissions.
- Prefer **short-lived, dynamically issued credentials** and workload identity over long-lived static keys.
- Encrypt data with keys held in a KMS or HSM (envelope encryption). Separate duties, audit key use, and rotate keys on a schedule.
- Detect leaks: run secret scanning (gitleaks, trufflehog, GitHub push protection) in pre-commit hooks and CI.
- Use `.env` files only for local development, and keep them in `.gitignore`.

```js
// Vulnerable: hardcoded secret
const apiKey = 'sk_live_51H...';

// Secure: injected at runtime, fail fast if missing
const apiKey2 = process.env.PAYMENT_API_KEY;
if (!apiKey2) throw new Error('PAYMENT_API_KEY is not set');
```

---

## Infrastructure

### 41. How do you secure containers?

- Use minimal, maintained base images (distroless or slim). Pin by digest and rebuild regularly.
- Run as a **non-root** user. Use a read-only root filesystem, drop all Linux capabilities, and set `no-new-privileges`. Never use `--privileged` or mount the Docker socket.
- Scan images for CVEs (Trivy, Grype) in CI and at the registry. Sign images (cosign) and verify them at deploy time.
- Keep secrets out of image layers and build args. Use build secrets or runtime injection.
- Set CPU and memory limits.
- In Kubernetes: Pod Security Standards (`restricted`), NetworkPolicies (default deny), RBAC with least privilege, no `cluster-admin` for workloads, secrets encrypted at rest, and admission control for policy.

```dockerfile
FROM node:22-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .

FROM gcr.io/distroless/nodejs22-debian12
WORKDIR /app
COPY --from=build /app /app
USER nonroot
CMD ["server.js"]
```

### 42. How do you secure cloud environments?

- **Shared responsibility:** the provider secures the underlying infrastructure. You secure identity, configuration, data and workloads.
- **IAM:** least privilege, no wildcard (`*`) actions or resources, roles instead of long-lived keys, MFA on human accounts, no daily use of the root account.
- Block public storage by default (S3 Block Public Access), encrypt at rest and in transit, and enable versioning and backups.
- Network segmentation: private subnets, security groups with minimal rules, no direct database exposure.
- Enable audit logging (CloudTrail, Azure Activity Log, GCP Audit Logs) and central alerting.
- Use infrastructure as code with policy checks (tfsec, Checkov, OPA), and cloud posture management (CSPM) to detect drift.
- Defend against SSRF to the metadata service (question 34).

### 43. What is zero trust?

Zero trust drops the assumption that anything inside the network perimeter is trusted. Principles ("never trust, always verify", NIST SP 800-207):

- Authenticate and authorize **every request** based on identity, device posture and context, regardless of network location.
- Grant least-privilege, short-lived access.
- Assume breach: segment the network, use mTLS between services, and monitor continuously.
- Protect resources (data, services), not network segments.

Typical building blocks: a strong identity provider with MFA, device management, a policy decision point, service mesh with mTLS, and micro-segmentation. A VPN is not zero trust by itself.

### 44. What should be logged and monitored?

**Log:** authentication successes and failures, authorization denials, privilege and configuration changes, input validation failures, admin actions, and high-value transactions. Include timestamp, user or service ID, source IP, request/correlation ID, action and outcome.

**Do not log:** passwords, tokens, session IDs, full card numbers, private keys, or unnecessary personal data.

Practices:

- Use structured (JSON) logs, shipped to a central, append-only or access-controlled store, with synchronized clocks.
- Prevent **log injection**: neutralize newlines and control characters in user-controlled values.
- Alert on actionable signals: brute-force spikes, impossible travel, privilege changes, WAF blocks, and anomalous data export. Logging without alerting is OWASP A09:2025.
- Define retention to meet legal and forensic needs.

```js
// Vulnerable: logs credentials and allows forged log lines
console.log(`login ${req.body.user} password=${req.body.password}`);

// Secure: structured, no secrets
logger.info({ event: 'login_failed', user: String(req.body.user).slice(0, 64), ip: req.ip });
```

Handle errors without failing open (A10:2025): a crashed authorization check must deny access, and clients should receive generic error messages.

---

## Process

### 45. How do you secure the software supply chain?

OWASP lists **Software Supply Chain Failures** as A03:2025. Attacks include malicious or typosquatted packages, compromised maintainer accounts, dependency confusion, and tampered build pipelines.

- **Lockfiles and reproducible installs:** commit `package-lock.json` and use `npm ci` in CI so versions are exact. Review lockfile changes in pull requests.
- **Dependency scanning:** `npm audit`, Dependabot or Renovate, OSV-Scanner, Snyk. Triage by reachability and exploitability, not only by CVSS.
- **SBOM** (software bill of materials) in CycloneDX or SPDX format, so you can answer "are we affected?" quickly when a new CVE appears.
- **Provenance and signing:** SLSA framework levels, Sigstore/cosign signatures, and `npm publish --provenance` for packages you publish. Verify with `npm audit signatures`.
- Reduce exposure: fewer dependencies, pinned versions, scoped private registries to prevent dependency confusion, `--ignore-scripts` for installs where lifecycle scripts are not needed, and a cooldown before adopting brand-new releases.
- Protect maintainer and CI accounts with phishing-resistant MFA.

```bash
npm ci --ignore-scripts      # exact versions from the lockfile, no install scripts
npm audit --omit=dev         # known vulnerabilities in production dependencies
npm audit signatures         # verify registry signatures and provenance
```

### 46. How do you protect secrets and pipelines in CI/CD?

CI/CD systems hold deployment credentials and run third-party code, which makes them a prime target.

- Use **OIDC federation** (for example GitHub Actions to AWS/Azure/GCP) so jobs get short-lived cloud credentials instead of stored long-lived keys.
- Scope secrets to the environment and job that needs them. Require approvals for production environments.
- Give `GITHUB_TOKEN` read-only permissions by default and grant more per job.
- Pin third-party actions and images to a **full commit SHA or digest**, not a mutable tag.
- Never run untrusted pull-request code with secrets. Be careful with `pull_request_target` and `workflow_run`.
- Avoid injecting untrusted values (branch names, PR titles) directly into shell steps. Pass them through environment variables.
- Mask secrets in logs, run secret scanning, and protect the main branch with required reviews and status checks.
- Use ephemeral runners and separate build from deploy permissions.

```yaml
permissions:
  contents: read
  id-token: write   # for OIDC only, in the deploy job

steps:
  - uses: actions/checkout@<full-commit-sha>
  # Vulnerable: run: echo "${{ github.event.pull_request.title }}"
  - name: Safe use of untrusted input
    env:
      TITLE: ${{ github.event.pull_request.title }}
    run: echo "$TITLE"
```

### 47. What is a secure SDLC?

Security activities integrated into each phase instead of tested in at the end ("shift left"):

| Phase | Activities |
| --- | --- |
| Requirements | Security and privacy requirements (ASVS), abuse cases |
| Design | Threat modeling (STRIDE), secure design reviews |
| Implementation | Secure coding standards, linters, pre-commit secret scanning, peer review |
| Verification | SAST, SCA (dependency scanning), DAST, IAST, security unit tests, penetration testing |
| Release | Signed artifacts, IaC scanning, secure configuration baselines |
| Operations | Monitoring, patching SLAs, vulnerability disclosure policy, incident response |

Frameworks: NIST SSDF (SP 800-218), OWASP SAMM, and BSIMM for maturity measurement. Security champions in each team and an agreed severity-based fix SLA keep the program practical. Automated tools find known patterns. Design flaws and authorization bugs still need manual review and threat modeling.

### 48. What are the basics of incident response?

A common lifecycle (NIST SP 800-61): **Preparation, Detection and Analysis, Containment/Eradication/Recovery, Post-incident activity**.

1. **Prepare:** keep an on-call roster, runbooks, contact lists (legal, communications, regulators), tested backups, and centralized logs before an incident happens.
2. **Detect and triage:** confirm the alert, assess severity and scope, and open an incident channel with a single incident commander.
3. **Contain:** isolate affected hosts, revoke and rotate exposed credentials and sessions, and block malicious IPs. Preserve evidence (snapshots, logs) before wiping anything.
4. **Eradicate and recover:** remove the root cause (patch, fix configuration), restore from known-good state, and monitor for recurrence.
5. **Communicate:** notify affected users and regulators within legal deadlines (for example, GDPR requires notifying the authority within 72 hours of becoming aware of a personal data breach).
6. **Learn:** run a blameless post-incident review, record the timeline, root cause and action items, and track them to completion.

Practice with tabletop exercises. A plan that has never been rehearsed tends to fail under pressure.
