# Payments and Payment Processing Interview Questions and Answers

A study guide for payment-engineering interviews, including roles at processors such as Fiserv. It covers card and bank-transfer fundamentals, API reliability, security and compliance, and system design. Concepts are vendor-neutral. Product-specific behavior (field names, timeouts, retry rules, fees, limits) differs by vendor, region, and contract, so check the current vendor documentation instead of relying on this guide.

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What does a payment processor do, and what is Fiserv's role in this space?](#1-what-does-a-payment-processor-do-and-what-is-fiservs-role-in-this-space)
  - [2. Who are the parties in a card payment?](#2-who-are-the-parties-in-a-card-payment)
  - [3. What is the difference between authorization, capture, clearing, and settlement?](#3-what-is-the-difference-between-authorization-capture-clearing-and-settlement)
  - [4. What is the difference between void, reversal, and refund?](#4-what-is-the-difference-between-void-reversal-and-refund)
  - [5. What is the difference between card-present and card-not-present transactions?](#5-what-is-the-difference-between-card-present-and-card-not-present-transactions)
  - [6. What are interchange, assessments, and the merchant discount rate?](#6-what-are-interchange-assessments-and-the-merchant-discount-rate)
  - [7. What are the common payment methods and their trade-offs?](#7-what-are-the-common-payment-methods-and-their-trade-offs)
  - [8. Why should money be stored as integers, and how do you handle currencies?](#8-why-should-money-be-stored-as-integers-and-how-do-you-handle-currencies)
  - [9. What are test and live environments, and what should you never do with real card data?](#9-what-are-test-and-live-environments-and-what-should-you-never-do-with-real-card-data)
  - [10. What is a payment lifecycle state machine?](#10-what-is-a-payment-lifecycle-state-machine)
  - [11. What do decline codes mean, and how should you handle them?](#11-what-do-decline-codes-mean-and-how-should-you-handle-them)
  - [12. What should you ask when you receive a payment requirement?](#12-what-should-you-ask-when-you-receive-a-payment-requirement)
- [Intermediate Level](#intermediate-level)
  - [13. How do you make a payment API safe to retry (idempotency keys)?](#13-how-do-you-make-a-payment-api-safe-to-retry-idempotency-keys)
  - [14. How do you prevent duplicate charges and double-spending?](#14-how-do-you-prevent-duplicate-charges-and-double-spending)
  - [15. How should a client handle a payment timeout?](#15-how-should-a-client-handle-a-payment-timeout)
  - [16. How do you design webhook handling for payment events?](#16-how-do-you-design-webhook-handling-for-payment-events)
  - [17. What is 3-D Secure, and what is SCA?](#17-what-is-3-d-secure-and-what-is-sca)
  - [18. What is tokenization, and what kinds exist?](#18-what-is-tokenization-and-what-kinds-exist)
  - [19. What is PCI DSS, and what is in scope?](#19-what-is-pci-dss-and-what-is-in-scope)
  - [20. What card data can you store?](#20-what-card-data-can-you-store)
  - [21. How do you design a fraud and risk system?](#21-how-do-you-design-a-fraud-and-risk-system)
  - [22. How does reconciliation work?](#22-how-does-reconciliation-work)
  - [23. What do ACH, wire, and real-time payments involve?](#23-what-do-ach-wire-and-real-time-payments-involve)
  - [24. What is ISO 8583, and how does it differ from REST APIs?](#24-what-is-iso-8583-and-how-does-it-differ-from-rest-apis)
  - [25. How do refunds, chargebacks, and the dispute process work?](#25-how-do-refunds-chargebacks-and-the-dispute-process-work)
  - [26. What are recurring payments and card-on-file (merchant-initiated) transactions?](#26-what-are-recurring-payments-and-card-on-file-merchant-initiated-transactions)
- [Advanced Level](#advanced-level)
  - [27. How do you design a payment service for an online checkout?](#27-how-do-you-design-a-payment-service-for-an-online-checkout)
  - [28. How do you handle processor errors, outages, and failover?](#28-how-do-you-handle-processor-errors-outages-and-failover)
  - [29. How do you design a ledger?](#29-how-do-you-design-a-ledger)
  - [30. How do you keep the database and external events consistent (outbox, sagas)?](#30-how-do-you-keep-the-database-and-external-events-consistent-outbox-sagas)
  - [31. How do you handle concurrency on balances and payments?](#31-how-do-you-handle-concurrency-on-balances-and-payments)
  - [32. How should a payment platform handle multi-currency and FX?](#32-how-should-a-payment-platform-handle-multi-currency-and-fx)
  - [33. How do you handle compliance, privacy, and security beyond PCI DSS?](#33-how-do-you-handle-compliance-privacy-and-security-beyond-pci-dss)
  - [34. How do payment facilitators, marketplaces, and split payments work?](#34-how-do-payment-facilitators-marketplaces-and-split-payments-work)
  - [35. A customer was charged, but the order shows unpaid. How do you investigate?](#35-a-customer-was-charged-but-the-order-shows-unpaid-how-do-you-investigate)
  - [36. What are common failure scenarios, and how should the system respond?](#36-what-are-common-failure-scenarios-and-how-should-the-system-respond)
  - [37. How would you test a payment integration?](#37-how-would-you-test-a-payment-integration)
  - [38. How do you discuss Fiserv or any specific processor in an interview?](#38-how-do-you-discuss-fiserv-or-any-specific-processor-in-an-interview)
- [Related Topics](#related-topics)

---

## Basic Level

### 1. What does a payment processor do, and what is Fiserv's role in this space?

A payment processor connects merchants and financial institutions to the networks and systems that move money. Typical services are authorization routing, capture and settlement files, reporting, and funding. Many providers also offer a gateway (API in front of processing), point-of-sale hardware, and fraud tools.

Fiserv is a large provider of financial technology and payments, with merchant acquiring, a developer platform, Commerce Hub, and Clover (point of sale for merchants) among its public offerings. Product names, APIs, and regional availability change, so confirm the specific product in the job description against [Fiserv's public developer documentation](https://fiserv.dev/). Do not assume that one product's API or transaction lifecycle applies to another.

---

### 2. Who are the parties in a card payment?

| Party | Role |
| --- | --- |
| Cardholder | Pays with a card or wallet |
| Merchant | Sells goods or services and accepts the payment |
| Acquirer | Financial institution that holds the merchant's account and sends transactions to the network |
| Issuer | Financial institution that issued the card, decides on authorization, and bills the cardholder |
| Card network (scheme) | Visa, Mastercard, and others. Operates the rules, routing, and clearing/settlement services between acquirers and issuers |
| Processor | Provides technical processing for the acquirer, issuer, or merchant. The role is often combined with the acquirer or gateway |
| Payment facilitator (PayFac) | Onboards sub-merchants under its own merchant account with an acquirer |
| Gateway | API layer that accepts payment requests from merchants and routes them to a processor |

Some networks (for example, American Express and Discover in some markets) act as both network and issuer or acquirer ("three-party" models). Describe the roles, not the company names, since one company can play several roles.

---

### 3. What is the difference between authorization, capture, clearing, and settlement?

- **Authorization** asks the issuer to approve the transaction and reserve (hold) the amount on the cardholder's available balance or credit line. No money moves yet.
- **Capture** tells the acquirer to collect the previously authorized amount. Capture can happen immediately ("sale") or later ("auth then capture", for example after shipping). Partial and multiple captures are supported by some processors and card types only.
- **Clearing** exchanges the final transaction details (batch files or messages) between acquirer, network, and issuer, and determines the amounts owed.
- **Settlement** is the net movement of funds between the issuer and acquirer through the network, followed by funding to the merchant on the merchant's schedule, net of fees.

```text
Customer --> Merchant --> Gateway/Processor --> Network --> Issuer
   (1) authorization request  ---------------------------->
   (2) approve/decline        <----------------------------
   (3) capture (immediate or later)
   (4) clearing file  ---------------------------> issuer posts the charge
   (5) settlement: issuer -> network -> acquirer -> merchant funding (net of fees)
```

Some platforms combine or automate these steps. Authorization holds expire after a period that depends on the network, card type, and issuer, so capture within the allowed window.

---

### 4. What is the difference between void, reversal, and refund?

- **Void / authorization reversal**: cancels an authorization or a not-yet-settled transaction so the hold is released. No settled money has to move back.
- **Refund (credit)**: a new transaction that returns money to the cardholder after the original was captured and cleared. It may be full or partial and may be limited to a period after the original sale.
- **Chargeback**: a dispute initiated by the cardholder through the issuer, not by the merchant (see [question 25](#25-how-do-refunds-chargebacks-and-the-dispute-process-work)).

Terminology varies by processor. Some APIs call a pre-settlement cancel a "void" and a post-settlement return a "refund". Check the lifecycle rules for the specific platform. A prompt void or reversal is usually better for the cardholder than a refund, because the hold disappears sooner and the merchant often avoids some fees.

---

### 5. What is the difference between card-present and card-not-present transactions?

Card-present (CP) transactions use a terminal and read the chip (EMV), contactless interface, or magnetic stripe, usually with a PIN or signature. Card-not-present (CNP) transactions (e-commerce, phone, mail order) rely on data typed or stored online.

CNP carries more fraud risk and, for e-commerce, usually involves CVV checks, address verification (AVS), 3-D Secure, and risk scoring. Fraud liability rules differ between CP and CNP, and interchange rates often differ too.

---

### 6. What are interchange, assessments, and the merchant discount rate?

- **Interchange**: a fee that the acquirer pays to the issuer on a transaction. Card networks publish interchange schedules, and the rate depends on factors such as card type, region, entry mode (CP vs CNP), merchant category, and data quality. Some regions regulate or cap consumer interchange.
- **Network assessments / scheme fees**: fees the network charges.
- **Processor/acquirer markup**: the acquirer's or processor's margin.
- **Merchant discount rate (MDR)**: the total the merchant pays, covering all the above.

Common merchant pricing models are blended or flat-rate, tiered, and interchange-plus (interchange and scheme fees passed through, plus a fixed markup). Do not state specific rates in an interview unless you have a current source.

---

### 7. What are the common payment methods and their trade-offs?

| Method | Pull or push | Speed of finality | Typical risk |
| --- | --- | --- | --- |
| Credit/debit card | Pull (merchant initiates) | Authorization is immediate. Settlement is days. Disputes can arrive for months | Chargebacks, fraud |
| ACH (bank debit/credit) | Pull or push, batch | Batch, typically one to a few business days (same-day options exist). Returns can come later | Returns, insufficient funds, unauthorized debits |
| Wire transfer | Push | Fast, high value, generally hard to reverse | Authorized push payment fraud |
| Real-time payments (RTP, FedNow, SEPA Instant, UPI, Pix) | Push | Seconds, 24/7, final | Irreversibility, scams |
| Wallets (Apple Pay, Google Pay) | Funding source is a card, using a token | Same as underlying card | Lower CNP fraud with tokens and cryptograms |
| Buy now, pay later (BNPL) | Provider-specific | Provider-specific | Credit risk |

A good answer compares who initiates the payment, whether it can be reversed, how long until it is final, and who bears the risk.

---

### 8. Why should money be stored as integers, and how do you handle currencies?

Binary floating point cannot represent most decimal fractions exactly (`0.1 + 0.2 !== 0.3`), so rounding errors accumulate in financial code. Store amounts as integers in the currency's minor unit (cents) together with an ISO 4217 currency code, or use a decimal type where the platform supports it.

```typescript
interface Money {
  readonly amountMinor: bigint; // e.g. 1999n = 19.99 USD
  readonly currency: string; // ISO 4217, e.g. "USD"
}

// Minor-unit exponent differs by currency: USD 2, JPY 0, KWD 3
const EXPONENT: Record<string, number> = { USD: 2, EUR: 2, JPY: 0, KWD: 3 };

function add(a: Money, b: Money): Money {
  if (a.currency !== b.currency) throw new Error("currency mismatch");
  return { amountMinor: a.amountMinor + b.amountMinor, currency: a.currency };
}

function format(m: Money): string {
  const exp = EXPONENT[m.currency];
  if (exp === undefined) throw new Error(`unknown currency ${m.currency}`);
  const s = m.amountMinor.toString().padStart(exp + 1, "0");
  return exp === 0 ? s : `${s.slice(0, -exp)}.${s.slice(-exp)}`;
}

console.log(format(add({ amountMinor: 1999n, currency: "USD" }, { amountMinor: 1n, currency: "USD" })));
```

Never add amounts in different currencies. Define rounding rules (for example, banker's rounding or round-half-up) explicitly for tax, FX, and splitting.

---

### 9. What are test and live environments, and what should you never do with real card data?

Gateways provide a sandbox with test credentials and test card numbers that return predictable responses. Do not use real card numbers in test systems, logs, tickets, or screenshots. Do not copy production data with card numbers into lower environments. Keep credentials and API secrets in a secret manager, and rotate them. Sandbox behavior is often simpler than production, so test timeouts, declines, duplicates, and partial failures explicitly.

---

### 10. What is a payment lifecycle state machine?

Model each payment as a state machine with explicit, validated transitions instead of free-form status strings. Illegal transitions (such as refunding an uncaptured payment) are rejected.

```typescript
type PaymentState =
  | "created"
  | "authorized"
  | "captured"
  | "voided"
  | "declined"
  | "partially_refunded"
  | "refunded"
  | "unknown"; // outcome not yet determined (timeout)

const transitions: Record<PaymentState, readonly PaymentState[]> = {
  created: ["authorized", "declined", "unknown"],
  unknown: ["authorized", "declined", "captured", "voided"],
  authorized: ["captured", "voided"],
  captured: ["partially_refunded", "refunded"],
  partially_refunded: ["partially_refunded", "refunded"],
  voided: [],
  declined: [],
  refunded: [],
};

function transition(from: PaymentState, to: PaymentState): PaymentState {
  if (!transitions[from].includes(to)) throw new Error(`illegal ${from} -> ${to}`);
  return to;
}

console.log(transition("created", "authorized"));
```

Add an `unknown` or `pending` state for ambiguous outcomes. Persist every transition with its cause and time (see [question 29](#29-how-do-you-design-a-ledger)).

---

### 11. What do decline codes mean, and how should you handle them?

An issuer or network returns a response code. Codes differ across networks and processors, so map them to your own categories and do not show raw codes to customers.

- **Approved**.
- **Soft decline** (retryable or fixable): insufficient funds, issuer unavailable, authentication required (retry with 3-D Secure), do not honor.
- **Hard decline**: lost or stolen card, invalid account, closed account. Do not retry.
- **Technical error**: format error, system malfunction, timeout. The outcome may be unknown ([question 15](#15-how-should-a-client-handle-a-payment-timeout)).

Card networks have rules that limit repeated retries of declined transactions, and some regions restrict them. Check the current network and processor rules before building retry logic for declines.

---

### 12. What should you ask when you receive a payment requirement?

Clarify: payment methods and regions; one-time vs recurring, and whether the customer is present; authorization vs immediate capture; partial shipment or capture; refunds and cancellation windows; currencies and FX; expected volume and latency; idempotency and timeout behavior; fraud and authentication requirements; settlement and reconciliation needs; PCI scope; and who owns operations and disputes. Confirm which constraints come from networks, regulation, or contracts rather than from your design.

---

## Intermediate Level

### 13. How do you make a payment API safe to retry (idempotency keys)?

Networks fail, clients time out, and users double-click. An idempotent API returns the same result for repeated requests with the same key instead of performing the operation twice. The general concept is in [System Design question 15](../system-design/README.md#15-what-is-idempotency-and-how-do-you-implement-it). This answer covers the payments-specific design.

Design:

1. The client generates a unique key per logical operation (for example a UUID) and sends it in a header.
2. The server atomically records the key with a fingerprint of the request body (unique constraint on `(merchant_id, key)`).
3. If the key is new, process and store the final response with the key.
4. If the key exists with the same fingerprint and a stored response, return the stored response.
5. If the key exists while the first request is still running, return a conflict or "in progress" response.
6. If the key exists with a different payload, reject it (client bug).
7. Expire keys after a defined retention window.

```sql
CREATE TABLE idempotency_keys (
  merchant_id   text        NOT NULL,
  idem_key      text        NOT NULL,
  request_hash  text        NOT NULL,
  status        text        NOT NULL DEFAULT 'in_progress', -- in_progress | completed
  response_code integer,
  response_body jsonb,
  created_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (merchant_id, idem_key)
);

-- Claim the key atomically; zero rows inserted means someone else already owns it
INSERT INTO idempotency_keys (merchant_id, idem_key, request_hash)
VALUES ($1, $2, $3)
ON CONFLICT (merchant_id, idem_key) DO NOTHING;
```

Idempotency has to reach the processor too. Use a stable merchant-side reference for each payment attempt so a retry to the processor can be matched. Whether a given Fiserv or other vendor API treats a client-supplied request ID as a true idempotency key, or only as a tracking identifier, varies by API. Check the current documentation for each endpoint.

---

### 14. How do you prevent duplicate charges and double-spending?

Duplicates come from client retries, double clicks, queue redelivery, webhook replays, and operators repeating an action. Layer the defenses:

- Idempotency keys on all state-changing endpoints ([question 13](#13-how-do-you-make-a-payment-api-safe-to-retry-idempotency-keys)).
- A unique constraint on a business key (for example, one successful payment per order and attempt number).
- A payment state machine with checked transitions ([question 10](#10-what-is-a-payment-lifecycle-state-machine)).
- Row-level locking or optimistic concurrency (version column) when changing a payment or balance.
- Disable the submit button and show progress in the client, but never rely on the client alone.
- For wallets or stored balances, debit with a conditional update (`UPDATE ... SET balance = balance - $1 WHERE id = $2 AND balance >= $1`) or ledger entries inside one database transaction.
- Detect duplicates after the fact by reconciliation and by monitoring for the same card, amount, and merchant within a short window.

"Double-spend" in the payment sense means spending the same funds or authorization twice. It is a concurrency and idempotency problem, not a blockchain topic.

---

### 15. How should a client handle a payment timeout?

A timeout does not mean the payment failed. The processor may have approved it and the response was lost, so the outcome is unknown.

1. Do not create a new payment with a new key.
2. Mark the attempt `unknown` or `pending`.
3. Retry the same request with the same idempotency key, or query the payment by your stable reference.
4. If the status cannot be determined, rely on webhooks, a settlement report, or an authorization reversal (void) to resolve it. Some processors support a reversal for an unknown outcome.
5. Alert and reconcile if the state remains unresolved.

Card authorization systems also use "timeout reversal" messages (for example ISO 8583 reversal advices) so the issuer releases a hold when the acquirer did not receive a response.

---

### 16. How do you design webhook handling for payment events?

Providers send webhooks asynchronously with retries. They can arrive late, duplicated, or out of order.

- **Verify authenticity**: check the signature (commonly an HMAC of the raw body with a shared secret, compared in constant time) and a timestamp to limit replay. Use the raw request body for the check.
- **Respond quickly**: persist the event, return 2xx, then process asynchronously.
- **Deduplicate**: store the event ID and ignore repeats.
- **Be order-tolerant**: use event timestamps or version numbers, and re-fetch the current state from the provider's API instead of trusting the payload alone.
- **Retry and dead-letter**: handle failures with backoff and a dead-letter queue, and provide a way to replay events.
- **Backfill**: a periodic reconciliation or "list events since" job covers missed webhooks.

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verifySignature(rawBody: string, signatureHex: string, secret: string): boolean {
  const expected = createHmac("sha256", secret).update(rawBody).digest();
  const given = Buffer.from(signatureHex, "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

console.log(verifySignature("{}", "00", "secret"));
```

Signature schemes differ by provider (header names, signed content, encoding). Follow the provider's documentation.

---

### 17. What is 3-D Secure, and what is SCA?

3-D Secure (EMV 3-D Secure, "3DS2") is an authentication protocol for card-not-present payments. The merchant sends rich data to the issuer, which can approve the customer silently ("frictionless") or ask for a challenge (one-time passcode, banking-app approval, biometrics).

Benefits include lower fraud and, for authenticated transactions, a possible liability shift from the merchant to the issuer under network rules. Costs include added friction and abandoned checkouts.

**Strong Customer Authentication (SCA)** is a regulatory requirement under PSD2 in the European Economic Area and, with its own rules, the UK. It requires two of three factors (knowledge, possession, inherence) for many electronic payments. Exemptions exist (for example low-value payments, low-risk transactions under transaction risk analysis, trusted beneficiaries, and some recurring payments), and merchant-initiated transactions are outside SCA once the customer has set up the mandate. The specifics (thresholds, who may claim an exemption, liability) are set by regulators and issuers, so check current rules for your region.

---

### 18. What is tokenization, and what kinds exist?

Tokenization replaces a sensitive value with a surrogate that has no exploitable value outside the token system.

- **Gateway or processor tokens**: the provider stores the PAN and returns a token usable only with that provider and merchant. This cuts PCI scope and makes processor migration harder.
- **Network tokens** (for example, Visa and Mastercard token services): the network issues a token for a card, usually bound to a merchant, device, or wallet, and used with a cryptogram. Network tokens can update automatically when the card is reissued and can improve approval rates.
- **Wallet device tokens** (Apple Pay, Google Pay): a device-specific token plus a per-transaction cryptogram.
- **Format-preserving or vault tokens** inside an enterprise for internal systems.

Treat tokens as sensitive references: scope them per merchant, restrict who can use them, and handle expiry and revocation. Tokenization reduces PCI scope but does not remove all obligations.

---

### 19. What is PCI DSS, and what is in scope?

The Payment Card Industry Data Security Standard (PCI DSS) is maintained by the PCI Security Standards Council and applies to entities that store, process, or transmit cardholder data or could affect its security. The current version is 4.0.1. Version 3.2.1 was retired on 31 March 2024, and the "future-dated" requirements of 4.x became mandatory on 31 March 2025 (see the [PCI SSC blog](https://blog.pcisecuritystandards.org/now-is-the-time-for-organizations-to-adopt-the-future-dated-requirements-of-pci-dss-v4-x)).

The standard has 12 principal requirements, grouped under goals such as secure networks and systems, protecting account data, vulnerability management, access control, monitoring and testing, and security policy. 4.x includes, among other changes, multi-factor authentication for access into the cardholder data environment and controls over scripts on payment pages.

**Scope** includes the cardholder data environment (CDE) and any system connected to it or able to affect its security. How you integrate decides your scope and validation effort:

| Integration | Effect on scope |
| --- | --- |
| Hosted payment page or redirect | Smallest scope (card data never touches the merchant's servers) |
| Hosted fields / iframe | Small scope, but the merchant's page must still be protected |
| Direct post / API with card data | Large scope (SAQ D-like) |

The right Self-Assessment Questionnaire (SAQ) or report on compliance depends on the integration, the merchant level, and the acquirer's requirements. Confirm with your Qualified Security Assessor (QSA) or acquirer.

---

### 20. What card data can you store?

| Data | Storage rule |
| --- | --- |
| Primary account number (PAN) | May be stored if needed, but must be rendered unreadable wherever stored (strong cryptography, truncation, or tokens) and displayed masked |
| Cardholder name, expiration date, service code | May be stored, protected according to PCI DSS |
| Full magnetic stripe or chip track data | Must not be stored after authorization |
| Card verification code (CVV2, CVC2, CID) | Must not be stored after authorization, even encrypted |
| PIN and PIN block | Must not be stored after authorization |

The last three are "sensitive authentication data" (SAD). Also keep PAN and SAD out of logs, error trackers, analytics events, URLs, and support tickets. Often the best answer is not to store the PAN at all and to use a token.

---

### 21. How do you design a fraud and risk system?

Layered controls, each cheap before expensive:

1. **Basic checks**: CVV and AVS results, BIN country vs IP country, blocklists, velocity limits (attempts per card, device, IP, and email).
2. **Rules engine**: transparent rules for known patterns (high-value first order, mismatched shipping).
3. **ML scoring**: a model trained on historical transactions and chargeback labels. Needs feedback loops and monitoring for drift.
4. **Step-up authentication**: apply 3-D Secure or other challenges only to risky transactions.
5. **Manual review** for borderline cases.
6. **Post-transaction monitoring**: dispute ratio, refund abuse, account takeover.

Typical attacks include stolen cards, card testing (many small authorizations to find valid cards), account takeover, friendly fraud, and refund abuse. Balance fraud loss against false declines, because wrongly declined good customers also cost revenue. Measure both approval rate and fraud/dispute rate.

---

### 22. How does reconciliation work?

Reconciliation proves that your records, the processor's records, and the bank's funding records agree.

1. Collect: your internal payment ledger, processor transaction and settlement reports (often files), and bank statements.
2. Normalize: common identifiers, amounts in minor units, currencies, and time zones.
3. Match: by stable references (your payment ID, processor reference, authorization code), then by amount and date.
4. Account for differences: fees, partial captures, refunds, chargebacks, FX, reserves, and timing between transaction date and funding date.
5. Route breaks to an exception queue with an owner, an aging report, and an auditable correction (a new ledger entry, never a silent edit).

Three-way matching (internal ledger, processor settlement report, bank deposit) catches errors that two-way matching misses. Run it daily, and track the number and value of unmatched items.

---

### 23. What do ACH, wire, and real-time payments involve?

- **ACH** (in the US, operated under Nacha rules): batch-based bank-to-bank credits and debits. Debits require customer authorization. Items can be returned after settlement for reasons such as insufficient funds or account closed, and unauthorized consumer debits can be returned much later. Check current Nacha rules for return windows and same-day options.
- **Wire (for example, Fedwire)**: individual payments settled in real time between banks, usually used for high-value transfers. Wires are generally considered final and hard to recall, so confirm account details out of band.
- **Real-time payment rails (RTP from The Clearing House and FedNow in the US, plus SEPA Instant, UPI, Pix elsewhere)**: credit push payments that clear and settle in seconds, 24/7. They are irrevocable once accepted, so fraud and scam prevention happens before sending.
- **Messaging**: modern bank messaging increasingly uses ISO 20022 (XML), which carries richer data than older formats.

Engineering concerns: cut-off times and business-day calendars, name and account validation, return handling, and a clear status model (pending, settled, returned).

---

### 24. What is ISO 8583, and how does it differ from REST APIs?

ISO 8583 is a message standard for card transaction messages between terminals, acquirers, networks, and issuers. A message has a message type indicator (MTI), one or more bitmaps that show which data elements are present, and the data elements (PAN, processing code, amount, STAN, date and time, response code, and so on).

Common MTIs include `0100` authorization request, `0110` authorization response, `0200` financial transaction request, `0400` reversal request, `0420` reversal advice, and `0800` network management. Exact usage depends on the network's or processor's implementation.

| | ISO 8583 | REST/JSON |
| --- | --- | --- |
| Encoding | Compact binary or ASCII fields with bitmaps | Text, self-describing |
| Transport | Persistent TCP/TLS connections, often via leased lines or VPN | HTTPS |
| Use | Network and issuer-facing authorization, terminals | Merchant-facing APIs, gateways |
| Correlation | Fields such as STAN and retrieval reference number | Idempotency keys, request IDs |
| Variants | Each network and processor defines its own profile | Vendor-specific schemas |

Merchants rarely build ISO 8583 directly. A gateway usually translates REST requests to ISO 8583 or network-specific messages. Never assume field meanings from a generic example. Use the applicable specification.

---

### 25. How do refunds, chargebacks, and the dispute process work?

A **refund** is initiated by the merchant. A **chargeback** is initiated by the cardholder through the issuer, usually after a claim such as fraud, goods not received, or a duplicate charge.

Typical lifecycle:

1. The cardholder disputes with the issuer, which selects a reason code.
2. The issuer sends a chargeback to the acquirer, and funds (plus a fee) are debited from the merchant.
3. The merchant either accepts the dispute or submits evidence (representment): receipts, delivery proof, logs, customer communication, 3-D Secure results.
4. The issuer may accept the evidence or escalate to pre-arbitration or arbitration through the network.

Design points: store evidence at transaction time (IP, device, delivery confirmation, authentication results), track dispute deadlines (they differ by network and reason code, so check current rules), expose disputes in a workflow with due dates, and monitor the chargeback ratio, because networks run monitoring programs that can lead to fines or loss of processing. Reduce disputes with clear billing descriptors, easy refunds, and 3-D Secure where it fits. Post a ledger entry for each dispute and refund step.

---

### 26. What are recurring payments and card-on-file (merchant-initiated) transactions?

A **customer-initiated transaction (CIT)** happens when the customer is present and actively pays. A **merchant-initiated transaction (MIT)** is a charge the merchant triggers later under an agreement, such as subscriptions, installments, or usage billing.

Network rules require flagging stored-credential transactions correctly: the first transaction (customer present, with authentication where required) stores the credential and the customer's consent, and later transactions carry an indicator and a reference to the initial transaction. Handle expiring cards (account updater services or network tokens), retries for soft declines under allowed rules, notifications before billing, and easy cancellation.

---

## Advanced Level

### 27. How do you design a payment service for an online checkout?

1. **API**: `POST /payments` with an idempotency key, an order reference, an amount in minor units, a currency, and a token or payment method reference (never raw card data on your servers, if you can avoid it).
2. **Persist first**: write the payment attempt in `created` state with the key, then call the processor. Do not hold a database transaction open across the network call.
3. **Call the processor** with a stable reference and a timeout. Treat each response as `approved`, `declined`, or `unknown`.
4. **Update state** with a checked transition and publish an event through a transactional outbox, so the database write and the event cannot diverge.
5. **Resolve unknowns**: a background job queries status, uses webhooks, and reconciles with processor reports.
6. **Capture and refund** as separate operations, each idempotent.
7. **Observability**: authorization rate, decline reasons, latency, timeouts, `unknown` count and age, webhook lag, and unmatched reconciliation items. Never log card data.
8. **Security**: TLS, authentication per merchant, secrets in a vault, least-privilege database access, audit logs.

```text
Client -> API (idempotency check) -> payments DB (state=created)
       -> Processor (timeout?) --yes--> state=unknown -> status query/webhook/recon
                               --no---> state=authorized|declined -> outbox -> events
```

Trade-offs to discuss: synchronous vs asynchronous confirmation, one processor vs smart routing with fallback, consistency vs availability when the processor is down, and how to present "pending" to the customer.

---

### 28. How do you handle processor errors, outages, and failover?

Classify errors: **retryable** (network error, 5xx, rate limit), **terminal** (validation, hard decline), and **ambiguous** (timeout after request sent).

- Retry only when safe: idempotent operations with exponential backoff and jitter, bounded attempts and total time.
- Use timeouts everywhere, circuit breakers, and bulkheads so one failing dependency does not exhaust threads or connections.
- Do not retry ambiguous authorizations on a different processor without first resolving the original, or you risk charging twice.
- If you route to multiple processors, store which processor handled each payment, because refunds, captures, and disputes must go to the same one. Tokens may not be portable across processors. Network tokens or a token vault help.
- Degrade gracefully: queue captures, show pending states, and keep order flows working where the business allows.
- Practice failure modes with tests that inject timeouts, duplicate responses, and delayed webhooks.

---

### 29. How do you design a ledger?

A ledger is an append-only record of money movements, designed so that balances can always be explained and audited.

Principles:

- **Double-entry**: every transaction has debit and credit entries that sum to zero per currency.
- **Immutable entries**: never update or delete. Correct mistakes with reversing entries.
- **Integer amounts** with a currency on each entry ([question 8](#8-why-should-money-be-stored-as-integers-and-how-do-you-handle-currencies)).
- **Derived balances**: compute from entries, or maintain a cached balance updated in the same database transaction and verified against entries.
- **Idempotent posting**: a unique key per posting prevents duplicates ([question 13](#13-how-do-you-make-a-payment-api-safe-to-retry-idempotency-keys)).
- **Separate accounts** for customer funds, merchant payables, fees, reserves, chargebacks, and processor clearing.
- **Timestamps** for both the event time and the posting time, plus references to the payment or settlement.

```sql
CREATE TABLE ledger_entries (
  id             bigserial PRIMARY KEY,
  transaction_id uuid        NOT NULL,
  account_id     bigint      NOT NULL,
  direction      text        NOT NULL CHECK (direction IN ('debit', 'credit')),
  amount_minor   bigint      NOT NULL CHECK (amount_minor > 0),
  currency       char(3)     NOT NULL,
  reference      text        NOT NULL,
  created_at     timestamptz NOT NULL DEFAULT now(),
  UNIQUE (transaction_id, account_id, direction)
);

-- Per currency, each transaction must balance
SELECT transaction_id, currency,
       SUM(CASE direction WHEN 'debit' THEN amount_minor ELSE -amount_minor END) AS imbalance
FROM ledger_entries
GROUP BY transaction_id, currency
HAVING SUM(CASE direction WHEN 'debit' THEN amount_minor ELSE -amount_minor END) <> 0;
```

Example: a $100 captured sale with a $3 fee posts debit "processor clearing" 100, credit "merchant payable" 97, credit "fee revenue" 3. When settlement arrives, move the amount from clearing to cash.

---

### 30. How do you keep the database and external events consistent (outbox, sagas)?

You cannot make one atomic transaction across your database and an external payment processor. Use patterns that tolerate failure:

- **Transactional outbox** (see [Microservices](../design-patterns/README.md#34-outbox-pattern)): write the state change and an outbox row in one database transaction. A relay publishes the outbox rows to a queue at least once, and consumers deduplicate.
- **Saga / process manager**: a multi-step flow (authorize, reserve inventory, capture) with compensating actions (void, release, refund) if a later step fails.
- **Idempotent consumers**: every consumer tolerates redelivery.
- **Inbox table** to record processed message IDs.
- **Reconciliation** as the safety net that catches whatever escaped the patterns above.

Be explicit about exactly-once claims. The usual practical goal is at-least-once delivery with idempotent effects.

---

### 31. How do you handle concurrency on balances and payments?

- **Optimistic concurrency** (general treatment in [SQL question 32](../sql/README.md#32-what-are-pessimistic-and-optimistic-locking)): a version column, `UPDATE ... WHERE id = $1 AND version = $2`, retry on zero rows updated.
- **Pessimistic locking**: `SELECT ... FOR UPDATE` on the payment or account row for short transactions.
- **Conditional updates** that encode the invariant (`balance >= amount`).
- **Serializable isolation** for complex invariants, with retry on serialization failures.
- **Ordering**: lock rows in a consistent order to avoid deadlocks, and keep transactions short and free of network calls.
- **Hot accounts** (a merchant or platform account touched by every payment) become a bottleneck. Use ledger entries instead of a single updated row, batch postings, or shard balances.

---

### 32. How should a payment platform handle multi-currency and FX?

Store the original (presentment) currency and amount and the settlement currency and amount. Record the FX rate, its source, and its timestamp. Know whether the merchant, processor, or customer bears FX risk, and whether dynamic currency conversion (DCC) is offered. Round using the currency's exponent and a documented rounding rule. Refunds usually refund the original currency amount, so FX movements between sale and refund can leave the merchant with a gain or a loss. Keep the ledger per currency and convert only at defined points.

---

### 33. How do you handle compliance, privacy, and security beyond PCI DSS?

- **PCI DSS** for card data ([question 19](#19-what-is-pci-dss-and-what-is-in-scope)).
- **Data privacy** laws (for example GDPR and CCPA) cover personal data such as names, emails, and addresses. Apply data minimization, retention limits, and deletion or anonymization procedures, while respecting financial record-keeping obligations.
- **AML/KYC** obligations apply to many money-movement businesses (onboarding checks, sanctions screening, transaction monitoring).
- **Secure engineering**: encrypt in transit and at rest, manage keys with an HSM or KMS, separate duties, use least-privilege access, audit logs, and signed webhooks and API requests.
- **Secrets**: never in source code, logs, or client apps (see [Security question 40](../security/README.md#40-how-should-secrets-and-keys-be-managed)).
- **Key rotation and incident response** plans that are tested.

Which obligations apply depends on your role (merchant, PayFac, processor, money transmitter), your regions, and your contracts. Ask compliance and legal teams instead of guessing.

---

### 34. How do payment facilitators, marketplaces, and split payments work?

A marketplace or platform collects money on behalf of multiple sellers. Models include acting as a payment facilitator (sub-merchants under the facilitator's merchant account) or using a provider's connected-account product, where the provider handles onboarding, KYC, and payouts. Design concerns: onboarding and KYC, splitting a payment into seller payables, platform fee, and taxes, delayed payouts and reserves for refund and chargeback risk, who is liable for disputes, and ledger accounts for each seller. Regulatory treatment (for example, whether you hold customer funds) varies by jurisdiction, so consult compliance.

---

### 35. A customer was charged, but the order shows unpaid. How do you investigate?

1. Collect identifiers: order ID, payment ID, idempotency key, processor reference, authorization code, amount, and time.
2. Check your payment record and state history. Was a request sent? What was the response or error?
3. Query the processor (API or dashboard) for the transaction status. Compare amount, currency, and state.
4. Check webhook logs: was the event delivered, rejected (signature, 5xx), or delayed?
5. Determine the cause: timeout stored as failure, webhook handler bug, database update failure after the processor call, or a duplicate or partial capture.
6. Repair through an auditable path: update the payment state with a checked transition, post missing ledger entries, notify the customer, or void/refund if the order cannot be fulfilled. Make sure the repair cannot create a second charge.
7. Prevent recurrence: add the missing reconciliation rule, alert, or idempotency guard, and write a postmortem.

---

### 36. What are common failure scenarios, and how should the system respond?

| Scenario | Risk | Mitigation |
| --- | --- | --- |
| Timeout after sending an authorization | Unknown outcome, hold on the card | `unknown` state, status query, reversal, reconciliation |
| Client retries the same request | Duplicate charge | Idempotency keys, unique constraints |
| Webhook delivered twice or out of order | Double processing, stale state | Event ID dedupe, re-fetch current state |
| Webhook never delivered | Order stuck unpaid | Polling or reconciliation backfill |
| Crash after the processor approves but before the database commit | Charged but no record | Persist the attempt first, then resolve by status query |
| Capture after authorization expiry | Failed capture | Track the expiry, re-authorize if allowed |
| Refund exceeds the captured amount | Money loss | Validate against captured minus refunded, in a transaction |
| Currency or rounding mismatch | Reconciliation breaks | Integer minor units, per-currency ledger |
| Processor outage | Lost sales | Timeouts, circuit breakers, queued or fallback routing |
| Card data in logs | PCI incident | Log scrubbing, structured logging with allowlists, scanning |
| Chargeback spike | Monitoring program penalties | Fraud controls, dispute workflow, alerts |

---

### 37. How would you test a payment integration?

- **Unit tests** for state transitions, money math, and signature verification.
- **Contract and integration tests** against the provider's sandbox, using documented test cards and scenarios (approve, decline codes, 3-D Secure challenge, timeouts if supported).
- **Fault injection**: simulate slow or lost responses, duplicate webhooks, out-of-order events, and processor 5xx errors.
- **Concurrency tests**: fire the same idempotency key in parallel and assert one charge.
- **Reconciliation tests** with sample settlement files, including partial captures, refunds, and chargebacks.
- **Property tests** for ledger invariants (every transaction balances, balances are never negative where forbidden).
- **Production safeguards**: canary releases, feature flags, alerting on authorization rate, and a small real-money smoke test.

---

### 38. How do you discuss Fiserv or any specific processor in an interview?

Prepare by reading the product's current public documentation, then speak in terms of general mechanisms and mark what you verified. Useful public starting points are the developer portals such as [Fiserv Developer](https://fiserv.dev/), the Commerce Hub documentation, and the [Clover developer docs](https://docs.clover.com/). From these, identify: the customer type (enterprise, small business, bank), the channels (e-commerce, card-present, mobile), the API style (REST, terminal protocols, hosted pages), authentication, webhook and event model, request ID and retry semantics, sandbox and certification process, and reporting and settlement files. When asked about specifics you cannot confirm, say what you would verify in the documentation and with the team, and what general design you would use in the meantime.

---

## Related Topics

- [Security](../security/README.md)
- [Microservices](../microservices/README.md)
- [PostgreSQL](../postgresql/README.md)
- [SQL](../sql/README.md)
- [System Design](../system-design/README.md)
