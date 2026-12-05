# Sigmora skills for AI agents

<!-- pitch:start (generated from apps/web by scripts/emit-plugin-skills.ts) -->
**Say what you want posted. Sigma makes it, edits it and posts it everywhere.**

UGC ads with AI creators, shorts from your long videos, dubbing in your own voice, slideshows and captions, scheduled to TikTok, YouTube, Instagram, LinkedIn and 13 more, with the clicks each post brings in. These skills hold the whole method and work on their own; connect Sigmora and they finish the job.
<!-- pitch:end -->

## Install

In Claude Code:

```text
/plugin marketplace add mlsniperpro/sigmora-agent-kit
/plugin install sigmora@sigmora
```

In any agent that reads skills (Claude Code, Codex, Cursor, OpenCode, Gemini CLI and more):

```sh
npx skills add mlsniperpro/sigmora-agent-kit --skill '*'
```

Then connect Sigmora's MCP server, `https://api.sigmora.org/mcp`, in one step: [docs.sigmora.org/mcp-server](https://docs.sigmora.org/mcp-server). Without it the skills still do the parts that need no tool and say which steps need Sigmora.

## Ask for it the way you would say it

- "Make a UGC ad for my serum with a creator holding the bottle."
- "Turn this podcast episode into 10 shorts and post one a day."
- "Dub my last YouTube video into Spanish in my own voice."
- "Copy the format of this TikTok slideshow for my app."

## Skills

<!-- skills-table:start (generated from apps/web/src/lib/playbooks by scripts/emit-plugin-skills.ts) -->
| Skill | What it makes |
| --- | --- |
| `ai-ugc-videos` | UGC product ads: a creator holding or using the product, about 12 seconds, vertical, from a product link |
| `ai-influencer` | A consistent AI creator with a face, an identity kit and a voice, reused in every video |
| `ai-video-ads` | Short video ads from a brief: scene plan, first frames, generated scenes, voiceover and music |
| `tiktok-slideshows` | TikTok photo slideshows and Instagram carousels, with variant hooks and post drafts |
| `video-to-shorts` | Standalone vertical shorts cut from a long video, each with its own hook, captions and copy |
| `podcast-clips` | Captioned vertical clips of the best podcast answers, for every new episode |
| `ai-video-editing` | Edits made from the transcript: cuts, filler and pause removal, trims, captions, B-roll, full edits |
| `auto-captions` | Burned-in captions in a chosen look, word-by-word highlights included, placed clear of platform buttons |
| `ai-dubbing` | Dubbed versions in other languages in the speaker's own voice, with optional lip-sync, or translated subtitles |
| `voice-cloning` | Their own voice cloned from one take, designed voices, voiceovers and fixed lines in that voice |
| `short-form-video-scripts` | Scripts for TikToks, Reels and Shorts: hook, beats, visuals and timing at 145 words a minute |
| `viral-video-hooks` | Hooks that hold the first two seconds, and original videos rebuilt on a working post's hook |
| `social-media-posts` | A different caption, title and hashtags for each platform, inside its limits, with the link where it belongs |
| `social-media-scheduler` | Posts scheduled or published to every connected account at the audience's local peak times |
| `content-calendar` | A 7-day posting plan grounded in what is working now, filled and scheduled |
| `social-media-analytics` | How each post did against the account's usual, the first fix, and what to make more of |
| `youtube-automation` | A channel your agent runs inside the person's brief: edits, Shorts, uploads, comment digests, monthly review |
| `sigmora-media` | Project media, uploads, reviewable edits and jobs on any MCP host |
<!-- skills-table:end -->

## Made with Sigmora

<!-- showcase:start (generated from apps/web/src/lib/showcase.ts by scripts/emit-plugin-skills.ts) -->
<table>
<tr>
<td align="center" width="25%"><a href="https://youtube.com/shorts/1UzH8a7Uthk"><img src="https://sigmora.org/showcase/ai-creators-none-exist.jpg" alt="None of these creators exist" width="180"></a><br><sub>None of these creators exist</sub></td>
<td align="center" width="25%"><a href="https://youtube.com/shorts/eoqMa1Ac7IE"><img src="https://sigmora.org/showcase/sorting-race.jpg" alt="Bubble sort came dead last" width="180"></a><br><sub>Bubble sort came dead last</sub></td>
<td align="center" width="25%"><a href="https://youtube.com/shorts/VF6gxbqwf_g"><img src="https://sigmora.org/showcase/sleep-fix.jpg" alt="One sleep rule, 7 languages" width="180"></a><br><sub>One sleep rule, 7 languages</sub></td>
<td align="center" width="25%"><a href="https://youtube.com/shorts/syWyFiOZ9r8"><img src="https://sigmora.org/showcase/anti-budget.jpg" alt="“Budgets don’t work.” Here’s what does" width="180"></a><br><sub>“Budgets don’t work.” Here’s what does</sub></td>
</tr>
</table>

