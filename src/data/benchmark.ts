export type ScoreSource = "real" | "mock";
export type Category =
  | "Long-document summarization"
  | "Code debugging"
  | "Multi-turn instruction retention"
  | "Code-mixed input";

export interface TaskScore {
  taskId: string;
  category: Category;
  openRouter: number | null;
  groq: number | null;
  source: ScoreSource | "pending";
}

/**
 * T1–T10: the repository has verified aggregate results, but the exact
 * per-task scores are not included in this starter data file. They remain
 * pending until imported from runs/scores_v1.csv.
 *
 * T11–T30: illustrative mock values for layout development only.
 * Mock values are deliberately excluded from official averages.
 */
const categoryFor = (taskNumber: number): Category => {
  if (taskNumber <= 8) return "Long-document summarization";
  if (taskNumber <= 16) return "Code debugging";
  if (taskNumber <= 24) return "Multi-turn instruction retention";
  return "Code-mixed input";
};

const mockValues: Array<[number, number]> = [
  [2, 2], [3, 2], [2, 1], [3, 3], [2, 2],
  [1, 2], [3, 2], [2, 1], [2, 2], [3, 2],
  [2, 3], [1, 2], [3, 2], [2, 1], [2, 2],
  [3, 3], [2, 1], [1, 2], [2, 2], [3, 2],
];

export const taskScores: TaskScore[] = Array.from({ length: 30 }, (_, index) => {
  const taskNumber = index + 1;
  const taskId = `T${String(taskNumber).padStart(2, "0")}`;

  if (taskNumber <= 10) {
    return {
      taskId,
      category: categoryFor(taskNumber),
      openRouter: null,
      groq: null,
      source: "pending",
    };
  }

  const [openRouter, groq] = mockValues[index - 10];
  return {
    taskId,
    category: categoryFor(taskNumber),
    openRouter,
    groq,
    source: "mock",
  };
});

export const models = [
  {
    provider: "OpenRouter",
    modelId: "nvidia/nemotron-3-ultra-550b-a55b:free",
    verifiedAverage: 2.73,
    verifiedTasks: "T1–T10 aggregate",
    automatedChecks: "T2: 3/3 · T9: verify",
  },
  {
    provider: "Groq",
    modelId: "openai/gpt-oss-120b",
    verifiedAverage: 2.4,
    verifiedTasks: "T1–T10 aggregate",
    automatedChecks: "T2: 0/3 · T9: verify",
  },
] as const;

export const categoryRanges = [
  { name: "Long-document summarization", range: "T01–T08", count: 8 },
  { name: "Code debugging", range: "T09–T16", count: 8 },
  { name: "Multi-turn instruction retention", range: "T17–T24", count: 8 },
  { name: "Code-mixed input", range: "T25–T30", count: 6 },
] as const;

export const verifiedSummary = {
  taskRange: "T1–T10",
  openRouterAverage: 2.73,
  groqAverage: 2.4,
  verifiedAggregateCoverage: 10,
  totalTaskCount: 30,
  mockTaskCount: 20,
};
