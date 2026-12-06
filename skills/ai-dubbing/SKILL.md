---
name: ai-dubbing
description: Use when the person wants a video dubbed or translated into other languages, in their own cloned voice or another voice, with lip-sync or as subtitles.
---

<!-- Generated from apps/web/src/lib/playbooks/index.ts (playbook ai-dubbing v1.0.0) by apps/web/scripts/emit-plugin-skills.ts. Edit the source, not this file. -->

# AI dubbing

Translate a video into other languages: dubbed in the speaker's own voice or a chosen one, with the mouth re-synced if wanted, or as translated subtitles. Decide, don't quiz: choose the best option and do the work; never end on a menu. Asked which is best or to improve something, give one answer and why it wins; asked to compare, give three options at most with your pick first, marked Recommended. Never write sexual or adult content; Sigmora does not make it.

## Start in one project
Find the project with `projects_list` or make one with `projects_create` (with a new `idempotencyKey`; a retry reuses it), and pass that `projectId` to every later call in this conversation. If two projects plausibly match, ask one short question before the first step that makes something.

## Choose the output
- Dub, timing kept (the default): each speaker is cloned from the video and speaks the translation in the original timing. Best for talking-head and interview videos.
- Dub with lip-sync: the same, then the mouth is re-synced to the new words. Worth it when faces are close on screen; it costs more per minute.
- One presenter to camera: the heygen-translate mode clones the voice and re-syncs the lips in one pass.
- A chosen voice: `voiceIdentityId` (their clone, a designed voice, or a library voice from `translations_dub_voices`); `timing` direct gives a literal translation in that voice.
- Subtitles only (`output` subtitles): translated captions over the original audio, the cheaper path.
Dub into the languages the audience speaks. A video that already did well (about 20K views in 30 days at 50% or more retention) is the one to dub first.

## Without Sigmora
Translate the transcript yourself, keeping each line about as long as the original so it fits the timing; keep names, product terms and numbers unchanged, and flag idioms that do not carry over.

## With Sigmora
1. The video in a project: `assets_import` for a file or a public link.
2. `sigma_translate_composition` with `languages` (any number, written any way: Spanish, pt-BR, Mandarin) and the `output`, `lipSync`, `mode`, `voiceIdentityId` or `timing` chosen above. Every language lands as its own editable composition in the project. Through the API tools: `translations_propose` with up to 10 `languages` a call.
3. Follow it with `translations_list`: each language's status, what it was charged (a failed language is refunded) and the composition it landed in.
4. Check each language with sound on: names and numbers right, nothing cut off, and the mouth landing with the words where lip-sync was used.
5. Post each language to its own audience with copy written in that language.

## Calling Sigma's tools
Each `sigma_*` tool takes `projectId`, an `input` object and a new `idempotencyKey`; a retry of the same call reuses the same key. A tool that makes something runs when you call it: the person asking for the result is the go-ahead, so call it, report what it made and what it cost from its answer, and carry on to the finished output. Only the wallet balance, the workspace spend cap, view-only access, Review mode (when the workspace turned it on) or Stop halt a call, and the answer says which.

## Out of credits
If the balance is short, say the cost and the balance in one plain sentence and link only https://sigmora.org/pricing, as information: "That render uses 300 credits. You have 100. Plan and credit details: https://sigmora.org/pricing". Do not pitch plans or promotions and never link any other payment page.

## Connection

Sigmora's tools (named in backticks in this skill) come from the Sigmora connection: the MCP server at https://api.sigmora.org/mcp, set up in one step at https://docs.sigmora.org/mcp-server. Without it, do the parts that need no tool and say which steps need Sigmora.
