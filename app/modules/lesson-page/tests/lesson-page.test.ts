import { describe, it, expect } from "vitest";
import { runLessonAction } from "../index.server";

const params = { slug: "any-course", lessonId: "1" };

function post(fields: Record<string, string>) {
  return new Request("http://localhost/courses/any-course/lessons/1", {
    method: "POST",
    body: new URLSearchParams(fields),
  });
}

async function statusOfThrown(promise: Promise<unknown>) {
  try {
    await promise;
  } catch (thrown) {
    return (thrown as { init?: { status?: number } }).init?.status;
  }
  throw new Error("expected the action to throw");
}

describe("runLessonAction", () => {
  it("rejects a post with no intent as a bad request", async () => {
    expect(await statusOfThrown(runLessonAction(post({}), params))).toBe(400);
  });

  it("rejects an intent the lesson page does not know", async () => {
    expect(
      await statusOfThrown(
        runLessonAction(post({ intent: "delete-course" }), params)
      )
    ).toBe(400);
  });
});
