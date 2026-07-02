#!/usr/bin/env node
/**
 * Scans user prompt for likely secrets before submission.
 * Exits 0 always (audit/warn only — does not block).
 */
import { readFileSync } from "node:fs";

const CHUNK = 1024 * 64;
const input = readFileSync(0, "utf8").slice(0, CHUNK);

let payload;
try {
  payload = JSON.parse(input);
} catch {
  process.exit(0);
}

const prompt = String(payload.prompt ?? payload.text ?? "");
const patterns = [
  /AKIA[0-9A-Z]{16}/,
  /-----BEGIN (RSA |EC )?PRIVATE KEY-----/,
  /(api[_-]?key|secret|password|token)\s*[:=]\s*['"][^'"]{8,}['"]/i,
  /postgresql:\/\/[^:]+:[^@]+@/i,
];

for (const re of patterns) {
  if (re.test(prompt)) {
    process.stderr.write(
      "[STS hook] Possible secret detected in prompt. Remove before submitting.\n",
    );
    break;
  }
}

process.exit(0);
