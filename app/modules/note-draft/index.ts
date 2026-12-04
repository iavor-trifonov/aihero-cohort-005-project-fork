import { MAX_NOTE_LENGTH } from "~/lib/notes";
import { describe, type NoteDraft } from "./lib/describe";

export type { NoteDraft };

/**
 * What the lesson note editor should show for the text in its box: the
 * character count, and whether Save does anything useful. The save action
 * still validates; this keeps the button from offering a save it would refuse.
 */
export function describeNoteDraft(
  draft: string,
  savedBody: string | null,
  limit: number = MAX_NOTE_LENGTH
): NoteDraft {
  return describe(draft, savedBody, limit);
}
