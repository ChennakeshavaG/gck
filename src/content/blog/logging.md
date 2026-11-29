---
title: "What a year of on-call taught me about logging"
date: 2026-10-03
description: "I used to think good logs were detailed logs. Then I had to read them at 3 a.m."
---

For most of my first two years as an engineer, I treated logging as a way of talking to myself. I would add a line when I was confused, leave it in when the confusion passed, and move on. The result was a service that produced about 40 GB of text a day, almost none of which anyone could use.

That changed the week I joined the on-call rotation. The first page arrived at 03:12 on a Tuesday: login failures had jumped from 0.2% to 11% in six minutes. I opened the logs, typed the customer's ID, and got 1,840 lines back. It took me *fifty minutes* to find the answer, and the fix took four.

## The three questions

A log line has exactly one job: to answer a question that somebody will ask later, under pressure, without context. In practice there are only three such questions.

1. **What happened?** One event, stated plainly, in the past tense.
2. **To whom?** The request, the user and the tenant, as fields and not as prose.
3. **What should I look at next?** An ID that links to the neighbouring lines.

### Before and after

Here is the kind of line I used to write, followed by what replaced it.

```java
// before
log.info("token check failed for " + user + ", retrying...");

// after
log.warn("token_rejected", Map.of(
    "reason", "expired",
    "user_id", user.id(),
    "request_id", ctx.requestId()));
```

| Question       | Field      | Example        |
| -------------- | ---------- | -------------- |
| What happened? | event      | token_rejected |
| To whom?       | user_id    | u_48121        |
| What next?     | request_id | r_9f3a         |

> Write the log line for the person who is tired, worried and has never seen this code. Most of the time, that person will be you.

None of this is new. It is in every guide on structured logging, and I had read several of them before that Tuesday. What I had not done was feel the cost.