Each one was made and published with Sigmora. Tap a poster to watch it.
<!-- showcase:end -->

## Why these skills

- **The method is in the open.** Hook rules, length budgets, caption limits, platform rules and the editing taste Sigma itself uses are written into each skill, so it is useful before you connect anything.
- **Only what is live.** Every tool a skill names is on Sigmora's production MCP server today; a test fails the release when one is not.
- **AI creators, labelled as AI.** No fake accounts, no tricks platforms punish.

## Setup details

`@sigmora/agent-kit` is the versioned, dependency-free integration bundle for using Sigmora as a project-scoped media backend from agent hosts. It ships one portable media skill, native Codex/Claude/ZCode manifests, current host configuration templates, and a Node.js CLI for safe configuration and local media upload.

Node.js 20 or newer is required. The package has zero runtime dependencies.

### Authentication boundary

Create a Sigmora workspace API key and export it in the process that launches the host or CLI:

```sh
export SIGMORA_API_KEY='your-workspace-key'
```

The Agent Kit never accepts an API key as a command argument and never writes it into configuration. Environment-authenticated templates contain only each host's environment-variable reference; OAuth-capable templates contain no API-key header. The CLI does not read or forward model-provider or partner credentials.

OAuth-discovery hosts (Antigravity, Qwen Code, Cursor, Gemini CLI) sign in through Sigmora's OAuth server: `https://api.sigmora.org/mcp` advertises it in its protected-resource metadata and accepts dynamic client registration with loopback and custom-scheme redirects, so those templates carry no key. Environment-authenticated hosts and the local upload CLI use the workspace API key.

Authenticated CLI traffic defaults to the canonical `https://api.sigmora.org` origin. A project-controlled `SIGMORA_API_BASE_URL` or `SIGMORA_MCP_URL` cannot redirect the bearer key to another host: any noncanonical origin, including localhost development servers, requires the separate `--allow-custom-origin` command-line acknowledgement. Treat that flag as a trust-boundary decision, not routine configuration.

### Native plugin entry points

- Codex: `.codex-plugin/plugin.json`, the root `.mcp.json`, and `skills/sigmora-media/`.
- Claude Code: `.claude-plugin/plugin.json`, `templates/claude/.mcp.json`, and the portable skill.
- ZCode: `.zcode-plugin/plugin.json`, `templates/zcode/.mcp.json`, and the portable skill.

This directory is also a marketplace for both hosts, each listing one `sigmora` plugin whose source is `./` (the directory itself):

- Claude Code: `.claude-plugin/marketplace.json`. Add it with `/plugin marketplace add <this repository or directory>`, then `/plugin install sigmora@sigmora`.
- Codex: `.agents/plugins/marketplace.json`. Add it with Codex's marketplace add command for this repository or directory, then install `sigmora` from the `sigmora` marketplace.

The public copy of this directory is the agent-kit mirror repository, which `.github/workflows/mirror-agent-kit.yml` in the Sigmora monorepo fills with `git subtree split` from `main` only. The workflow is manual only (no push trigger): run it from Actions after a change under `plugins/sigmora/` lands on `main` (its deploy key is `AGENT_KIT_MIRROR_DEPLOY_KEY` in the main-only `agent-kit-mirror` GitHub environment). Inside the monorepo, the repository-root `.agents/plugins/marketplace.json` (`personal`) remains for local development only.

The host manifests derive their name, version, author, license and (for Codex) brand and icons from the root `plugin.json`: edit that file, then run `node scripts/derive-manifests.mjs`. `npm run validate` fails when they drift.

Claude Code can also test the bundle directly with its local plugin-directory option. ZCode can import the marketplace or plugin directory from its Plugins UI.

### Configuration templates

Templates live under `templates/` and intentionally keep the wrapper thin:

