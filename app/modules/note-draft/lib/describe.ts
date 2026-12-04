export type NoteDraft = {
  /** Measured after trimming, the same way the save action measures it. */
  length: number;
  limit: number;
  tooLong: boolean;
  empty: boolean;
  /** The box still holds what was last saved (saved notes are stored trimmed). */
  unchanged: boolean;
  unsaved: boolean;
  canSave: boolean;
};

export function describeDraft(
  draft: string,
  savedBody: string | null,
  limit: number
): NoteDraft {
  const trimmed = draft.trim();
  const tooLong = trimmed.length > limit;
  const empty = trimmed.length === 0;
  const unchanged = savedBody !== null && trimmed === savedBody;

  return {
    length: trimmed.length,
    limit,
    tooLong,
    empty,
    unchanged,
    unsaved: !unchanged && !empty,
    canSave: !tooLong && !empty && !unchanged,
  };
}
