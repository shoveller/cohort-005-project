import { MAX_NOTE_LENGTH } from "~/lib/notes";

export type NoteDraft = {
  length: number;
  limit: number;
  empty: boolean;
  tooLong: boolean;
};

export function measureDraft(body: string): NoteDraft {
  // Measure what the server will store: saveNote trims before it checks.
  const length = body.trim().length;
  return {
    length,
    limit: MAX_NOTE_LENGTH,
    empty: length === 0,
    tooLong: length > MAX_NOTE_LENGTH,
  };
}
