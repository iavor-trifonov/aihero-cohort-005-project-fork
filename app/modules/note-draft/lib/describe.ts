export type NoteDraft = {
  /** Characters in the box, as the counter shows them. */
  length: number;
  limit: number;
  /** Measured after trimming, the same way the save action measures it. */
  tooLong: boolean;
  empty: boolean;
  /** The box still holds what was last saved (saved notes are stored trimmed). */
  unchanged: boolean;
  canSave: boolean;
};

export function describe(
  draft: string,
  savedBody: string | null,
  limit: number
): NoteDraft {
  const trimmed = draft.trim();
  const tooLong = trimmed.length > limit;
  const empty = trimmed.length === 0;
  const unchanged = savedBody !== null && trimmed === savedBody;

  return {
    length: draft.length,
    limit,
    tooLong,
    empty,
    unchanged,
    canSave: !tooLong && !empty && !unchanged,
  };
}
