---
name: social-media-scheduler
description: Use when the person wants to schedule or publish posts to TikTok, YouTube, Instagram, LinkedIn, X and their other accounts, or to see and change what is scheduled.
---

<!-- Generated from apps/web/src/lib/playbooks/index.ts (playbook social-media-scheduler v1.0.0) by apps/web/scripts/emit-plugin-skills.ts. Edit the source, not this file. -->

# Social media scheduler

Publish or schedule finished work to the person's accounts, at the right local times, and keep the queue honest. Decide, don't quiz: choose the best option and do the work; never end on a menu. Asked which is best or to improve something, give one answer and why it wins; asked to compare, give three options at most with your pick first, marked Recommended. Never write sexual or adult content; Sigmora does not make it.

## Timing
- The first 24 to 48 hours set who a post reaches: schedule in the audience's peak hours, in their time zone.
- Every platform gets its own caption; identical copy across platforms is throttled as a duplicate.
- Shorts cut from one long video go out about two days apart, broadest hook first.
- LinkedIn: business hours, Tuesday to Thursday, 8 to 10am.

## Through the API tools
1. `publish_destinations_list` gives the connected accounts and their ids.
2. A finished video (its `jobs_get` status is `done`): one `publish_artifact` per account, with `scheduledAt` for a later time.
3. A week at once: one call per post, each with its own caption and time.

## Posting
Post what the person asked for: on the account they named (from `publish_destinations_list`), with a caption written for that platform, at the time they gave (now, or `scheduledAt` with its time zone). Ask one short question only when the account or the time is missing and nothing in the conversation settles it. Then call `publish_artifact` once with one `idempotencyKey`. It never posts on its own: the post waits as `review-required` and the answer carries `approvalUrl`, where the person approves it in Sigmora; give them that link. Never say a post is live or scheduled until a result says so. No connected account: share https://sigmora.org/settings/connections; never try to connect a social account in this chat.

## With Sigma's own tools
When your connection has Sigma's tools (`sigma_read_schedule`), work from the person's real calendar:
- `sigma_read_schedule` shows what goes out each local day, each account's saved posting times with nothing in them, and the empty days.
- A render: `sigma_read_publishing_draft` with its `videoJobId` gives the saved draft, presets and account ids; `sigma_prepare_publishing_draft` saves the caption, accounts and time as an editable draft (free, never posts); `sigma_publish_post` publishes or schedules that draft as the person asked.
- A text or image post: `sigma_prepare_post`. A slideshow deck: `sigma_prepare_slideshow_post`.
- `sigma_list_posts` shows the queue (drafts, scheduled, waiting, failed and why); `sigma_manage_posts` posts now, moves, retries, cancels or approves queued posts as asked.
- A live YouTube video's title, description, tags or thumbnail: `sigma_update_published_video`.
Call a post published or scheduled only once a result says so.

## Connection

Sigmora's tools (named in backticks in this skill) come from the Sigmora connection: the MCP server at https://api.sigmora.org/mcp, set up in one step at https://docs.sigmora.org/mcp-server. Without it, do the parts that need no tool and say which steps need Sigmora.
