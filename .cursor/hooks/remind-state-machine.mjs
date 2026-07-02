#!/usr/bin/env node
/**
 * Reminds agent to update state machine tests when ticket module files change.
 */
import { readFileSync } from "node:fs";

const input = readFileSync(0, "utf8");
let payload;
try {
  payload = JSON.parse(input);
} catch {
  process.exit(0);
}

const filePath = String(payload.file_path ?? payload.path ?? "");
if (!filePath.includes("ticket") || filePath.includes(".test.")) {
  process.exit(0);
}

const msg =
  "Ticket module edited. Verify: (1) status changes use ticket-state-machine, " +
  "(2) ticket-state-machine.test.ts covers transitions, (3) invalid → 409.";

process.stdout.write(JSON.stringify({ additional_context: msg }));
process.exit(0);
