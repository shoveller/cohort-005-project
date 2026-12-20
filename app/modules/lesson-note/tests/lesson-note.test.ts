import { describe, it, expect } from "vitest";
import { describeNoteDraft } from "../index";
import { MAX_NOTE_LENGTH } from "~/lib/notes";

describe("describeNoteDraft", () => {
  it("counts the characters in the draft against the note limit", () => {
    expect(describeNoteDraft("hello")).toEqual({
      length: 5,
      limit: MAX_NOTE_LENGTH,
      empty: false,
      tooLong: false,
    });
  });

  it("is empty but not too long for an empty draft", () => {
    expect(describeNoteDraft("")).toEqual({
      length: 0,
      limit: MAX_NOTE_LENGTH,
      empty: true,
      tooLong: false,
    });
  });

  it("is empty for a draft of only whitespace", () => {
    expect(describeNoteDraft("  \n\t ")).toMatchObject({
      length: 0,
      empty: true,
    });
  });

  it("does not count leading and trailing whitespace, as the server trims it", () => {
    const draft = describeNoteDraft(`  ${"a".repeat(MAX_NOTE_LENGTH)}\n\n`);
    expect(draft.length).toBe(MAX_NOTE_LENGTH);
    expect(draft.empty).toBe(false);
    expect(draft.tooLong).toBe(false);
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
