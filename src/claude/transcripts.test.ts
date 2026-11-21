import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { transcriptExists } from "./transcripts.js";

describe("transcriptExists", () => {
  let root: string;
  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), "transcripts-"));
    fs.mkdirSync(path.join(root, "-home-deck-claude-projects-puffers"));
    fs.writeFileSync(path.join(root, "-home-deck-claude-projects-puffers", "live-id.jsonl"), "{}\n");
  });
  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

  it("finds a transcript in any project directory", () => {
    expect(transcriptExists("live-id", root)).toBe(true);
  });

  it("reports a deleted transcript as gone", () => {
    expect(transcriptExists("deleted-id", root)).toBe(false);
  });

  it("lets the resume try when the projects directory can't be read", () => {
    expect(transcriptExists("anything", path.join(root, "missing"))).toBe(true);
  });
});