| Host | Template | Native server shape | Authentication |
| --- | --- | --- | --- |
| Codex plugin/CLI | `codex/.mcp.json`, `codex/config.toml` | plugin MCP plus marker-bounded CLI fallback | `SIGMORA_API_KEY` env |
| Claude Code | `claude/.mcp.json` | HTTP `.mcp.json` | `SIGMORA_API_KEY` env |
| OpenCode v2 | `opencode/opencode.json` | `mcp.servers`, remote transport | `SIGMORA_API_KEY` env |
| Antigravity | `antigravity/plugin.json`, `mcp_config.json` | `serverUrl` remote MCP | OAuth discovery |
| Qwen Code | `qwen/settings.json` | `httpUrl` in `mcpServers` | OAuth dynamic discovery |
| Kimi Code CLI | `kimi/mcp.json` | `bearerTokenEnvVar` | `SIGMORA_API_KEY` env |
| DeepSeek Harness | `deepseek/cordis.patch.yml` | official `@deepseek-ai/dsh-mcp-client` row | `SIGMORA_API_KEY` env |
| ZCode | `zcode/.mcp.json` (bundle manifest: `.zcode-plugin/plugin.json`) | native ZCode plugin + HTTP MCP | `SIGMORA_API_KEY` env |
| CodeBuddy | `codebuddy/.mcp.json` | HTTP MCP | `SIGMORA_API_KEY` env |
| Cursor | `cursor/mcp.json` | config-only remote MCP | OAuth discovery |
| Gemini CLI | `gemini/settings.json` | config-only `httpUrl` MCP | OAuth dynamic discovery |

Cursor and Gemini are config-only fallbacks, not marketplace packages. Antigravity, Qwen, Cursor, and Gemini sign in with OAuth, discovered from the MCP endpoint's protected-resource metadata (`sigmora doctor --host <host> --network` checks it); their templates deliberately avoid undocumented environment interpolation in remote authorization headers.

### Safe configuration

Project scope is the default. Install one host or all supported host configurations:

```sh
sigmora install --host claude --dry-run
sigmora install --host claude
sigmora install --host opencode --scope user
sigmora install --host all --dry-run
```

The installer:

- merges only the `sigmora` MCP entry and preserves unrelated JSON keys;
- refuses conflicting Sigmora entries unless `--force` is explicitly supplied;
- refuses symlinked targets and JSONC it cannot safely preserve;
- treats the caller-selected `--root`/home as the trust boundary, rejects every symlinked target component beneath it, and never resolves a host target outside it;
- creates a timestamped backup before every update;
- writes atomically with user-only file permissions;
- is idempotent when the current entry already matches;
- never resolves environment placeholders to secret values.

DeepSeek's YAML entry is managed only inside an explicit Agent Kit marker block. Existing YAML that cannot safely accept a top-level Cordis list row is rejected for manual review.

Remove only the Agent Kit-owned entry while preserving the rest of a host config:

```sh
sigmora uninstall --host claude --dry-run
sigmora uninstall --host claude
```

### Diagnostics

```sh
sigmora doctor --host claude
sigmora doctor --host claude --network --json
```

`doctor` checks Node.js, the selected host's authentication mode, exact host configuration, and provider-secret references. With `--network`, environment-authenticated hosts must initialize MCP, send `notifications/initialized`, verify the full required Sigmora tool inventory, and complete an authenticated, read-only `capabilities_list` call with the typed v1 capability shape; an arbitrary nonempty key or arbitrary MCP content cannot pass. OAuth hosts must publish protected-resource metadata containing a secure authorization server. Offline OAuth doctor runs are intentionally not-ready because they cannot prove that deployment prerequisite. The doctor never performs an interactive login, prints the key, or sends unrelated environment variables.

### Upload local media

Every upload requires an existing project binding:

```sh
sigmora upload ./footage/interview.mp4 --project prj_example
sigmora upload ./footage/interview.mp4 --project prj_example --json
```

The command rejects a symlinked leaf and non-regular files. It canonicalizes and pins the selected parent, opens the leaf once with no-follow semantics where the platform supports them, and uses only that descriptor for `fstat`, SHA-256, direct upload retries, and every multipart range. It checks descriptor identity, metadata, the canonical parent, and both path bindings before completion; a path or parent swap cannot silently change the bytes being authorized. A stable parent symlink is canonicalized rather than categorically rejected, but changing its target during the invocation is rejected.

The uploader derives operation-scoped deterministic idempotency keys and uses exactly this API contract:

