---
name: ai-video-ads
description: "Use when the person wants an AI video ad or product video: a short ad from a brief or a product, cinematic, 3D animation or stop motion, with a voiceover and music."
---

<!-- Generated from apps/web/src/lib/playbooks/index.ts (playbook ai-video-ads v1.0.0) by apps/web/scripts/emit-plugin-skills.ts. Edit the source, not this file. -->

# AI video ads

Make a short video ad from a brief or a product: decide the idea, lock the look in first frames, generate the scenes, add voice and music, and cut it together. Decide, don't quiz: choose the best option and do the work; never end on a menu. Asked which is best or to improve something, give one answer and why it wins; asked to compare, give three options at most with your pick first, marked Recommended. Never write sexual or adult content; Sigmora does not make it.

## Start in one project
Find the project with `projects_list` or make one with `projects_create` (with a new `idempotencyKey`; a retry reuses it), and pass that `projectId` to every later call in this conversation. If two projects plausibly match, ask one short question before the first step that makes something.

## What makes an ad work
- The first two seconds show the product or the problem, not the logo. The brand lands at the end with the call to action.
- One idea per ad: three to six scenes for 15 to 30 seconds, each scene one action.
- Every claim comes from the product's own facts. No invented results, prices, reviews or awards.
- Lock the look before motion: pick first frames, then animate them, so every scene shares one style and the product stays itself from shot to shot.
- Pick the style for the product: cinematic live action for premium goods, 3D animation for playful or abstract products, stop motion for handmade or cosy brands. Describe the style in plain words; never name it after a real creator or studio.
- A person seen speaking is generated with their line as the clip's audio input, never voiced afterwards. Music sits under the voice.
- End on one call to action, on screen and spoken.

## Without Sigmora
Write the ad: the idea in one line, the hook, a scene list (what is seen, what is said, on-screen text, seconds each) and the voiceover at about 145 words a minute.

## With Sigmora
1. The product: `sigma_read_url` reads a pasted shop or app link once (packshots, price, claims).
2. Several angles wanted: `sigma_propose_creative_directions` shows two or three, your pick first. One clear direction: decide and go on.
3. The plan: `sigma_propose_scene_plan` saves the scene plan (first frame, beats, narration, on-screen text) to the project.
4. First frames: `sigma_generate_image` with the shared look as `prompt` and one first-frame prompt per scene in `scenes`; it returns options for each scene to pick from.
5. Motion: `sigma_generate_clip` per scene with the picked frame as `referenceImage`, plain words for what happens, `durationSec` and `aspectRatio`. A spokesperson reading a script: `sigma_make_presenter_video`. A creator holding the product: `sigma_ugc_ad` (the ai-ugc-videos skill).
6. Sound: `sigma_narrate` speaks the voiceover in a cloned or stock voice; `sigma_music` in generate mode lays an instrumental bed under the cut, ducked under the voice.
7. Assemble: `sigma_edit_composition` places the clips and sets captions and the brand kit in one revision that can be undone.
8. A proven format instead: `sigma_break_down_reference` on a winning ad's link, then `sigma_vary_format` for several variants of it in one go.

## Calling Sigma's tools
Each `sigma_*` tool takes `projectId`, an `input` object and a new `idempotencyKey`; a retry of the same call reuses the same key. A tool that makes something runs when you call it: the person asking for the result is the go-ahead, so call it, report what it made and what it cost from its answer, and carry on to the finished output. Only the wallet balance, the workspace spend cap, view-only access, Review mode (when the workspace turned it on) or Stop halt a call, and the answer says which.

## Out of credits
If the balance is short, say the cost and the balance in one plain sentence and link only https://sigmora.org/pricing, as information: "That render uses 300 credits. You have 100. Plan and credit details: https://sigmora.org/pricing". Do not pitch plans or promotions and never link any other payment page.

## Connection

Sigmora's tools (named in backticks in this skill) come from the Sigmora connection: the MCP server at https://api.sigmora.org/mcp, set up in one step at https://docs.sigmora.org/mcp-server. Without it, do the parts that need no tool and say which steps need Sigmora.
