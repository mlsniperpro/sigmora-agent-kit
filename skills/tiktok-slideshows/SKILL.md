---
name: tiktok-slideshows
description: Use when the person wants a TikTok slideshow, photo carousel or Instagram carousel, or wants to copy the format of a slideshow that is working.
---

<!-- Generated from apps/web/src/lib/playbooks/index.ts (playbook tiktok-slideshows v1.0.0) by apps/web/scripts/emit-plugin-skills.ts. Edit the source, not this file. -->

# TikTok slideshows

Make a photo slideshow (TikTok photo mode, Instagram carousel) people swipe to the end. Decide, don't quiz: choose the best option and do the work; never end on a menu. Asked which is best or to improve something, give one answer and why it wins; asked to compare, give three options at most with your pick first, marked Recommended. Never write sexual or adult content; Sigmora does not make it.

## Start in one project
Find the project with `projects_list` or make one with `projects_create` (with a new `idempotencyKey`; a retry reuses it), and pass that `projectId` to every later call in this conversation. If two projects plausibly match, ask one short question before the first step that makes something.

## What makes a slideshow work
- Slide 1 is the hook: one short heading that promises what the last slide pays off. That is slide 1's whole job.
- One point per slide, a few words each, large type, high contrast, inside the safe zone: clear of the caption, the buttons on the right and the account name at the bottom.
- Seven slides by default. A list counts down or builds to the best item last. 4:5 for Instagram; 4:5 or 9:16 for TikTok.
- Backgrounds share one look so it reads as one piece. Never a real person's photo without the rights.
- The last slide pays off the hook and gives a reason to comment or save. The caption adds an angle instead of repeating the slides.

## Copy a format that works
Read the reference as structure only: how many slides, the shape of the hook, how text sits on each slide, where the payoff lands. Write new words, new points and new images for the person's topic; never copy its text or pictures.

## Without Sigmora
Write the deck: the heading and body text for each slide, the background for each, and the caption. Keep each slide under about 15 words.

## With Sigmora
1. A slideshow to copy: `sigma_break_down_reference` with its `url` breaks it down as a reference (slides, text, hook, call to action); `sigma_read_project_artifacts` returns the breakdown.
2. Make it: `sigma_create_slideshow` with `topic` (or `sourceUrl` for an article or product page), `hook` as the slide-1 heading word for word, `slideCount` and `aspect`. `hooks` makes variant decks with different first slides in one call. Paid per image.
3. Change it for free: `sigma_read_project_artifacts` gives the `deckId` and box ids, then `sigma_edit_slideshow` with `ops` (set text, add a slide, set a background, undo). Text outside the safe zone is refused: move it in. New backgrounds for some slides: `sigma_create_slideshow` with `deckId` and `repickSlides`.
4. Post it: `sigma_read_publishing_draft` with the `deckId` gives the brand and account ids; `sigma_prepare_slideshow_post` with `deckId`, `contentBrandId` and `accountIds` renders the deck and saves an unscheduled draft per account (free, never posts). `sigma_list_posts` shows them in the queue and `sigma_manage_posts` posts or schedules them when the person asks.

## Calling Sigma's tools
Each `sigma_*` tool takes `projectId`, an `input` object and a new `idempotencyKey`; a retry of the same call reuses the same key. A tool that makes something runs when you call it: the person asking for the result is the go-ahead, so call it, report what it made and what it cost from its answer, and carry on to the finished output. Only the wallet balance, the workspace spend cap, view-only access, Review mode (when the workspace turned it on) or Stop halt a call, and the answer says which.

## Out of credits
If the balance is short, say the cost and the balance in one plain sentence and link only https://sigmora.org/pricing, as information: "That render uses 300 credits. You have 100. Plan and credit details: https://sigmora.org/pricing". Do not pitch plans or promotions and never link any other payment page.

## Connection

Sigmora's tools (named in backticks in this skill) come from the Sigmora connection: the MCP server at https://api.sigmora.org/mcp, set up in one step at https://docs.sigmora.org/mcp-server. Without it, do the parts that need no tool and say which steps need Sigmora.
