import { describe, it, expect } from "vitest";
import { describeNoteDraft } from "../index";
import { MAX_NOTE_LENGTH } from "~/lib/notes";

describe("describeNoteDraft", () => {
  it("counts the characters in the draft against the note limit", () => {
    expect(describeNoteDraft("hello")).toEqual({
      length: 5,
      limit: MAX_NOTE_LENGTH,
      tooLong: false,
    });
  });

  it("is not too long for an empty draft", () => {
    expect(describeNoteDraft("")).toEqual({
      length: 0,
      limit: MAX_NOTE_LENGTH,
      tooLong: false,
    });
  });

  it("is not too long at exactly the limit", () => {
    const draft = describeNoteDraft("a".repeat(MAX_NOTE_LENGTH));
    expect(draft.length).toBe(MAX_NOTE_LENGTH);
    expect(draft.tooLong).toBe(false);
  });

  it("is too long one character past the limit", () => {
    const draft = describeNoteDraft("a".repeat(MAX_NOTE_LENGTH + 1));
    expect(draft.length).toBe(MAX_NOTE_LENGTH + 1);
    expect(draft.tooLong).toBe(true);
  });
});
