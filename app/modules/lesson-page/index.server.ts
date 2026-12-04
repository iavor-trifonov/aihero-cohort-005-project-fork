import { load } from "./lib/load.server";
import { act } from "./lib/action.server";

export type LessonPage = Awaited<ReturnType<typeof load>>;

/**
 * Everything the lesson page shows, for the person in the request. Throws a
 * 404 for an unknown course, a malformed lesson id, or a lesson from another
 * course. Someone who cannot view the content gets the locked view.
 */
export function loadLessonPage(
  request: Request,
  params: { slug: string; lessonId: string }
) {
  return load(request, params);
}

/** Runs the form intent posted to the lesson page, checking its capability. */
export function runLessonAction(
  request: Request,
  params: { slug: string; lessonId: string }
) {
  return act(request, params);
}
