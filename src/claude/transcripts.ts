import fs from "node:fs";
import os from "node:os";
import path from "node:path";

/**
 * Whether Claude Code still has the transcript for `sessionId`, i.e. whether resuming it can work.
 *
 * A channel's stored session id can outlive its transcript: Claude Code deletes transcripts it
 * considers old (`cleanupPeriodDays`, 30 days by default), and the bot's DB never hears about it.
 * Resuming such an id fails every message with "No conversation found with session ID".
 *
 * Looks for `<id>.jsonl` in every project directory rather than computing the encoded directory
 * name, because that encoding isn't a simple rule (see findSessionDir in commands/sessions.ts).
 * If the projects directory can't be read at all, answers true: let the resume try rather than
 * silently dropping a conversation that may well exist.
 */
export function transcriptExists(
  sessionId: string,
  root: string = path.join(os.homedir(), ".claude", "projects"),
): boolean {
  let dirs: string[];
  try {
    dirs = fs.readdirSync(root);
  } catch {
    return true;
  }
  return dirs.some((d) => fs.existsSync(path.join(root, d, `${sessionId}.jsonl`)));
}
