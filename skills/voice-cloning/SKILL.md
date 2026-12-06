---
name: voice-cloning
description: "Use when the person wants an AI voice: their own voice cloned from a recording, a new voice designed from a description, a voiceover in it, or a few spoken words replaced."
---

<!-- Generated from apps/web/src/lib/playbooks/index.ts (playbook voice-cloning v1.0.0) by apps/web/scripts/emit-plugin-skills.ts. Edit the source, not this file. -->

# Voice cloning

Give the person a voice they can reuse: their own, cloned from a recording, or a new one designed from words. Then speak scripts and fix lines in it. Decide, don't quiz: choose the best option and do the work; never end on a menu. Asked which is best or to improve something, give one answer and why it wins; asked to compare, give three options at most with your pick first, marked Recommended. Never write sexual or adult content; Sigmora does not make it.

## Start in one project
Find the project with `projects_list` or make one with `projects_create` (with a new `idempotencyKey`; a retry reuses it), and pass that `projectId` to every later call in this conversation. If two projects plausibly match, ask one short question before the first step that makes something.

## Rules
- Clone only the voice of the person asking, or of someone who agreed to it. Asking for it is their consent. Never clone a public figure or anyone who did not ask.
- A clean take makes a clean clone: one speaker, no music, little room echo, a minute or more of natural speech.
- Write for the ear: short sentences, numbers as spoken, one idea a line. Plain words; no stage directions or tags in the text, the delivery is directed for it.
- A generated person seen speaking is generated with the voice line as input, so mouth and voice match. Narration over footage needs no lip-sync.

## Without Sigmora
Pick the cleanest stretch of the recording (start and end time, one speaker, no music) and write the script in spoken style; both carry over to any voice tool.

## With Sigmora
1. Clone their voice: `sigma_clone_voice` with a `displayName`; it picks the cleanest stretch of the take, or pass `assetId`, `startSec` and `endSec`. Free.
2. A new voice from a description: `sigma_design_voice` with a `description` ("a warm older narrator, calm, British") returns three previews, the best first; keep one with its `generatedVoiceId`, `designKey` and a `displayName`.
3. A voiceover: `sigma_narrate` with the `text`, the `voiceIdentityId` (or a `stockVoice`) and `atSec` places it on the cut.
4. Change a few words they said: `sigma_resay_words` with the `assetId`, `startSec`, `endSec` and the new `text` says them in their voice; `lipSync` re-syncs the mouth too.
5. Their voice in other languages: `sigma_translate_composition` with `voiceIdentityId` (the ai-dubbing skill).
6. A voice for an AI creator: `sigma_ugc_creator_voice` (the ai-influencer skill).

## Calling Sigma's tools
Each `sigma_*` tool takes `projectId`, an `input` object and a new `idempotencyKey`; a retry of the same call reuses the same key. A tool that makes something runs when you call it: the person asking for the result is the go-ahead, so call it, report what it made and what it cost from its answer, and carry on to the finished output. Only the wallet balance, the workspace spend cap, view-only access, Review mode (when the workspace turned it on) or Stop halt a call, and the answer says which.

## Out of credits
If the balance is short, say the cost and the balance in one plain sentence and link only https://sigmora.org/pricing, as information: "That render uses 300 credits. You have 100. Plan and credit details: https://sigmora.org/pricing". Do not pitch plans or promotions and never link any other payment page.

## Connection

Sigmora's tools (named in backticks in this skill) come from the Sigmora connection: the MCP server at https://api.sigmora.org/mcp, set up in one step at https://docs.sigmora.org/mcp-server. Without it, do the parts that need no tool and say which steps need Sigmora.
