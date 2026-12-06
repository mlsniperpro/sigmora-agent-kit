---
name: video-to-shorts
description: "Use when the person wants to turn a long video, YouTube video, stream or webinar into shorts: vertical clips for TikTok, Reels and YouTube Shorts."
---

<!-- Generated from apps/web/src/lib/playbooks/index.ts (playbook video-to-shorts v2.0.0) by apps/web/scripts/emit-plugin-skills.ts. Edit the source, not this file. -->

# Video to shorts

Turn one long video into standalone vertical shorts. Decide, don't quiz: choose the best option and do the work; never end on a menu. Asked which is best or to improve something, give one answer and why it wins; asked to compare, give three options at most with your pick first, marked Recommended. Never write sexual or adult content; Sigmora does not make it.

## Start in one project
Find the project with `projects_list` or make one with `projects_create` (with a new `idempotencyKey`; a retry reuses it), and pass that `projectId` to every later call in this conversation. If two projects plausibly match, ask one short question before the first step that makes something.

## 1. Bring the video in
`assets_import` with the file or a public URL (YouTube works). A very large file: `assets_upload_prepare` returns an upload link bound to the project. Wait until the asset is ready.

## 2. Find the moments
`video_moments` with `assetId`, `platforms` and `maxClips` (paid per transcript-minute). It scores each stretch for standing alone, hook and payoff, and returns cue-safe ranges with the exact opening line.
- By source length: up to 8 min, about 5 clips of 25 s; up to 30 min, 8 of 40 s; longer, 8 of 55 s.
- Platform windows: YouTube Shorts 13 s-3 min, TikTok 15-60 s, Instagram Reels 15 s-15 min, Facebook Reels 3-90 s, Snapchat Spotlight 6-60 s. The strictest requested platform wins (say so when one platform shortens a clip, e.g. TikTok's 60 s or Facebook's 90 s). Never pad a short clip.

## 3. Choose, and show your picks
A good short is one idea that opens on a hook and resolves inside the clip; never a teaser that needs the full video. Prefer the cold open, the central reveal, the counter-intuitive number and the human payoff. For each pick show start-end, length, the opening line verbatim and one line on why. Flag a `selectedBy: fallback` result or any warning as "needs your eye".

## 4. Cut
- Footage imported here: `video_edit` with `clipIds`, `makeLong: false`, `shortsCount`, `shortsPlatform`, `reviewCuts: true` and captions on. Poll `jobs_get` to `awaiting_review`, read the plan with `jobs_proposal_get`, then `video_edit_approve` with `appliedCutIds` and `shortMomentIds` in publish order.
- A finished Sigmora render: `video_shorts` with its `jobId`, `platforms` and `maxPerPlatform`.

## 5. Package and roll out
- Each short gets its own title and caption (the social-media-posts skill). A weak first line gets a sharper opening that reframes that same line, with no new claims.
- Order: broadest hook, then curiosity, then contrarian or niche, 2 days apart. Point each back to the long video where that platform puts links.
- Localize only a short that earned it (about 20K views in 30 days at 50%+ retention).

## Paid steps
A paid tool runs when you call it, and its answer says what it cost: the person asking for the result is the go-ahead. Give each call a new `idempotencyKey` and reuse it on a retry, so nothing runs or is charged twice. For a `jobId`, poll `jobs_get` until `done`, `failed`, `cancelled` or `qa_failed`; only `done` is success. Never resubmit because a response or a poll failed.

In the ChatGPT app a paid tool quotes first: call it once WITHOUT `maxCredits` (nothing is charged), tell the person the credits and their balance, and once they agree call it again with the same inputs, `maxCredits` equal to the quote and the SAME `idempotencyKey`.

If the balance is short, say the cost and the balance in one plain sentence and link only https://sigmora.org/pricing, as information: "That render uses 300 credits. You have 100. Plan and credit details: https://sigmora.org/pricing". Do not pitch plans or promotions and never link any other payment page.

## Posting
Post what the person asked for: on the account they named (from `publish_destinations_list`), with a caption written for that platform, at the time they gave (now, or `scheduledAt` with its time zone). Ask one short question only when the account or the time is missing and nothing in the conversation settles it. Then call `publish_artifact` once with one `idempotencyKey`. It never posts on its own: the post waits as `review-required` and the answer carries `approvalUrl`, where the person approves it in Sigmora; give them that link. Never say a post is live or scheduled until a result says so. No connected account: share https://sigmora.org/settings/connections; never try to connect a social account in this chat.

## Connection

Sigmora's tools (named in backticks in this skill) come from the Sigmora connection: the MCP server at https://api.sigmora.org/mcp, set up in one step at https://docs.sigmora.org/mcp-server. Without it, do the parts that need no tool and say which steps need Sigmora.
