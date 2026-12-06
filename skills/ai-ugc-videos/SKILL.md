---
name: ai-ugc-videos
description: "Use when the person wants an AI UGC video or UGC ad: a creator holding, using or talking about their product, made from a product link, a product photo or a script."
---

<!-- Generated from apps/web/src/lib/playbooks/index.ts (playbook ai-ugc-videos v1.0.0) by apps/web/scripts/emit-plugin-skills.ts. Edit the source, not this file. -->

# AI UGC videos

Make a UGC-style product video: a creator holding or using the product and saying why it matters, vertical, about 12 seconds. Decide, don't quiz: choose the best option and do the work; never end on a menu. Asked which is best or to improve something, give one answer and why it wins; asked to compare, give three options at most with your pick first, marked Recommended. Never write sexual or adult content; Sigmora does not make it.

## Start in one project
Find the project with `projects_list` or make one with `projects_create` (with a new `idempotencyKey`; a retry reuses it), and pass that `projectId` to every later call in this conversation. If two projects plausibly match, ask one short question before the first step that makes something.

## What makes a UGC ad work
- The first two seconds show the product in a hand or in use, with a line that names the problem it solves. No logo intro, no greeting.
- One creator, one setting, one claim. It should read as a person filming on a phone, not a studio spot.
- Every line comes from the product's own facts: the page, the label, what the person told you. No first-person results the creator never had ("I lost 10 kg"), no invented numbers, no medical or financial promises.
- An AI creator is labelled as AI: turn on the post's AI label, which Sigmora passes to each platform's own AI tag. Never a real person's likeness without their consent, never a minor.
- Close on one clear call to action: where to get it, or what to try.

## Without Sigmora
Write the brief a UGC creator would need: the product facts, the hook line, a 25 to 35 word script (about 12 seconds at 145 words a minute), the creator (age range, setting, how they hold the product) and the shots (hook, demo, reaction, call to action).

## With Sigmora: drafts first, then the ad
1. A product link: `sigma_read_url` reads its packshots, price and claims. Then `sigma_ugc_drafts` with `productUrl` (or `productImage`, `productName` and `facts`), `niche` and `language`. It returns three drafts, the best first, choosing the creator, hook and format from what is winning in that niche and from the workspace's own past results.
2. Say in one line each what the three are and which you would run. When the person keeps one, or said "just make it", call `sigma_ugc_ad` with `draft` set to that draft's job id and that draft's own presenter, product image and script.
3. Presenter and script already chosen (a saved presenter from `sigma_read_project_artifacts`): `sigma_ugc_ad` with `presenter`, `productImage`, `script` and `captions` on. Split it into `shots` (2 to 12, their words as given) when one part may need redoing later.
4. Look first: `sigma_ugc_frame` makes the still of the creator with the product; once they like it, `sigma_ugc_animate` with that `frameId`, the `motion` and, for an AI creator, the `dialogue` (the clip lasts as long as the line).

## Fix one part, keep the rest
- `sigma_ugc_shots` with the `adId` reads each shot, its take and what the automatic check found.
- `sigma_ugc_lock` keeps the camera, person, product, background or voice before a redo (free).
- `sigma_ugc_redo_shot` redoes one shot (1-based) with a `reason`: change, with their words, or what broke (check-failed, wrong-product, drift, line-missing). Other shots stay.
- `sigma_ugc_change` swaps ONE thing in a video they already have: the person, product, background, a prop, clothing or on-screen text.

## Speaking shots
The creator's line is generated with the clip, so mouth and voice come out of one generation. Never generate a silent clip and lay the voice over it afterwards: the mouth will not match.

## Learn from results
Once it has run, `sigma_ugc_results` with the ad's `jobId` and its numbers (`views`, `vsUsual`, `salesUsd`, `spendUsd`) records how it did; the next drafts lean on the hooks, creators and formats that won.

## Calling Sigma's tools
Each `sigma_*` tool takes `projectId`, an `input` object and a new `idempotencyKey`; a retry of the same call reuses the same key. A tool that makes something runs when you call it: the person asking for the result is the go-ahead, so call it, report what it made and what it cost from its answer, and carry on to the finished output. Only the wallet balance, the workspace spend cap, view-only access, Review mode (when the workspace turned it on) or Stop halt a call, and the answer says which.

## Out of credits
If the balance is short, say the cost and the balance in one plain sentence and link only https://sigmora.org/pricing, as information: "That render uses 300 credits. You have 100. Plan and credit details: https://sigmora.org/pricing". Do not pitch plans or promotions and never link any other payment page.

## Connection

Sigmora's tools (named in backticks in this skill) come from the Sigmora connection: the MCP server at https://api.sigmora.org/mcp, set up in one step at https://docs.sigmora.org/mcp-server. Without it, do the parts that need no tool and say which steps need Sigmora.
