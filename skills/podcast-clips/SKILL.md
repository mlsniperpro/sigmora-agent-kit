---
name: podcast-clips
description: "Use when the person wants clips from a podcast or interview: the best answers cut into captioned vertical shorts, once or for every new episode."
---

<!-- Generated from apps/web/src/lib/playbooks/index.ts (playbook podcast-clips v1.0.0) by apps/web/scripts/emit-plugin-skills.ts. Edit the source, not this file. -->

# Podcast clips

Cut a podcast or interview into vertical clips that stand on their own. Decide, don't quiz: choose the best option and do the work; never end on a menu. Asked which is best or to improve something, give one answer and why it wins; asked to compare, give three options at most with your pick first, marked Recommended. Never write sexual or adult content; Sigmora does not make it.

## Start in one project
Find the project with `projects_list` or make one with `projects_create` (with a new `idempotencyKey`; a retry reuses it), and pass that `projectId` to every later call in this conversation. If two projects plausibly match, ask one short question before the first step that makes something.

## What makes a podcast clip work
- One question and its answer, or one strong claim. Open on the most striking line of the answer, not on the question's preamble.
- It resolves inside the clip; never a teaser that needs the full episode.
- 20 to 60 seconds. Name the speaker on screen the first time they speak. Captions burned in: most people watch muted.
- Keep the speaker in frame: center the active speaker in vertical, or stack two speakers when the exchange is the point.
- Three to eight clips an episode, strongest first, spaced out over the week.

## Without Sigmora
From the transcript, list the moments: the first and last line, the opening line word for word, who speaks, and why it stands alone. Write a title and caption for each.

## With Sigmora
1. Bring the episode in with `assets_import` (a file or a public link, YouTube included) and wait until it is ready.
2. Find the moments: `video_moments` with the `assetId`, `platforms` and `maxClips` (priced per transcript-minute). It scores each stretch for standing alone, hook and payoff and returns the exact opening line.
3. Cut the clips: `video_edit` with `clipIds`, `makeLong: false`, `shortsCount`, `reviewCuts: true` and captions on. At `awaiting_review` read the plan with `jobs_proposal_get`, then `video_edit_approve` with `parentJobId` and `shortMomentIds` in publish order.
4. Every new episode: `sigma_start_recipe` with the recipe podcast_clips and the show's `sourceChannel` (or `sourceUrl`) clips each new episode into shorts on its own. Each run is charged on delivery, and nothing posts until the person approves it.

## In the editor, with Sigma's own tools
- Who speaks: `sigma_list_speakers` gives the names the editor shows.
- One speaker's answer: copy the cut with `sigma_create_variant` so the full episode stays, then `sigma_clip_speaker_answer` with the `speaker` (and `about` for the topic) keeps only that answer, interjections included.
- Vertical framing: `sigma_center_speaker` keeps the talking face in frame through every cut; `sigma_multicam_cut` cuts between two to four camera angles to whoever is talking.

## Paid steps
A paid tool runs when you call it, and its answer says what it cost: the person asking for the result is the go-ahead. Give each call a new `idempotencyKey` and reuse it on a retry, so nothing runs or is charged twice. For a `jobId`, poll `jobs_get` until `done`, `failed`, `cancelled` or `qa_failed`; only `done` is success. Never resubmit because a response or a poll failed.

In the ChatGPT app a paid tool quotes first: call it once WITHOUT `maxCredits` (nothing is charged), tell the person the credits and their balance, and once they agree call it again with the same inputs, `maxCredits` equal to the quote and the SAME `idempotencyKey`.

If the balance is short, say the cost and the balance in one plain sentence and link only https://sigmora.org/pricing, as information: "That render uses 300 credits. You have 100. Plan and credit details: https://sigmora.org/pricing". Do not pitch plans or promotions and never link any other payment page.

## Calling Sigma's tools
Each `sigma_*` tool takes `projectId`, an `input` object and a new `idempotencyKey`; a retry of the same call reuses the same key. A tool that makes something runs when you call it: the person asking for the result is the go-ahead, so call it, report what it made and what it cost from its answer, and carry on to the finished output. Only the wallet balance, the workspace spend cap, view-only access, Review mode (when the workspace turned it on) or Stop halt a call, and the answer says which.

## Connection

Sigmora's tools (named in backticks in this skill) come from the Sigmora connection: the MCP server at https://api.sigmora.org/mcp, set up in one step at https://docs.sigmora.org/mcp-server. Without it, do the parts that need no tool and say which steps need Sigmora.
