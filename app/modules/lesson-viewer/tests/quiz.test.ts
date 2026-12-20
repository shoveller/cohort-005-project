import { beforeEach, describe, expect, it, vi } from "vitest";
import { createTestDb, seedBaseData, type TestDb } from "~/test/setup";
import * as schema from "~/db/schema";

let testDb: TestDb;
vi.mock("~/db", () => ({
  get db() {
    return testDb;
  },
}));

import { getQuizInLesson } from "../quiz.server";

// lesson-viewer reads quizzes but has no function that creates one, so the
// lesson and quiz rows are inserted directly.
function addLessonWithQuiz(moduleId: number, position: number) {
  const lesson = testDb
    .insert(schema.lessons)
    .values({ moduleId, title: `Lesson ${position}`, position })
    .returning()
    .get();
  const quiz = testDb
    .insert(schema.quizzes)
    .values({ lessonId: lesson.id, title: "Quiz", passingScore: 0.7 })
    .returning()
    .get();
  return { lesson, quiz };
}

describe("getQuizInLesson", () => {
  let first: ReturnType<typeof addLessonWithQuiz>;
  let second: ReturnType<typeof addLessonWithQuiz>;

  beforeEach(() => {
    testDb = createTestDb();
    const { course } = seedBaseData(testDb);
    const courseModule = testDb
      .insert(schema.modules)
      .values({ courseId: course.id, title: "Module", position: 1 })
      .returning()
      .get();
    first = addLessonWithQuiz(courseModule.id, 1);
    second = addLessonWithQuiz(courseModule.id, 2);
  });

  it("returns the quiz when it belongs to the lesson", () => {
    expect(getQuizInLesson(first.quiz.id, first.lesson.id)).toEqual(first.quiz);
  });

  it("returns nothing for a quiz that belongs to another lesson", () => {
    expect(getQuizInLesson(second.quiz.id, first.lesson.id)).toBeUndefined();
  });

  it("returns nothing for a quiz that does not exist", () => {
    expect(getQuizInLesson(9999, first.lesson.id)).toBeUndefined();
  });
});
