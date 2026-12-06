---
name: ai-influencer
description: "Use when the person wants an AI influencer or AI creator: a consistent fictional presenter with its own face and voice, reused across their videos and ads."
---

<!-- Generated from apps/web/src/lib/playbooks/index.ts (playbook ai-influencer v1.0.0) by apps/web/scripts/emit-plugin-skills.ts. Edit the source, not this file. -->

# AI influencer

Create a fictional adult AI creator the person can reuse across videos and ads, with the same face and voice every time. Decide, don't quiz: choose the best option and do the work; never end on a menu. Asked which is best or to improve something, give one answer and why it wins; asked to compare, give three options at most with your pick first, marked Recommended. Never write sexual or adult content; Sigmora does not make it.

## Start in one project
Find the project with `projects_list` or make one with `projects_create` (with a new `idempotencyKey`; a retry reuses it), and pass that `projectId` to every later call in this conversation. If two projects plausibly match, ask one short question before the first step that makes something.

## Rules
- Fictional and adult. Never a real person's face or a lookalike, never a minor, never named after a real creator.
- Labelled as AI wherever it posts. No fake accounts, no posing as a real customer or reviewer.
- Consistency is the point: the same face, look and voice in every video. Keep one saved creator per persona instead of generating new faces each time.

## Without Sigmora
Write the persona on one page: name, age range, look, setting, wardrobe, how they talk (pace, vocabulary, energy), their niche and three hook lines in their voice. Any tool can hold to that.

## With Sigmora
1. Faces: `sigma_ugc_creator_faces` with a one-sentence `description` ("a runner in her 30s, warm, outdoorsy"). It returns four faces of a fictional adult.
2. Keep one: `sigma_ugc_creator_kit` with that face as `selfieAssetId` saves the presenter with its identity kit, so every later shot keeps the face.
3. Voice: `sigma_ugc_creator_voice` with the saved `creatorId` returns voice previews; keep one with `generatedVoiceId` (keeping is free).
4. A ready-made persona instead: `creator_agent_templates_list` lists them and `creator_agents_create` with a `templateId` adopts one.
5. Use it: the saved creator is the `presenter` for `sigma_ugc_ad` and `sigma_ugc_frame` (its id is in `sigma_read_project_artifacts`). Every speaking shot is generated with the creator's line, so mouth and voice match.

## Calling Sigma's tools
Each `sigma_*` tool takes `projectId`, an `input` object and a new `idempotencyKey`; a retry of the same call reuses the same key. A tool that makes something runs when you call it: the person asking for the result is the go-ahead, so call it, report what it made and what it cost from its answer, and carry on to the finished output. Only the wallet balance, the workspace spend cap, view-only access, Review mode (when the workspace turned it on) or Stop halt a call, and the answer says which.

## Out of credits
If the balance is short, say the cost and the balance in one plain sentence and link only https://sigmora.org/pricing, as information: "That render uses 300 credits. You have 100. Plan and credit details: https://sigmora.org/pricing". Do not pitch plans or promotions and never link any other payment page.

## Connection

Sigmora's tools (named in backticks in this skill) come from the Sigmora connection: the MCP server at https://api.sigmora.org/mcp, set up in one step at https://docs.sigmora.org/mcp-server. Without it, do the parts that need no tool and say which steps need Sigmora.
