import { measureDraft, type NoteDraft } from "./lib/draft";

export type { NoteDraft };

/**
 * What the note editor shows under the textarea while the Student types:
 * how long the draft is as the server counts it, the limit the server
 * enforces, and whether the draft is empty or over the limit.
 */
export function describeNoteDraft(body: string): NoteDraft {
  return measureDraft(body);
}
