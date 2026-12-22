# Behavioral and Technical Leadership Interview Questions and Answers

Questions and model-answer outlines for senior, lead, and staff-track full-stack interviews. The guide covers answer structure, introductions and project walkthroughs, technical leadership scenarios, AI-assisted development in 2026, compensation discussions, questions to ask interviewers, and an interview-day checklist.

Everything in angle brackets, such as `<team size>` or `<metric>`, is a placeholder. Replace it with your own facts. Do not borrow numbers or events from this guide. Interviewers probe details, and invented details fall apart under follow-up questions.

> Related: [Study Guide](../study-guide/README.md) · [System Design](../system-design/README.md) · [AI for Developers](../ai-for-developers/README.md)

## Table of Contents

- [How to Answer Behavioral Questions](#how-to-answer-behavioral-questions)
  - [1. How should I structure answers with STAR or CARL?](#1-how-should-i-structure-answers-with-star-or-carl)
  - [2. How do I pick stories and quantify impact?](#2-how-do-i-pick-stories-and-quantify-impact)
  - [3. What are the most common mistakes in behavioral answers?](#3-what-are-the-most-common-mistakes-in-behavioral-answers)
  - [4. What is a story bank and how do I build one?](#4-what-is-a-story-bank-and-how-do-i-build-one)
- [Introduction and Project Walkthrough](#introduction-and-project-walkthrough)
  - [5. Tell me about yourself](#5-tell-me-about-yourself)
  - [6. Walk me through the architecture of a project you led](#6-walk-me-through-the-architecture-of-a-project-you-led)
  - [7. Why are you leaving your current job?](#7-why-are-you-leaving-your-current-job)
  - [8. Why do you want to join this company?](#8-why-do-you-want-to-join-this-company)
  - [9. How do you explain a career gap?](#9-how-do-you-explain-a-career-gap)
  - [10. How do you explain a change of domain or stack?](#10-how-do-you-explain-a-change-of-domain-or-stack)
- [Technical Leadership](#technical-leadership)
  - [11. How do you lead a team of engineers?](#11-how-do-you-lead-a-team-of-engineers)
  - [12. How do you mentor engineers?](#12-how-do-you-mentor-engineers)
  - [13. How do you delegate work?](#13-how-do-you-delegate-work)
  - [14. How do you build a code review culture and set standards?](#14-how-do-you-build-a-code-review-culture-and-set-standards)
  - [15. How do you prioritize technical debt?](#15-how-do-you-prioritize-technical-debt)
  - [16. How do you estimate and plan work?](#16-how-do-you-estimate-and-plan-work)
  - [17. Tell me about a time you missed a deadline](#17-tell-me-about-a-time-you-missed-a-deadline)
  - [18. How do you handle disagreement with a manager or architect?](#18-how-do-you-handle-disagreement-with-a-manager-or-architect)
  - [19. How do you resolve conflict between two engineers?](#19-how-do-you-resolve-conflict-between-two-engineers)
  - [20. How do you handle an underperforming engineer?](#20-how-do-you-handle-an-underperforming-engineer)
  - [21. How do you approach hiring and interviewing?](#21-how-do-you-approach-hiring-and-interviewing)
  - [22. How do you onboard a new engineer?](#22-how-do-you-onboard-a-new-engineer)
  - [23. How do you drive architectural decisions?](#23-how-do-you-drive-architectural-decisions)
  - [24. How do you work with product managers and stakeholders?](#24-how-do-you-work-with-product-managers-and-stakeholders)
  - [25. Tell me about a time you said no](#25-tell-me-about-a-time-you-said-no)
  - [26. How do you handle ambiguous requirements?](#26-how-do-you-handle-ambiguous-requirements)
  - [27. Tell me about a production incident you handled](#27-tell-me-about-a-production-incident-you-handled)
  - [28. What does a good blameless postmortem look like?](#28-what-does-a-good-blameless-postmortem-look-like)
  - [29. How do you run on-call for a team?](#29-how-do-you-run-on-call-for-a-team)
  - [30. How do you handle a security or compliance incident?](#30-how-do-you-handle-a-security-or-compliance-incident)
  - [31. How do you approach migrating a legacy system?](#31-how-do-you-approach-migrating-a-legacy-system)
  - [32. How do you decide between build and buy?](#32-how-do-you-decide-between-build-and-buy)
  - [33. How do you reduce AWS cost without hurting reliability?](#33-how-do-you-reduce-aws-cost-without-hurting-reliability)
  - [34. Give an example of ownership beyond your team](#34-give-an-example-of-ownership-beyond-your-team)
  - [35. How does leading in a client or consulting company differ from a product company?](#35-how-does-leading-in-a-client-or-consulting-company-differ-from-a-product-company)
  - [36. How do you manage a remote or distributed team?](#36-how-do-you-manage-a-remote-or-distributed-team)
  - [37. How do you influence without authority?](#37-how-do-you-influence-without-authority)
- [AI-Assisted Development](#ai-assisted-development)
  - [38. How do you use Copilot, Cursor, Kiro, and agents responsibly?](#38-how-do-you-use-copilot-cursor-kiro-and-agents-responsibly)
  - [39. How do you review AI-generated code?](#39-how-do-you-review-ai-generated-code)
  - [40. What do you never delegate to AI?](#40-what-do-you-never-delegate-to-ai)
  - [41. What are the security and IP risks of AI tools?](#41-what-are-the-security-and-ip-risks-of-ai-tools)
  - [42. How do you measure productivity gains from AI tools?](#42-how-do-you-measure-productivity-gains-from-ai-tools)
  - [43. How do you set AI usage guidelines for a team?](#43-how-do-you-set-ai-usage-guidelines-for-a-team)
  - [44. What is a prompt-driven or spec-driven workflow?](#44-what-is-a-prompt-driven-or-spec-driven-workflow)
  - [45. How do you test AI-written code?](#45-how-do-you-test-ai-written-code)
  - [46. How do you handle hallucinations?](#46-how-do-you-handle-hallucinations)
  - [47. How do you use AI for PR descriptions, review comments, and CI fixes?](#47-how-do-you-use-ai-for-pr-descriptions-review-comments-and-ci-fixes)
  - [48. How do you keep junior engineers growing when AI writes much of the code?](#48-how-do-you-keep-junior-engineers-growing-when-ai-writes-much-of-the-code)
- [Salary, Notice Period, and Negotiation](#salary-notice-period-and-negotiation)
  - [49. How do you answer expected salary questions?](#49-how-do-you-answer-expected-salary-questions)
  - [50. How do you handle notice period questions?](#50-how-do-you-handle-notice-period-questions)
  - [51. How do you handle a counter-offer from your current employer?](#51-how-do-you-handle-a-counter-offer-from-your-current-employer)
  - [52. How do you evaluate and negotiate an offer?](#52-how-do-you-evaluate-and-negotiate-an-offer)
  - [53. What is different for India-based and global remote roles?](#53-what-is-different-for-india-based-and-global-remote-roles)
- [Questions to Ask the Interviewer](#questions-to-ask-the-interviewer)
  - [54. Which questions should I ask the interviewer?](#54-which-questions-should-i-ask-the-interviewer)
  - [55. Which red flags should I watch for?](#55-which-red-flags-should-i-watch-for)
- [Interview Day Checklist](#interview-day-checklist)
  - [56. What should I do the day before and the day of the interview?](#56-what-should-i-do-the-day-before-and-the-day-of-the-interview)

---

## How to Answer Behavioral Questions

### 1. How should I structure answers with STAR or CARL?

Both frameworks keep you from rambling. Pick one and use it consistently.

- **STAR**: Situation, Task, Action, Result.
- **CARL**: Context, Action, Result, Learning. It is shorter and adds the learning, which senior interviewers value.

Time split for a 2 to 3 minute answer:

| Part | Share | Content |
|------|-------|---------|
| Situation or context | 15% | One or two sentences: team, system, constraint, stakes |
| Task | 5% | What you specifically owned |
| Action | 50% | What you did, in order, with the reasoning behind each choice |
| Result | 20% | Measured outcome, plus what happened afterward |
| Learning | 10% | What you would do differently |

Rules that matter at the senior level:

- Say "I" for your decisions and "we" for team outcomes. Interviewers are scoring your contribution.
- Spend most of the time on actions and the reasoning behind them. Reasoning shows seniority.
- End with the result and stop. Let the interviewer ask follow-ups.

Example opening: "At `<company>`, our `<service>` was missing its `<SLO>` during `<period>`. I was the tech lead for the team of `<N>` and owned the fix."

### 2. How do I pick stories and quantify impact?

Pick stories that prove a competency, not stories that are merely interesting.

Competencies interviewers usually map to at lead level:

- Technical depth and judgment
- Ownership and bias for action
- Mentoring and growing others
- Conflict and disagreement
- Delivering under ambiguity and deadlines
- Quality, reliability, and incident handling
- Influence across teams and stakeholders
- Learning and adaptability, including AI tooling

Choosing stories:

- Prepare 6 to 8 stories and reuse each for 2 to 3 different questions.
- Prefer stories from the last 3 years, with at least one failure and one conflict.
- Prefer stories where you made a hard decision with trade-offs, not ones where everything went smoothly.

Quantifying impact. Use only numbers you can defend:

- Latency, error rate, or uptime: "p95 went from `<X>` to `<Y>`".
- Delivery: lead time, release frequency, number of rollbacks, build time.
- Cost: monthly cloud spend before and after.
- People: engineers mentored, promotions, onboarding time, hires made.
- Business: conversion, support tickets, revenue protected, with the source of the number.

If you lack a precise number, give an honest range or a direction ("roughly halved, based on our dashboard") and say how you measured it. Never invent a figure.

### 3. What are the most common mistakes in behavioral answers?

- Describing the team's work without saying what you did.
- Telling a story with no result, or a result with no number or evidence.
- Spending 80% of the time on background and 20% on action.
- Blaming a former manager, colleague, or company.
- Choosing a story where you were never at risk, so there is no judgment to evaluate.
- Giving a "failure" story that is secretly a strength ("I work too hard").
- Reciting a memorized script. Interviewers notice and a follow-up question breaks it.
- Skipping the learning. A senior candidate should show changed behavior.
- Going past 3 minutes without a checkpoint. Pause and ask, "Should I go deeper on the design or on the people side?"
- Confidential details. Describe the pattern and the outcome without naming client data, internal tools, or exact figures covered by NDA.

### 4. What is a story bank and how do I build one?

A story bank is a table of 6 to 8 prepared stories, each tagged with the competencies it proves. Fill it in before interviews and review it the morning of each one.

Copy this template and fill it in:

| # | Title | Situation | Action (your decisions) | Result | Metrics (source) | Competencies proven | Follow-up risks |
|---|-------|-----------|-------------------------|--------|------------------|---------------------|-----------------|
| 1 | `<short label>` | `<context, stakes>` | `<3 to 5 key actions>` | `<outcome>` | `<number and where it came from>` | `<e.g. ownership, conflict>` | `<what they will probe>` |
| 2 | | | | | | | |
| 3 | | | | | | | |
| 4 | | | | | | | |
| 5 | | | | | | | |
| 6 | | | | | | | |

Suggested coverage so no common question is uncovered:

| Theme | Story to prepare |
|-------|------------------|
| Failure or mistake | A decision that went wrong and what you changed |
| Conflict | Disagreement with a peer, architect, or manager |
| Underperformer or difficult person | Coaching with a specific outcome |
| Production incident | Your role, timeline, fix, prevention |
| Large technical decision | Trade-offs, alternatives rejected, outcome |
| Delivery under pressure | Scope cut or deadline renegotiated |
| Influence | Persuading without formal authority |
| Mentoring | Someone you grew, with evidence |
| AI-assisted development | A concrete workflow change and its effect |

---

## Introduction and Project Walkthrough

### 5. Tell me about yourself

Aim for 90 seconds to 2 minutes. Use the present, past, future shape: where you are now, how you got here, why this role.

Skeleton for a 12-year MERN, Java, and AWS lead:

1. **Present (30 sec)**: Current title, team size, what you own. "I am a Technical Lead at `<company>`, leading a team of `<N>` building `<product>`. My day-to-day mix is architecture, code review, mentoring, and hands-on work in Node.js, React, and AWS."
2. **Past (45 sec)**: A short arc with one highlight per phase. "I started with about seven years of Java backend work, `<one highlight>`. I then moved to a MERN stack with Node.js as the main backend, where I `<one highlight with a metric>`. On AWS I have built event-driven systems with SNS, SQS, and Lambda, with DynamoDB and SQL Server for storage."
3. **Differentiator (15 sec)**: What makes you useful. "Having worked on both Java and Node.js backends, I choose tools on trade-offs instead of habit. I also use AI-assisted tools such as Kiro, Copilot, and Cursor for tests, PR descriptions, and CI fixes, with human review on everything that ships."
4. **Future (15 sec)**: Why this role. "I am looking for a role where I can own `<scope>`, which is why `<company>` interests me."

Tips:

- Tailor the highlights to the job description. A frontend-heavy role gets React and performance highlights. A platform role gets AWS and reliability highlights.
- Do not walk through every job in order. Choose the 2 or 3 that support the target role.
- End with a hook the interviewer can pull on, such as one project you would like to discuss.

### 6. Walk me through the architecture of a project you led

Interviewers use this to test depth, honesty about your own role, and trade-off thinking. Prepare two projects: one you can draw in 5 minutes and one smaller backup.

Template (draw as you talk, if the format allows):

1. **Problem and users**: What the product does, who uses it, scale in rough terms (`<requests per day>`, `<data volume>`, `<team size>`).
2. **Constraints**: Deadline, budget, compliance, legacy dependencies, team skills.
3. **High-level architecture**: Clients, API layer, services, data stores, async messaging, third parties. Name the real technologies.
4. **Key flows**: Pick one or two, such as a write path and a read path. Include failure handling and idempotency.
5. **Data design**: Why DynamoDB or SQL Server for each workload, key choices, consistency needs.
6. **Non-functional work**: Authentication, observability, deployment pipeline, scaling, cost.
7. **Decisions and alternatives**: Two or three choices where you weighed options and what you rejected.
8. **Your role**: What you designed, what you reviewed, what others owned.
9. **Outcome and hindsight**: Results, what broke, what you would change now.

What interviewers probe:

- "Why this choice and not `<alternative>`?"
- "What happens when the queue backs up, the Lambda times out, or a message is delivered twice?"
- "How did you test and deploy this? How did you roll back?"
- "What was the hardest bug?"
- "Where is the single point of failure?"
- "What would you do differently with today's knowledge?"

Be ready to go one level deeper on any box you draw. If you do not know a detail, say so and explain how you would find out.

For design practice beyond your own projects, see [System Design](../system-design/README.md).

### 7. Why are you leaving your current job?

Give a forward-looking reason that is true. Do not criticize the employer.

Outline:

- Acknowledge what you value about the current role, briefly.
- State the specific thing you are seeking: larger scope, a different problem domain, a product with more scale, a staff-track path, or more architectural ownership.
- Link it to the new role.

Example phrasing: "I have enjoyed my time at `<company>` and learned a lot about `<area>`. I have reached the point where the next step for growth, `<scope or domain>`, is not available there. This role offers it."

Avoid: complaints about pay, manager, or colleagues. If the real reason is a layoff, restructuring, or a bad situation, state the fact plainly and move on: "My team was affected by `<reorganization>`. I used that to `<what you did next>`."

### 8. Why do you want to join this company?

Specific research beats flattery. Prepare three points:

1. **Product or problem**: Something concrete you learned from their product, engineering blog, open-source work, or job description.
2. **Fit with your experience**: Where your background solves their stated problem.
3. **Growth**: What you want to learn or own there.

Example phrasing: "Your engineering blog describes `<problem>`. I have worked on a similar problem with `<tech>`. I would like to take that further at your scale."

Avoid generic answers such as "great culture" or "good brand". If you cannot find specifics, ask the interviewer the question back in the Q&A section.

### 9. How do you explain a career gap?

- State the gap factually and briefly: "I took `<duration>` away from full-time work for `<reason>`."
- You do not owe medical or family details. A one-line reason is enough.
- Show what stayed current: courses, side projects, open-source contributions, freelance work, interview preparation, and tools such as current AI-assisted workflows.
- End with readiness: "I am now fully available and focused on `<role type>`."

Do not apologize or over-explain. Keep it under 30 seconds and move on. Check that your resume dates match what you say.

### 10. How do you explain a change of domain or stack?

For example, moving from Java to Node.js, or from one industry to another.

- Frame the move as deliberate, with a reason: a product need, a team decision, or a preference.
- Separate transferable skills (system design, data modeling, concurrency, testing, API design) from tool-specific skills.
- Give evidence that you ramped up quickly: how long it took to ship, what you shipped, and what you did to close gaps.
- Show your Java background as an asset: stronger typing discipline, JVM performance understanding, and experience with enterprise patterns inform your Node.js and TypeScript code.

Example phrasing: "The move from Java to Node.js was driven by `<reason>`. The concepts carried over. The first month I focused on the event loop, async error handling, and the ecosystem. I shipped `<first deliverable>` within `<time>`."

---

## Technical Leadership

For each question below, the outline uses placeholders. Bring your own story and keep to the structure from question 1.

### 11. How do you lead a team of engineers?

Outline:

- **Set direction**: Make sure every engineer knows the goal, the priorities, and what "done" means. Write them down.
- **Create clarity on ownership**: Each component, service, and on-call area has an owner.
- **Run light, regular rituals**: Planning, a short standup, retros that produce action items, and 1:1s.
- **Adjust leadership style**: Give more guidance to newer engineers, more autonomy to experienced ones.
- **Stay technical**: Review designs and PRs, pair on hard problems, and write code on the critical path without becoming the bottleneck.
- **Protect the team**: Shield them from churn, push back on unrealistic scope, and give credit publicly.

Evidence to include: team size `<N>`, the outcomes the team delivered, retention or growth of people, and one example where you changed your approach after feedback.

### 12. How do you mentor engineers?

Outline:

- Start with the person's goals and current level. Write a short growth plan, reviewed every `<quarter>`.
- Use real work as the vehicle: stretch assignments with support, pairing, design reviews where they present.
- Give specific, timely feedback. Use observation and impact, not labels.
- Teach how to think, not only what to do: ask "What options did you consider?" before offering an answer.
- Step back as they improve: pair, then review, then delegate.

Example phrasing: "One engineer wanted to grow into design ownership. I had them write the design doc for `<feature>`, reviewed it with questions, and let them present it. They later led `<next project>` on their own."

Measure mentoring by outcomes: scope owned, promotions, quality of their PRs and designs, and reduced dependence on you.

### 13. How do you delegate work?

Outline:

- Delegate outcomes, not task lists. State the goal, constraints, deadline, and level of autonomy.
- Match the task to the person: a stretch for growth, a safe task for a critical deadline.
- Agree on checkpoints, such as a design review before building and a mid-point demo. Do not hover.
- Stay accountable. If it fails, you own the result and the fix.
- Resist taking the work back when it slows down. Coach instead.

What you keep: decisions with large blast radius, sensitive stakeholder conversations, and ambiguous work where your context is needed. Everything else is a candidate for delegation.

A common probe: "What if they deliver something below your standard?" Answer: give specific feedback against agreed criteria, fix the cause (unclear brief, missing skill, missing context), and only then consider redoing it.

### 14. How do you build a code review culture and set standards?

Outline:

- **Standards in writing**: A short contributing guide, linters, formatters, and a PR template. Automate style so reviews focus on design.
- **What reviewers look for**: Correctness, tests, readability, security, error handling, performance, and backward compatibility.
- **Size and speed**: Small PRs, a response-time expectation such as `<one working day>`, and reviewers rotated, not concentrated in one person.
- **Tone**: Comment on code, not people. Ask questions. Label comments (blocking, suggestion, nit).
- **Everyone reviews**: Juniors review seniors' code. It spreads knowledge and removes hierarchy.
- **Shared learning**: Turn repeated review comments into lint rules, templates, or docs.

Signals that it works: shorter review time, fewer defects reaching production, and more people able to change any part of the codebase.

If asked about disagreement in reviews: agree on a tiebreak (the owner decides, or a short call), and record the decision in the style guide.

### 15. How do you prioritize technical debt?

Outline:

- **Make it visible**: Keep a debt register with the item, the impact, the cost of delay, and a rough effort.
- **Prioritize by impact**: Production incidents it causes, developer time lost, security or compliance risk, and blocked roadmap items.
- **Connect to business language**: "This module causes `<N>` incidents per quarter and slows every feature in `<area>` by `<estimate>`".
- **Fund it continuously**: Reserve a fixed share of each sprint, for example `<10 to 20 percent>`, and attach debt work to features that touch the same code (the boy-scout rule, applied deliberately).
- **Big items get their own project**: Write a short proposal with scope, risk, and a measurable result.
- **Do not rewrite by default**: Prefer incremental refactoring behind tests.

Example phrasing: "I do not ask for a debt sprint. I show product the cost in lead time and incidents, and we agree on a standing allocation."

### 16. How do you estimate and plan work?

Outline:

- Break work into pieces small enough to estimate, ideally a few days each.
- Use ranges and confidence levels, not single numbers. Call out unknowns and time-box spikes to remove them.
- Estimate as a team. Include testing, review, deployment, and migration, which are commonly forgotten.
- Add buffer for interruptions and on-call. Use past velocity or cycle time as a reality check.
- Track actual versus estimate and review the gap during retros.
- Re-plan when facts change, and tell stakeholders early.

Example phrasing: "I give a range with assumptions: `<X to Y weeks>` assuming `<dependency>` is ready. If the assumption fails, the range shifts, and I will tell you when I know."

Stakeholders often push for one date. Offer options: reduce scope, add people (with a realistic ramp-up cost), or move the date.

### 17. Tell me about a time you missed a deadline

Choose a real miss where you took responsibility and improved.

Structure:

- **Situation**: What was committed, to whom, and why the date mattered.
- **Cause**: The honest root cause, such as an underestimated dependency, scope growth, or a late discovery. Not "the team was slow".
- **Action**: When you noticed, how soon you told stakeholders, the options you presented (cut scope, move date, add help), and what was chosen.
- **Result**: What shipped, when, and the impact on the business.
- **Learning**: A concrete process change, such as earlier spikes, a risk review in planning, or weekly forecasts.

Key point: show that you raised the risk early. Interviewers are not judging the miss as much as how you handled communication and recovery.

### 18. How do you handle disagreement with a manager or architect?

Outline:

1. **Understand first**: Ask questions to learn their constraints and context. You may be missing something.
2. **Bring evidence**: A prototype, benchmark, incident data, or a short trade-off comparison.
3. **Disagree privately and respectfully**, then raise the issue in the proper forum, such as a design review, if it is not resolved.
4. **Offer options**: Propose a time-boxed experiment or a reversible step.
5. **Commit once decided**: If the decision goes against you, support it fully and record your concerns in the ADR. Review the result later using agreed metrics.
6. **Escalate only when needed**: For safety, security, or legal issues, escalate even when overruled.

Example phrasing: "I laid out the options and the risks as I saw them. We decided on `<their option>`. I committed to it and we agreed to revisit at `<date>` with `<metric>`."

Show humility. Include an example where you were wrong, if you have one.

### 19. How do you resolve conflict between two engineers?

Outline:

- Talk to each person separately first. Listen for facts, interests, and what each wants as an outcome.
- Separate the technical disagreement from the personal friction.
- For technical disputes: define the decision criteria together, compare options against them, or run a small experiment. If still stuck, the owner or the lead decides and explains why.
- For personal friction: bring both together, focus on specific behaviors and the impact on the work, and agree on working norms.
- Follow up after a week or two. Involve the manager or HR if the behavior crosses a line.

Do not take sides publicly and do not let it fester. Show that you acted early.

### 20. How do you handle an underperforming engineer?

Outline:

1. **Define the gap**: Compare against expectations for the level, using specific examples (missed commitments, review quality, defect rates).
2. **Have a direct conversation early**: Share the observations, ask for their view, and listen. Look for causes: unclear expectations, skill gaps, personal issues, wrong role, motivation.
3. **Agree on a plan**: Specific goals, support (pairing, training, smaller tasks), and a timeline with check-ins.
4. **Give frequent feedback and document it**.
5. **Decide**: If performance improves, recognize it. If not, work with your manager and HR on the formal process, fairly and respectfully.

Example phrasing: "I assume capability and look for the blocker first. In my experience most gaps are expectations or context, and those are fixable quickly."

Avoid: public criticism, vague feedback, and surprising the person with a poor review.

### 21. How do you approach hiring and interviewing?

Outline:

- **Define the role**: Level, skills, and the traits the team needs. Write a scorecard before interviewing.
- **Structured process**: The same questions per level, a mix of coding, design, and behavioral rounds, and written feedback before the debrief to avoid anchoring.
- **Evaluate signals, not trivia**: Problem solving, communication, code quality, learning ability, and how they handle hints.
- **Candidate experience**: Clear schedule, respectful tone, and timely decisions.
- **Reduce bias**: Diverse panels, consistent rubric, and "what evidence do we have?" in debriefs.
- **Take-homes and live coding**: Keep them short and realistic, and decide in advance how AI tools are treated.

Bring your own numbers: how many interviews you have conducted, what you changed in the process, and one hire you are proud of.

### 22. How do you onboard a new engineer?

Outline:

- Before day one: Access, hardware, accounts, a buddy, and a first-week plan.
- First week: Architecture overview, local setup that works in under `<a day>`, and a small real change shipped to production.
- First 30, 60, 90 days: Increasing scope, with written goals and weekly 1:1s.
- Documentation: A README, runbooks, an architecture diagram, and a glossary. New joiners fix the docs they find wrong.
- Feedback loop: Ask what was confusing and improve the process each time.

Metric: time to first merged PR and time to first independent feature.

### 23. How do you drive architectural decisions?

Outline:

- **Write it down**: Use an RFC for large, cross-team changes and an ADR (architecture decision record) for decisions made.
- **RFC content**: Problem, goals and non-goals, options considered, trade-offs, a recommendation, risks, rollout plan, and open questions.
- **ADR content**: Title, status, context, decision, consequences. Store it in the repo next to the code.
- **Get input early**: Share a draft with the people affected. Set a review window, such as `<one week>`.
- **Decide with a clear owner**: Seek consensus, but make sure someone is accountable for the final call.
- **Prefer reversible decisions**: Use two-way-door thinking. Take extra care on one-way doors such as data stores and public APIs.
- **Review the outcome**: Revisit after launch and mark the ADR as superseded when things change.

Trade-off dimensions to cite: correctness, complexity, cost, time to deliver, team skills, operability, and reversibility.

For architecture topics to practice, see [System Design](../system-design/README.md) and [Microservices](../microservices/README.md).

### 24. How do you work with product managers and stakeholders?

Outline:

- Understand the goal behind the request. Ask what problem it solves and how success is measured.
- Share engineering constraints early, in terms of risk, cost, and time, not jargon.
- Offer options with trade-offs: a smaller first release, a phased plan, or a different approach that achieves the same outcome.
- Keep communication regular and predictable: a short weekly update with progress, risks, and decisions needed.
- Be honest when dates slip, and early.
- Build trust through delivery. Over time, product relies on your judgment.

Example phrasing: "When a request arrives, I ask what outcome we want. Often there is a cheaper way to learn the same thing."

### 25. Tell me about a time you said no

Pick a case where saying no protected something real: reliability, security, team capacity, or long-term cost.

Structure:

- **Request**: What was asked and by whom.
- **Why no**: The specific risk or cost, with evidence.
- **How**: You said no to the approach, not the person, and offered an alternative: a smaller scope, a later date, or a different solution.
- **Outcome**: The decision and the result, including how the relationship fared.

Example phrasing: "I could not commit to `<scope>` by `<date>` without skipping `<testing or security work>`. I proposed `<reduced scope>` by that date and the rest in the following release."

Also show that you say yes often. Interviewers are checking for judgment, not obstruction.

### 26. How do you handle ambiguous requirements?

Outline:

- Clarify the goal, users, constraints, and success criteria through questions. Write down assumptions and share them.
- Identify the riskiest unknown and test it first, with a spike, prototype, or a conversation with users.
- Slice the work so the first release delivers value and reveals more information.
- Choose reversible designs where requirements are unstable. Avoid premature generalization.
- Set a decision date. Ambiguity that never resolves needs a stakeholder decision.
- Confirm in writing: a short spec or a ticket with acceptance criteria.

Example phrasing: "I write the assumptions at the top of the ticket and ask product to confirm. Wrong assumptions surface in days, not weeks."

AI tools can help draft specs and question lists, but the decisions stay with people.

### 27. Tell me about a production incident you handled

Choose an incident where you had a meaningful role. Interviewers want to see calm, structure, communication, and learning.

Incident response outline:

1. **Detect**: How you learned of it (alert, customer report). Declare an incident and set severity.
2. **Roles**: An incident commander coordinates, a lead investigates, and a communicator updates stakeholders on a fixed cadence. One person should not do all three.
3. **Mitigate first**: Roll back, disable a feature flag, scale up, or fail over. Restore service before finding the root cause.
4. **Investigate**: Check recent deploys, dashboards, logs, traces, and dependencies. Form a hypothesis and test it.
5. **Communicate**: Regular updates to stakeholders and support with what is known, what is unknown, and the next update time.
6. **Resolve and verify**: Confirm recovery with metrics, not guesses.
7. **Follow up**: Postmortem within `<a few days>`, with tracked action items.

Story structure: timeline with timestamps, your specific decisions (for example, choosing rollback over a forward fix), the impact (duration, users affected, from your own data), the root cause, and what changed afterward.

Possible AWS examples to adapt: SQS backlog growth, Lambda throttling or timeouts, DynamoDB hot partitions or throttled capacity, or SQL Server blocking and slow queries. Use only what you actually experienced.

### 28. What does a good blameless postmortem look like?

A blameless postmortem asks "how did the system allow this?" and not "who made the mistake?". People who fear blame hide information.

Principles:

- Focus on systems, processes, and conditions.
- Assume everyone acted with good intentions and the information they had.
- Produce action items with owners and dates.
- Share the document widely.

Template:

```markdown
# Postmortem: <short title>

- Date of incident: <date>
- Authors: <names>
- Status: <draft | reviewed | actions complete>
- Severity: <level>

## Summary
<Two or three sentences: what happened, impact, duration.>

## Impact
- Users or customers affected: <number or description>
- Duration: <start to end>
- Business impact: <e.g. failed orders, support tickets>

## Timeline (all times in <timezone>)
- <time> Detection: <how it was detected>
- <time> Response begins: <who>
- <time> Mitigation: <action>
- <time> Resolved: <how verified>

## Root Cause and Contributing Factors
<Technical cause, plus conditions that let it reach production or go undetected.>

## What Went Well
- <item>

## What Went Poorly
- <item>

## Where We Got Lucky
- <item>

## Action Items
| Action | Type (prevent, detect, mitigate) | Owner | Due date | Ticket |
|--------|----------------------------------|-------|----------|--------|
| <action> | <type> | <name> | <date> | <link> |

## Lessons Learned
<What the team changed in its understanding.>
```

Good postmortems include detection gaps (why did alerts not fire sooner?) and avoid "human error" as a root cause. Ask why the system allowed the error.

### 29. How do you run on-call for a team?

Outline:

- **Fair rotation**: Primary and secondary, handoffs with notes, and compensation or time off in line with company policy.
- **Actionable alerts**: Every page has a runbook link. Alert on symptoms (error rate, latency, queue age) rather than every cause. Review noisy alerts weekly and delete or tune them.
- **Runbooks and dashboards**: Kept current, tested by new joiners.
- **Escalation paths**: Clear and documented.
- **Reduce toil**: Track pages per shift and fix the top repeated causes.
- **Protect people**: Avoid burnout, and give recovery time after a bad night.
- **Shadowing**: New engineers shadow before taking a shift.

Metrics: pages per week, time to acknowledge, time to mitigate, percentage of pages that needed action.

### 30. How do you handle a security or compliance incident?

Outline:

1. **Contain**: Revoke or rotate exposed credentials, isolate affected systems, and block the attack path. Preserve evidence such as logs.
2. **Engage the right people**: The security team, legal, and management. Do not handle a suspected breach alone or quietly.
3. **Assess scope**: What data, which users, which time window.
4. **Notify**: Follow company policy and applicable legal notification rules. Legal and compliance teams decide external notifications.
5. **Remediate**: Fix the root cause, patch, add detection.
6. **Review**: Blameless postmortem focused on prevention, and verify controls.

Examples of preventive practice: secrets in a manager and not in code, least-privilege IAM roles, dependency scanning, secret scanning in CI, audit logging, and regular access reviews. See [Security](../security/README.md).

Be honest if you have not handled a major breach. Describe a near-miss or a smaller finding, such as a leaked key found in a repository, and the steps taken.

### 31. How do you approach migrating a legacy system?

Outline:

- **Justify it**: State the problem (cost, risk, speed, end of support) and the success measures. Avoid a rewrite for its own sake.
- **Understand the current system**: Map dependencies, data flows, hidden behavior, and the actual usage.
- **Prefer incremental**: The strangler fig pattern, routing slices of traffic to the new system while the old one keeps running.
- **Protect behavior**: Characterization tests, contract tests, and shadow traffic or dual-run comparison.
- **Plan data migration**: Backfill, dual writes or change data capture, validation, and a tested rollback.
- **Cut over gradually**: Feature flags, canary releases, and clear exit criteria for decommissioning the old system.
- **Keep the business moving**: Continue delivering features while migrating, and communicate progress.

Common risks to name: undocumented behavior, data inconsistencies, long dual-running periods, and team fatigue. For example, moving Java services to Node.js, or SQL Server workloads to DynamoDB, requires a clear reason and a data model rework, not a lift and shift.

See [Microservices](../microservices/README.md) for the strangler fig pattern.

### 32. How do you decide between build and buy?

Outline:

- Is this a differentiator for the business? Build what makes you different. Buy commodity capabilities such as authentication, email, and payments, unless there is a strong reason.
- **Total cost of ownership**: License or usage fees compared with engineering time to build, operate, secure, and maintain over `<3 years>`.
- **Time to value**: How soon does it need to work?
- **Fit and flexibility**: Customization limits, integration effort, and data export options.
- **Risk**: Vendor lock-in, vendor stability, security and compliance posture, and service-level agreements.
- **Team capacity and skills**: Who will run it at 2 a.m.?
- **Exit plan**: How hard would it be to switch?

Document the decision in an ADR. Review it when scale or pricing changes. Include open source in the options: it is a third path with its own maintenance cost.

### 33. How do you reduce AWS cost without hurting reliability?

Outline:

- **Measure first**: Cost Explorer, tags per team and service, and budgets with alerts. You cannot cut what you cannot attribute.
- **Find the largest line items** and handle them first.
- **Right-size**: Match compute and memory to actual use. For Lambda, tune memory and timeout using measured runs, and check whether cost per invocation improves with more memory.
- **Storage and data transfer**: S3 lifecycle policies, cleaning up unused snapshots and logs, reducing cross-AZ and internet egress traffic, and log retention limits.
- **DynamoDB**: Choose on-demand or provisioned capacity based on traffic shape, fix hot partitions, use TTL for expiring data, and avoid scans.
- **Messaging**: Use SQS batching and long polling to reduce empty receives, and set sensible retry and dead-letter settings.
- **Commitments**: Savings Plans or reserved capacity for steady workloads, after usage is stable.
- **Remove waste**: Idle environments, orphaned resources, and over-provisioned non-production systems with schedules.
- **Guardrails**: Review cost during design reviews and track cost per request or per customer.

State the trade-off: do not cut redundancy or backups that protect availability. Report savings as a before and after from your billing data.

### 34. Give an example of ownership beyond your team

Strong examples:

- Fixing a cross-team problem you noticed, such as a flaky shared pipeline, a confusing API, or an undocumented dependency.
- Writing an RFC or tooling that other teams adopted.
- Joining another team's incident because your service was involved.
- Cleaning up a shared library, runbook, or onboarding doc.

Structure: how you noticed, why it was not strictly your job, how you got buy-in from the owning team, what you delivered, and the broader benefit.

Example phrasing: "No team owned `<shared problem>`, so everyone worked around it. I proposed a fix to the owners, built it with their review, and handed it over with documentation."

Show that you respected the other team's ownership. Taking over without agreement is a negative signal.

### 35. How does leading in a client or consulting company differ from a product company?

Differences to acknowledge honestly:

| Area | Client or consulting | Product company |
|------|---------------------|-----------------|
| Goal | Deliver to a contract and satisfy the client | Build long-term product value |
| Requirements | Often defined by the client, with change requests | Shaped by product and data |
| Time horizon | Project-based | Continuous ownership and iteration |
| Stakeholders | Client contacts plus your own management | Internal product, design, and business |
| Technical decisions | Constrained by the client's stack and policies | More freedom, and more long-term maintenance |
| Success | Delivery, quality, client trust | Business metrics, reliability, adoption |

What transfers: managing expectations, communication discipline, and delivering under constraints. What to show you are ready to adapt to: long-term ownership, living with your own design decisions, working with metrics and experimentation, and deeper involvement in the product.

Example phrasing: "In client work, I learned to surface risk early and in writing. In a product role I would apply that, and add ownership of the product's outcomes after launch."

Do not disparage either model.

### 36. How do you manage a remote or distributed team?

Outline:

- **Write things down**: Decisions, designs, and meeting notes in shared documents. Asynchronous by default.
- **Overlap hours**: Agree on a window for synchronous work and keep meetings inside it.
- **Clear ownership and goals**, so people do not wait for permission across time zones.
- **Regular 1:1s** and a team retro. Remote engineers lose informal feedback, so create it.
- **Strong PR practices**: Descriptions that explain the why, small PRs, and review SLAs that respect time zones.
- **Handoffs**: Written end-of-day notes for follow-the-sun work, and a shared incident process.
- **Inclusion**: Rotate meeting times where possible, and record meetings for those who cannot attend.
- **Trust, not surveillance**: Measure outcomes, not online hours.

Example phrasing: "My default is a written update and a decision log. Meetings are for discussion that needs real-time interaction."

### 37. How do you influence without authority?

Outline:

- **Build credibility** through delivery and helpfulness before you need support.
- **Understand the other person's goals**, and connect your proposal to what they care about.
- **Use evidence**: Data, prototypes, incident history, and customer impact.
- **Make it easy to say yes**: A small pilot, a clear plan, and your own time to help.
- **Gather allies** and pre-wire: talk to key people before the meeting.
- **Write it down**: A concise RFC or one-pager.
- **Give credit** and accept feedback. Adopt good changes to your proposal.

Example phrasing: "I did not have authority over the other team. I ran a two-week pilot on my own service, showed `<result>`, and they adopted it."

---

## AI-Assisted Development

Interviewers in 2026 expect a practical, balanced view. Show real workflows, real limits, and accountability for what ships. For deeper technical material see [AI for Developers](../ai-for-developers/README.md).

### 38. How do you use Copilot, Cursor, Kiro, and agents responsibly?

Outline:

- **Treat AI as a fast, junior collaborator**: It drafts, you decide. You are accountable for every line you merge.
- **Good uses**: Boilerplate, unit test scaffolding, refactoring with tests as a safety net, explaining unfamiliar code, drafting PR descriptions, summarizing diffs, and suggesting fixes for failing CI.
- **Give context**: Specs, relevant files, conventions, and acceptance criteria. Output quality tracks input quality.
- **Work in small steps**: Small diffs are reviewable. Large agent-generated changes are not.
- **Keep a human in the loop** for design, security, data changes, and anything irreversible. Limit agent permissions and run them in a sandbox or branch.
- **Stay current**: Tools and models change quickly, so re-evaluate your workflow regularly.

Example phrasing: "I use Kiro and Copilot daily for `<tasks>`. I always read the diff as if a new hire wrote it, run the tests, and check edge cases before I commit."

Be specific about your own workflow, such as which tool you use for which task and why.

### 39. How do you review AI-generated code?

Review it with at least the same rigor as human code, and often more, because it looks confident and plausible.

Checklist:

- **Does it solve the actual problem?** Compare with the requirement, not with the prompt.
- **Correctness and edge cases**: Null or empty input, concurrency, retries, time zones, large inputs, error paths.
- **Hallucinated APIs and packages**: Verify every function, option, and dependency exists in the version you use. Check package names to avoid typo-squatted or invented packages.
- **Security**: Input validation, authorization checks, injection, secrets handling, unsafe deserialization, and permissive IAM policies.
- **Consistency**: Follows your patterns, naming, error handling, and architecture, not generic examples.
- **Unnecessary code**: Remove dead code, over-abstraction, and duplicated helpers.
- **Tests**: Do they assert real behavior? Do they fail when the code is broken?
- **Performance and cost**: N+1 queries, unbounded loops, scans on DynamoDB, missing indexes.
- **Licensing**: Large verbatim blocks of unknown origin deserve scrutiny.

Run it, do not only read it. Understanding is mandatory: if you cannot explain the code, do not merge it.

### 40. What do you never delegate to AI?

Outline:

- **Accountability and final decisions**: Merge approval, release decisions, and incident calls.
- **Architecture and trade-offs**: AI can list options. You weigh them against context it does not have.
- **Security-critical code without expert review**: Authentication, authorization, cryptography, and payment handling.
- **Secrets and sensitive data**: Never paste credentials, customer data, or confidential material into tools that are not approved for it.
- **People decisions**: Performance feedback, hiring decisions, and difficult conversations. AI can help you prepare, but you own the message.
- **Understanding the system**: Debugging reasoning you cannot follow. Use AI to explore, then verify yourself.
- **Compliance sign-off and legal interpretation**.

Example phrasing: "AI drafts and accelerates. Judgment, ownership, and anything that touches sensitive data or security boundaries stay with a person."

### 41. What are the security and IP risks of AI tools?

Risks:

- **Data leakage**: Source code, credentials, or customer data sent to external services. Mitigate with approved tools, enterprise plans with clear data-handling terms, and redaction.
- **Insecure generated code**: Vulnerable patterns, outdated libraries, or weak defaults. Mitigate with review, SAST, dependency scanning, and tests.
- **Hallucinated or malicious dependencies**: Verify packages before installing.
- **Prompt injection**: An agent that reads untrusted content (issues, web pages, documents) can be steered by instructions hidden in it. Limit tool permissions, require human approval for risky actions, and treat fetched content as data.
- **Over-permissive agents**: Agents with shell, cloud, or production access can do real damage. Use least privilege, sandboxes, and read-only access by default.
- **IP and licensing**: Generated code may resemble licensed code. Check your tool's indemnity and duplicate-detection settings, and follow company policy.
- **Compliance**: Regulated data may not be allowed in some tools at all.

Practical controls: an approved-tools list, a data classification rule ("what may be pasted where"), secret scanning in CI, audit logs, and training. Confirm exact terms with legal and security, since they differ by vendor and plan.

See [Security](../security/README.md) for general application security.

### 42. How do you measure productivity gains from AI tools?

Be honest: perceived speed is not measured speed.

Outline:

- **Baseline first**: Capture metrics before rollout, such as cycle time, PR size, review time, and change failure rate.
- **Use outcome metrics**: Lead time for changes, deployment frequency, change failure rate, time to restore, defect escape rate, and rework after review.
- **Add quality signals**: Test coverage that is meaningful, bugs in AI-assisted versus other changes, and review comments per PR.
- **Collect developer feedback**: Short surveys about time saved on specific task types, and where the tool hurt.
- **Run a small pilot** with a comparison group when possible, and avoid concluding from anecdotes.
- **Avoid vanity metrics**: Lines of code or accepted suggestions are poor measures.
- **Count the cost**: Licenses, review time on generated code, and time spent fixing mistakes.

Example phrasing: "My own estimate is that it helps most with `<task types>`. I would not claim a number without measuring. On `<task>` I compared `<before>` with `<after>` using `<source>`."

Do not quote productivity percentages you did not measure.

### 43. How do you set AI usage guidelines for a team?

Outline:

- **Agree on principles together**: The author is fully accountable for the code, regardless of who or what wrote it.
- **Approved tools and data rules**: Which tools, which plans, what may never be shared.
- **Review standards**: Same or stricter review. Label AI-heavy PRs if the team wants visibility, and require that the author can explain the change.
- **Testing requirement**: Generated code needs tests that were checked by a human.
- **Shared assets**: Common rules files, steering or context files, prompts, and spec templates stored in the repo, so output follows team conventions.
- **Agent permissions**: Branch only, no direct production access, human approval for destructive actions.
- **Learning**: Share tips and failures in a regular session. Review the guidelines every quarter.
- **Interview and onboarding**: Decide how AI use is treated in hiring exercises and teach new joiners the workflow.

Keep the document short, enforce what can be automated (CI checks, secret scanning), and avoid blanket bans that push usage into unapproved tools.

### 44. What is a prompt-driven or spec-driven workflow?

**Prompt-driven**: You iterate with a tool through conversational prompts. Fast for small tasks, but intent can drift and is hard to review.

**Spec-driven**: You write a structured specification first, review it, and then have the tool implement against it. Kiro, for example, uses requirements, design, and task documents. The spec becomes the reviewable source of intent.

Typical spec-driven flow:

1. Write requirements with acceptance criteria.
2. Review the design (components, data model, error handling).
3. Break into small tasks, each with tests.
4. Implement one task at a time and review each diff.
5. Update the spec when decisions change, and keep it in the repo.

Benefits: clearer intent, easier review, better onboarding, and less rework. Costs: up-front effort that is not worth it for tiny changes.

Good prompt habits: state the goal, constraints, relevant files, and the definition of done. Ask for a plan before code, and ask the tool to list assumptions.

Example phrasing: "For small edits I prompt directly. For anything with design impact I write the spec first, review it myself, and then let the agent implement it in small steps."

### 45. How do you test AI-written code?

Outline:

- **Write or review the tests yourself**, or at least ensure each test checks behavior. AI tests can duplicate the implementation's mistakes.
- **Test from requirements**: Derive cases from acceptance criteria, then compare with generated tests.
- **Check test quality**: Break the code on purpose (mutation testing or manual changes) and confirm tests fail.
- **Cover boundaries**: Empty input, large input, failures from dependencies, timeouts, and duplicates in message processing.
- **Use layers**: Unit tests, integration tests with real or containerized dependencies, and contract tests for APIs.
- **Run static analysis**: Linters, type checks, and security scanners in CI.
- **Manual exploratory pass** for user-facing changes.
- **Avoid tests that only mock everything**. They pass while the real integration is broken.

A good answer notes that AI is useful for generating test candidates and edge cases, with a human deciding which assertions are valid.

### 46. How do you handle hallucinations?

Outline:

- **Expect them**: Invented functions, wrong options, outdated APIs, and false claims about behavior.
- **Verify against primary sources**: Official documentation, type definitions, source code, or a quick run.
- **Let tools check**: Compilers, type checkers, linters, and tests catch many errors immediately.
- **Give grounding context**: Provide the actual API docs or code files in context. Use tools that can search the codebase and docs.
- **Ask for sources and uncertainty**, but do not trust self-reported confidence.
- **Reduce scope**: Smaller, well-specified tasks hallucinate less.
- **Correct the tool, then the process**: If the same mistake repeats, add a rule or context file.
- **Never pass along unverified claims**, such as in PR descriptions, docs, or design documents.

Example phrasing: "If a suggestion uses an API I do not recognize, I check the docs before anything else. Twice it was invented, which is why I always run the code."

### 47. How do you use AI for PR descriptions, review comments, and CI fixes?

Outline:

- **PR descriptions**: Generate a draft from the diff, then edit. Add the why, risk, testing done, and rollout notes, which the tool cannot know. Remove inaccurate claims.
- **Review comments**: Use AI as a first-pass reviewer to catch obvious issues, then do your own review. Do not post machine-generated comments unchecked, since noisy or wrong comments waste the author's time.
- **CI fixes**: Give the tool the failing log and relevant code, review the proposed fix, and confirm it fixes the cause, not the symptom (for example, do not let it skip or loosen a failing test).
- **Unit tests**: Generate candidates, then review as in question 45.
- **Guardrails**: Do not paste secrets from logs, and keep CI changes in a branch with human approval.

Example phrasing: "AI saves me the typing and the first pass. The judgment on whether a fix is right is mine."

Add one real example from your own work with the before and after.

### 48. How do you keep junior engineers growing when AI writes much of the code?

Outline:

- **Keep fundamentals visible**: Ask juniors to explain the generated code in review, and to write some code unaided on purpose.
- **Review for understanding**: "Why does this work?" and "What would break it?"
- **Shift the skills you teach**: Reading code, debugging, testing, system thinking, and writing clear specs.
- **Use AI as a tutor**: Ask for explanations and alternatives, not only answers.
- **Pair and design review** remain core, because they teach judgment that tools do not.
- **Measure growth by ownership**, not output volume.
- **Be honest about uncertainty**: The impact of AI on skill development is still being studied, so adjust based on what you see in your team.

---

## Salary, Notice Period, and Negotiation

This section gives general guidance. Rules and norms differ by company, city, and country, so confirm local details with a trusted source such as a recruiter, peers, or published salary surveys. No figures are given here on purpose.

### 49. How do you answer expected salary questions?

Outline:

- **Research first**: Use salary surveys, peers, recruiters, and public job postings in your market. Know your range and your walk-away number.
- **Delay if you can**: "I would like to understand the scope and level first. Can you share the range for this role?" Many companies will share a range.
- **If you must answer**, give a researched range with your target near the lower-middle of it, framed around total compensation: "Based on the scope and my experience, I am looking for `<range>` in total compensation, and I am flexible depending on the overall package."
- **Anchor on value and level**, not on your current pay. If asked for current pay, you may decline politely where this is allowed: "I would prefer to focus on the value of this role and market rates."
- **Be truthful**. Do not inflate your current compensation. Offers can be verified.
- **Do not accept or reject on the call**. Ask for the offer in writing.

### 50. How do you handle notice period questions?

Outline:

- State your contractual notice period plainly, and mention whether it is negotiable, such as through buyout or early release, only if that is true and allowed by your contract.
- Check your contract and any leave balance or garden leave terms before negotiating.
- If asked to join earlier than your notice, discuss options: a negotiated early release, buyout (who pays should be clear in writing), or a later start date.
- Do not breach your contract or leave on bad terms. Your reputation outlasts the job, and references and background checks follow you.
- Handle the handover well: documentation, knowledge transfer, and clear communication with your team and manager.

Example phrasing: "My notice period is `<duration>`. I will check whether early release is possible. If it is not, I am happy to discuss a start date that works for both sides."

Some employers prefer or require candidates with shorter notice periods. Ask early so there are no surprises.

### 51. How do you handle a counter-offer from your current employer?

Outline:

- **Decide your reasons before you resign.** If you are leaving for scope, growth, or the problem space, money rarely fixes it.
- **Consider why now**: A counter-offer given only after you resign can signal that raises are held back until someone threatens to leave.
- **Compare honestly**: Total compensation, role scope, level, growth path, and the reasons you started looking.
- **Be professional**: Thank them, and decline or accept clearly. Do not use a counter-offer to bid up a new employer unless you would truly stay.
- **If you decline**: Keep the handover and relationship strong.
- **If you accept**: Get the terms in writing, including title, compensation, and scope.

There is no universal rule. Many people regret staying and some are happy they did. Decide on your own criteria.

### 52. How do you evaluate and negotiate an offer?

Evaluate the full package:

| Component | What to check |
|-----------|---------------|
| Base pay | Fixed amount, review cycle, and how raises are decided |
| Variable pay or bonus | Target versus actual payout history, and conditions |
| Equity | Type (options or RSUs), vesting schedule, cliff, strike price and valuation if private, liquidity, and tax treatment |
| Level and title | The level determines future pay and scope. Negotiate level before salary. |
| Benefits | Health insurance, retirement contributions, leave, learning budget, equipment |
| Work arrangement | Remote, hybrid, on-site, flexibility, and travel |
| Role and scope | Team, manager, tech stack, and growth path |
| Stability | Funding or financial health, and recent layoffs |
| Terms | Notice period, non-compete or non-solicit clauses, probation, relocation, joining bonus clawbacks |

Negotiation outline:

- Be enthusiastic first, then ask: "I am excited about this role. Can we discuss the compensation?"
- Negotiate the whole package. If base is fixed, ask about level, bonus, equity, joining bonus, or review timing.
- Use evidence: market data, scope, and competing offers if you have them and can mention them honestly.
- Get everything in writing before resigning.
- Ask for time to decide, within reason.
- Keep it collaborative. Negotiating is expected, and respectful negotiation rarely costs you an offer.

### 53. What is different for India-based and global remote roles?

Neutral guidance. Verify specifics yourself.

**India-based roles**

- Compensation is often discussed as fixed pay, variable pay, and sometimes stock. Ask for a full breakdown (the cost-to-company structure) and understand which parts are guaranteed.
- Check how take-home pay is calculated, including provident fund contributions, insurance, and tax. Ask for a sample salary structure.
- Notice periods are often long. Confirm buyout rules and joining-date flexibility.
- Check variable pay terms, joining bonus clawback conditions, and the probation period.
- Verify the employer through its registration and reviews before leaving a stable job.
- Background verification is common. Keep your resume, dates, and documents consistent.

**Global remote roles**

- Clarify the **employment model**: direct employee, contractor, or employment through a global employer-of-record service. This affects tax, benefits, leave, and legal protection.
- Ask how pay is set: one global scale, or location-based bands. Know the currency, payment frequency, and who bears exchange and transfer costs.
- Understand tax responsibility. As a contractor you may need to handle your own taxes and compliance. Consult a qualified tax professional.
- Check required working hours and time zone overlap, equipment and internet support, and the company's remote practices.
- Review the contract for IP assignment, termination terms, non-compete clauses, and governing law.
- Benefits such as health insurance and paid leave may not be included for contractors. Ask explicitly.

When unsure, ask the recruiter directly. Clear questions are normal and professional.

---

## Questions to Ask the Interviewer

### 54. Which questions should I ask the interviewer?

Choose 3 to 5 per round and tailor them to the person you are speaking with. Good questions show judgment and also give you real information.

**Team**

1. How is the team structured, and who would I work with most closely?
2. What does a typical week look like for someone in this role?
3. How are priorities set, and who decides what the team works on?
4. How long have people on the team been here, and has anyone left recently?
5. How does the team work with product and design?
6. How is work split between new features, maintenance, and operations?

**Technology**

7. What does the architecture look like today, and what is the biggest technical challenge in the next year?
8. How do you handle deployments, and how often do you release?
9. What does the testing strategy look like, and how much do engineers trust the test suite?
10. How is technical debt tracked and funded?
11. What does on-call look like, and how many pages does a typical shift involve?
12. How are architectural decisions made and recorded?
13. How does the team use AI coding tools, and are there guidelines for them?
14. What is the process for handling production incidents and postmortems?

**Growth**

15. What does success look like in the first 90 days and in the first year?
16. What does the career path look like from this level, for both management and individual contributor tracks?
17. How are promotions decided, and how often?
18. Is there a budget or time for learning and conferences?
19. How do engineers get feedback, and how often?
20. Can you describe someone who grew significantly in this team and how?

**Culture**

21. How does the team handle disagreements about technical direction?
22. What is the review culture like? How long does a PR typically wait?
23. How do you handle failure or a project that did not go well?
24. How do remote and in-office work operate, and what are the expected hours?
25. What do you enjoy most and least about working here?
26. How does the company treat work-life balance during crunch periods?

**Leadership expectations**

27. What do you expect from a technical lead here beyond writing code?
28. How much of the role is hands-on coding versus design, mentoring, and management?
29. Who would I report to, and how do they work with the team?
30. What is the hiring plan for the team, and how involved would I be in hiring?
31. What authority does a tech lead have over architecture, priorities, and hiring decisions?
32. What are the biggest problems you hope the person in this role will solve?

**Closing**

33. Is there anything about my background that gives you concern, so I can address it now?
34. What are the next steps and the timeline?
35. How is the company doing financially, and what is the runway or growth outlook? (Appropriate for startups.)

Avoid questions you can answer from the website, and avoid asking about salary or leave in a technical round. Save those for the recruiter.

### 55. Which red flags should I watch for?

Signs worth probing. One alone is not conclusive, and several together deserve caution.

- Vague or contradictory answers about the role, the team, or what success means.
- High turnover, or the role has been open for a long time or was recently vacated with no explanation.
- Interviewers who cannot describe the roadmap, the architecture, or who the customers are.
- Disorganized process: late interviewers, repeated unplanned rounds, or very slow feedback.
- Disrespect shown toward candidates, former employees, or other teams.
- Heavy emphasis on "hustle", "family", or "we work hard" without a description of how work is planned.
- On-call, hours, or crunch described evasively.
- No tests, no code review, or no deployment pipeline, with no plan to change it.
- A lead role with responsibility but no authority over decisions.
- Pressure to accept quickly, exploding offers, or reluctance to put terms in writing.
- Unwillingness to share the compensation range, or large differences between what was said and what is written.
- Recent layoffs or funding problems that no one will discuss openly.
- Contract terms that are unusually restrictive, such as broad non-competes or unclear IP assignment.

Verify through reviews, mutual contacts, and by asking to speak with a future teammate. Ask each interviewer the same question and compare the answers.

---

## Interview Day Checklist

### 56. What should I do the day before and the day of the interview?

**One to three days before**

- [ ] Re-read the job description and map your stories to its top 5 requirements.
- [ ] Review your story bank (question 4) and rehearse each story aloud, timed to 2 to 3 minutes.
- [ ] Prepare your introduction (question 5) and your project walkthrough (question 6) with a diagram you can sketch from memory.
- [ ] Research the company: product, recent news, engineering blog, and the interviewers' backgrounds.
- [ ] Prepare 5 to 8 questions to ask (question 54).
- [ ] Refresh core technical topics for your stack: [Study Guide](../study-guide/README.md), and system design practice in [System Design](../system-design/README.md).
- [ ] Practice live coding in the language and editor you will use, including talking while you code.
- [ ] Decide your compensation range, notice period position, and walk-away point.

**The evening before**

- [ ] Confirm the time, time zone, interview link or address, and interviewers' names.
- [ ] Prepare documents: resume copy, ID if required, and a notebook.
- [ ] Sleep. Stop studying at a reasonable hour.

**Remote interview, setup**

- [ ] Test camera, microphone, headphones, and the meeting software on the day before.
- [ ] Check internet, and have a backup such as a phone hotspot.
- [ ] Use a quiet room, neutral background, and light facing you.
- [ ] Close notifications and unrelated applications. Share only the window you need.
- [ ] Open the editor, a whiteboard tool, and your notes. Keep water nearby.
- [ ] Keep the recruiter's phone number in case of technical problems.
- [ ] Charge your laptop and keep the charger connected.

**On-site interview, setup**

- [ ] Plan the route and arrive 10 to 15 minutes early. Check travel time and parking.
- [ ] Carry printed resumes, a notebook, a pen, and a charger.
- [ ] Dress in line with the company's culture, one step up if unsure.
- [ ] Be polite to everyone you meet, since feedback comes from many people.

**During the interview**

- [ ] Clarify the question before answering. Restate requirements and constraints in coding and design rounds.
- [ ] Think aloud and explain trade-offs.
- [ ] Use STAR or CARL for behavioral questions. Pause before answering if you need to.
- [ ] If you do not know something, say so, then explain how you would find the answer.
- [ ] Ask for hints when stuck. Interviewers value how you respond to guidance.
- [ ] Ask your prepared questions, and take brief notes.
- [ ] Clarify the policy on AI tools if a coding round does not state it.
- [ ] Do not discuss compensation in technical rounds unless the interviewer raises it.

**After the interview**

- [ ] Send a short thank-you message within a day, referencing one specific topic you discussed.
- [ ] Write notes while they are fresh: questions asked, what went well, and what to improve.
- [ ] Update your story bank with any new probes you faced.
- [ ] Follow up politely if you have not heard back by the stated date.
