import { measureDraft, type NoteDraft } from "./lib/draft";

export type { NoteDraft };

/**
 * What the note editor shows under the textarea while the Student types:
 * how long the draft is, the limit the server enforces, and whether the
 * draft is over it.
 */
export function describeNoteDraft(body: string): NoteDraft {
  return measureDraft(body);
}
