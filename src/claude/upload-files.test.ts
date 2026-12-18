import { afterAll, beforeAll, describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { extractUploadableFiles, IMAGE_EXTS } from "./session-manager.js";

describe("extractUploadableFiles", () => {
  let dir: string;
  beforeAll(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "upload-"));
    for (const f of ["a.pdf", "a.png", "a.jpg"]) fs.writeFileSync(path.join(dir, f), "x");
  });
  afterAll(() => fs.rmSync(dir, { recursive: true, force: true }));
  const text = () => `${dir}/a.pdf\n${dir}/a.png\n\`${dir}/a.jpg\``;

  it("skips images in the general scan", () => {
    expect(extractUploadableFiles(text(), dir)).toEqual([`${dir}/a.pdf`]);
  });
  it("finds images in the image scan", () => {
    expect(extractUploadableFiles(text(), dir, IMAGE_EXTS)).toEqual([`${dir}/a.png`, `${dir}/a.jpg`]);
  });
});
