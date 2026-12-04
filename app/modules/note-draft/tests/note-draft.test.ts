import { describe, it, expect } from "vitest";
import { describeNoteDraft } from "../index";
import { MAX_NOTE_LENGTH } from "~/lib/notes";

describe("describeNoteDraft", () => {
  it("offers a save for new text when there is no saved note", () => {
    expect(describeNoteDraft("Remember Result<T>", null)).toEqual({
      length: 18,
      limit: MAX_NOTE_LENGTH,
      tooLong: false,
      empty: false,
      unchanged: false,
      unsaved: true,
      canSave: true,
    });
  });

  it("does not offer a save for an empty or blank box", () => {
    expect(describeNoteDraft("", null)).toMatchObject({
      empty: true,
      canSave: false,
    });
    expect(describeNoteDraft("   \n ", null)).toMatchObject({
      length: 0,
      empty: true,
      unsaved: false,
      canSave: false,
    });
  });

  it("does not offer a save when the box holds the saved note", () => {
    expect(describeNoteDraft("my note", "my note")).toMatchObject({
      unchanged: true,
      unsaved: false,
      canSave: false,
    });
  });

  it("treats whitespace around the saved note as unchanged, as the save trims", () => {
    expect(describeNoteDraft("  my note\n", "my note")).toMatchObject({
      unchanged: true,
      canSave: false,
    });
  });

  it("offers a save once the saved note is edited", () => {
    expect(describeNoteDraft("my note, edited", "my note")).toMatchObject({
      unchanged: false,
      unsaved: true,
      canSave: true,
    });
  });

  it("allows exactly the limit and refuses one character more", () => {
    expect(describeNoteDraft("abcde", null, 5)).toMatchObject({
      length: 5,
      limit: 5,
      tooLong: false,
      canSave: true,
    });
    expect(describeNoteDraft("abcdef", null, 5)).toMatchObject({
      length: 6,
      tooLong: true,
      canSave: false,
    });
  });

  it("counts and measures the limit after trimming, like the save action", () => {
    expect(describeNoteDraft("  abcde  ", null, 5)).toMatchObject({
      length: 5,
      tooLong: false,
      canSave: true,
    });
  });
});
