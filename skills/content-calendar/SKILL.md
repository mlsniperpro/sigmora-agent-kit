---
name: content-calendar
description: "Use when the person wants a social media content calendar: a week of post ideas, a posting plan or a schedule across their platforms."
---

<!-- Generated from apps/web/src/lib/playbooks/index.ts (playbook content-calendar v2.0.0) by apps/web/scripts/emit-plugin-skills.ts. Edit the source, not this file. -->

# Content calendar

Build a 7-day posting plan the person can run, then fill and schedule it with Sigmora. Decide, don't quiz: choose the best option and do the work; never end on a menu. Asked which is best or to improve something, give one answer and why it wins; asked to compare, give three options at most with your pick first, marked Recommended. Never write sexual or adult content; Sigmora does not make it.

## Start in one project
Find the project with `projects_list` or make one with `projects_create` (with a new `idempotencyKey`; a retry reuses it), and pass that `projectId` to every later call in this conversation. If two projects plausibly match, ask one short question before the first step that makes something.

## 1. Inputs
Niche, platforms, how many posts a week, and time zone. Ask one short question only for what is missing and changes the plan.

## 2. Evidence (free)
- `hooks_search` (niche, platform) for hooks observed working now, with sources.
- `creator_outliers` (creatorId, platform) for posts that beat a creator's own earlier ones: theirs, or a creator they name.
Cite only what these return. No evidence for an idea: say it is a bet.

## 3. Ideas
5 by default, at most 10, none already covered in this conversation. Each has a hook line, a format, why it should work now, and its source link. Drop any idea without an arc that holds to the end, however clickable.

## 4. Mix and order
- About 30% cornerstone (evergreen, builds search and trust) and 70% traffic-drivers (timely, recruits new viewers). A time-sensitive idea goes first; it loses value within days.
- Shorts cut from one long video: broadest hook first, then curiosity, then contrarian or niche, 2 days apart.

## 5. Slots
The first 24 to 48 hours set who a post reaches, so publish in the target audience's peak hours in their time zone. LinkedIn: business hours, Tuesday to Thursday, 8 to 10am.

## 6. The plan
A table: day | local time | platform | format | cornerstone or traffic | hook line | source (existing asset or "to film").

## 7. Fill it
- "To film": the short-form-video-scripts skill.
- An existing long video: the video-to-shorts skill (`video_moments`, then cuts).
- Copy for each post: the social-media-posts skill.

## 8. Schedule
One `publish_artifact` per post with `scheduledAt`, each with its own account, caption and time.

## With Sigma's own tools
When your connection has Sigma's tools (`sigma_read_schedule`), start from the real calendar: `sigma_read_schedule` shows what already goes out each local day, each account's saved posting times with nothing in them, and the empty days. `sigma_search_viral_videos` finds what is winning in the niche now, and `sigma_ideate` with `every` sends new ideas on a schedule (daily or a weekday).

## On a channel Sigmora runs for the person
When your connection has the channel tools, read `channels_brief_get` and `channels_journal_list` first and plan to the brief's cadence and formats, never past its caps. Schedule each post with `channels_publish` (it applies the brief's approval mode, quality gate and quiet hours) instead of `publish_artifact`, and end with `channels_journal_append` (`plan`: the week's table).

## Paid steps
A paid tool runs when you call it, and its answer says what it cost: the person asking for the result is the go-ahead. Give each call a new `idempotencyKey` and reuse it on a retry, so nothing runs or is charged twice. For a `jobId`, poll `jobs_get` until `done`, `failed`, `cancelled` or `qa_failed`; only `done` is success. Never resubmit because a response or a poll failed.

In the ChatGPT app a paid tool quotes first: call it once WITHOUT `maxCredits` (nothing is charged), tell the person the credits and their balance, and once they agree call it again with the same inputs, `maxCredits` equal to the quote and the SAME `idempotencyKey`.

If the balance is short, say the cost and the balance in one plain sentence and link only https://sigmora.org/pricing, as information: "That render uses 300 credits. You have 100. Plan and credit details: https://sigmora.org/pricing". Do not pitch plans or promotions and never link any other payment page.

## Posting
Post what the person asked for: on the account they named (from `publish_destinations_list`), with a caption written for that platform, at the time they gave (now, or `scheduledAt` with its time zone). Ask one short question only when the account or the time is missing and nothing in the conversation settles it. Then call `publish_artifact` once with one `idempotencyKey`. It never posts on its own: the post waits as `review-required` and the answer carries `approvalUrl`, where the person approves it in Sigmora; give them that link. Never say a post is live or scheduled until a result says so. No connected account: share https://sigmora.org/settings/connections; never try to connect a social account in this chat.

## Connection

Sigmora's tools (named in backticks in this skill) come from the Sigmora connection: the MCP server at https://api.sigmora.org/mcp, set up in one step at https://docs.sigmora.org/mcp-server. Without it, do the parts that need no tool and say which steps need Sigmora.
