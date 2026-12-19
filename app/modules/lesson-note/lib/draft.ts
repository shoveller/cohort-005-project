import { MAX_NOTE_LENGTH } from "~/lib/notes";

export type NoteDraft = {
  length: number;
  limit: number;
  tooLong: boolean;
};

export function measureDraft(body: string): NoteDraft {
  return {
    length: body.length,
    limit: MAX_NOTE_LENGTH,
    tooLong: body.length > MAX_NOTE_LENGTH,
  };
}