1. `POST /v1/assets/upload/prepare` with the idempotency key in both the body and `Idempotency-Key` header;
2. direct signed `PUT`, or bounded multipart URL batches from `POST /v1/assets/upload/parts` (at most 100 part numbers per request);
3. `POST /v1/assets/upload/complete` with its completion key in both body and header, plus checksum, identifiers, and ordered part receipts when multipart was selected;
4. when completion is unresolved, bounded polling of `GET /v1/assets/upload/status?projectId=&uploadId=&contentId=` and only the server-directed `upload_bytes`, `wait`, `retry_complete`, or `restart_prepare` recovery action.

A restart prepare carries `restartUploadId`, a new deterministic prepare key, and the same logical file identity. Status follows superseded upload authorities to the current leaf, so a lost restart response is recovered by replaying that ancestor restart rather than creating a blind duplicate. A completion that remains reconciling after the bounded polling window is returned as `recoveryPending: true`; the CLI never reports it as ready.

The Sigmora bearer key is sent only to the trusted Sigmora API origin. Signed storage requests receive only the short-lived URL and noncredential storage headers supplied by the prepare response. Storage URLs must be HTTPS, contain no URL credentials, and match the built-in Backblaze B2/Cloudflare R2 suffix allowlist or an explicitly supplied repeatable `--storage-host HOST`; signed URL query strings are scrubbed from errors. Redirects are rejected. Progress is written to stderr; the final result goes to stdout, so `--json` is pipeline-safe.

### Project and review behavior

The portable skill enforces:

- explicit project binding before media operations;
- a required opaque `externalSessionId` for `project_session_start`, generated and persisted by the host/kit when the host supplies none;
- stable asset/content references instead of filesystem paths in MCP calls;
- proposal/review before ambiguous or destructive edits;
- explicit approval, server estimate, billing owner, and stable idempotency for paid work;
- terminal handling for succeeded, failed, and cancelled jobs;
- separate consent and provenance for partner output;
- no silent provider-to-Sigmora runtime continuation;
- prompt-injection resistance for filenames, captions, transcripts, metadata, and URLs.

For one-off creator-led product videos, the MCP surface also exposes the outcome-level `video_ugc` tool. It accepts a project, a catalog or saved presenter reference, a product image reference, and an approved script; `capabilities_list` publishes its live availability, price, workflow version, and input hints. It returns one durable job id, supports captions as an explicit opt-in, and reuses the same workspace presenter identity across renders. Campaign publishing remains a separate, identifier-based confirmation step.

See `examples/` for local upload, review-first editing, provider-limit continuation, partner handling, and the non-secret project-binding shape. A real `.sigmora/project.json` binding should remain uncommitted.

### Publishing

`@sigmora/agent-kit` publishes from the public mirror, never from the private monorepo, because npm attaches a provenance statement only for a public source repository. The mirror carries `.github/workflows/publish.yml` (this directory's copy is inert in the monorepo): pushing a tag `agent-kit-v<package.json version>` to the mirror runs the kit's tests and `npm publish --provenance --access public`. Configure an npm trusted publisher for the mirror's `publish.yml`, or an `NPM_TOKEN` secret in the mirror for the first publish.

### Package verification

From this directory:

```sh
npm test
npm run validate
npm run package:check
```

`validate` checks every host template's required endpoint/auth shape, strict-JSON templates, manifest/version alignment, dependency policy, executable CLI wiring, and secret references. `package:check` verifies the actual `npm pack --dry-run` file list. Codex plugin and portable-skill validators are additional repository release gates.

### External release gates

This bundle can be validated locally without production credentials. Public rollout still requires server deployment of the upload control plane, native marketplace review where applicable, provider-terms review, and recorded live-host certification against a dedicated Sigmora test workspace. Paid render and partner-credit scenarios must run only in an explicitly authorized sandbox.

### Sigma skill (REST)

`rest-skill/sigmora/` drives Sigma, Sigmora's co-editor, over `/v1/sigma` with a member API key and a dependency-free Node script (`rest-skill/sigmora/scripts/sigmora.mjs`). It sits outside `skills/` on purpose: the Claude Code, Codex and ZCode plugins load everything in `skills/` (the playbook skills and `sigmora-media`), and this skill needs `SIGMORA_API_KEY` and bills each Sigma turn, which an OAuth MCP install never does. Install it on its own with `npx skills add https://sigmora.org/kit/sigmora-skill.zip`; sigmora.org serves that archive from the same files. It is not part of the ChatGPT bundle, where the host model is the brain and Sigmora runs no inference.

## License

MIT. See `LICENSE`.
