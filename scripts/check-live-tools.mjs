#!/usr/bin/env node
/**
 * Every tool a skill names must be on Sigmora's production MCP server today
 * (docs/launch/GHOSTFEED-LESSONS-POSITIONING-AND-SKILLS.md §3.1 "Only what's
 * live"). Reads every skills/<name>/SKILL.md, collects each backticked
 * snake_case word, and checks it against the live `tools/list` (which answers
 * without a key). Values that are not tools (statuses, modes) are listed below.
 *
 *   node scripts/check-live-tools.mjs [--url https://api.sigmora.org/mcp] [--json]
 *
 * Exits 1 and names each missing tool when a skill names one production lacks.
 */

import { readdirSync, readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const url = args.includes('--url') ? args[args.indexOf('--url') + 1] : 'https://api.sigmora.org/mcp';
const asJson = args.includes('--json');
const NOT_TOOLS = new Set([
  // Statuses and modes the playbook skills quote.
  'draft_only', 'review_first', 'full_auto', 'awaiting_review', 'qa_failed', 'not_feasible', 'content_not_cleared', 'stale_proposal',
  // Values in sigmora-media's workflow contract (context and billing modes).
  'artifacts_only', 'session_summary', 'full_transcript', 'provider_billed_external', 'partner_billed_external', 'sigmora_metered',
]);

const response = await fetch(url, {
  method: 'POST',
  headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
  body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} }),
});
const raw = await response.text();
const json = JSON.parse(raw.startsWith('event:') || raw.startsWith('data:') ? raw.split('\n').find((line) => line.startsWith('data:')).slice(5) : raw);
const live = new Set((json.result?.tools ?? []).map((tool) => tool.name));
if (live.size === 0) {
  process.stderr.write(`tools/list at ${url} returned no tools (HTTP ${response.status})\n`);
  process.exit(1);
}

const report = [];
for (const entry of readdirSync(path.join(ROOT, 'skills'), { withFileTypes: true })) {
  const file = path.join(ROOT, 'skills', entry.name, 'SKILL.md');
  if (!entry.isDirectory() || !existsSync(file)) continue;
  const named = [...new Set([...readFileSync(file, 'utf8').matchAll(/`([a-z][a-z0-9]*(?:_[a-z0-9]+)+)`/g)].map((m) => m[1]))].filter((t) => !NOT_TOOLS.has(t));
  report.push({ skill: entry.name, tools: named.length, missing: named.filter((tool) => !live.has(tool)) });
}
const missing = report.filter((row) => row.missing.length > 0);
if (asJson) process.stdout.write(`${JSON.stringify({ url, liveTools: live.size, checkedAt: new Date().toISOString(), skills: report }, null, 2)}\n`);
else {
  process.stdout.write(`${url}: ${live.size} tools live\n`);
  for (const row of report) process.stdout.write(`${row.missing.length ? 'MISSING' : 'ok     '} ${row.skill} (${row.tools} tools)${row.missing.length ? `: ${row.missing.join(', ')}` : ''}\n`);
}
process.exit(missing.length ? 1 : 0);
