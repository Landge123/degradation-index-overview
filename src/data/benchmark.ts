
import scoresCsv from "./scores_v1.csv?raw";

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
  openRouterRuns: number[];
  groqRuns: number[];
  openRouterAutomatedPassRate: string | null;
  groqAutomatedPassRate: string | null;
  openRouterNotes: string;
  groqNotes: string;
  source: ScoreSource | "pending";
}

interface CsvRecord {
  model: string;
  task_id: string;
  score_run1: string;
  score_run2: string;
  score_run3: string;
  automated_pass_rate: string;
  notes: string;
}

/**
 * Parses CSV while preserving quoted fields and commas.
 */
function parseCsv(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let insideQuotes = false;

  const csv = input.replace(/^\uFEFF/, "");

  for (let i = 0; i < csv.length; i++) {
    const char = csv[i];

    if (char === '"') {
      if (insideQuotes && csv[i + 1] === '"') {
        field += '"';
        i++;
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (char === "," && !insideQuotes) {
      row.push(field);
      field = "";
    } else if ((char === "\n" || char === "\r") && !insideQuotes) {
      if (char === "\r" && csv[i + 1] === "\n") i++;

      row.push(field);

      if (row.some((value) => value.trim() !== "")) {
        rows.push(row);
      }

      row = [];
      field = "";
    } else {
      field += char;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function loadCsvRecords(csv: string): CsvRecord[] {
  const [header, ...rows] = parseCsv(csv);

  if (!header) {
    throw new Error("Benchmark CSV is empty.");
  }

  const requiredColumns = [
    "model",
    "task_id",
    "score_run1",
    "score_run2",
    "score_run3",
    "automated_pass_rate",
    "notes",
  ];

  const indexes = requiredColumns.map((column) =>
    header.indexOf(column)
  );

  if (indexes.some((index) => index === -1)) {
    throw new Error("Benchmark CSV is missing required columns.");
  }

  return rows.map((row) => {
    const value = (column: string) =>
      row[header.indexOf(column)]?.trim() ?? "";

    return {
      model: value("model").toLowerCase(),
      task_id: value("task_id"),
      score_run1: value("score_run1"),
      score_run2: value("score_run2"),
      score_run3: value("score_run3"),
      automated_pass_rate: value("automated_pass_rate"),
      notes: value("notes"),
    };
  });
}

function getRuns(record: CsvRecord): number[] {
  return [
    record.score_run1,
    record.score_run2,
    record.score_run3,
  ]
    .filter((value) => value !== "")
    .map(Number);
}

function average(runs: number[]): number | null {
  if (runs.length === 0) return null;

  return runs.reduce((total, score) => total + score, 0) / runs.length;
}

function categoryFor(taskNumber: number): Category {
  if (taskNumber <= 8) return "Long-document summarization";
  if (taskNumber <= 16) return "Code debugging";
  if (taskNumber <= 24) return "Multi-turn instruction retention";
  return "Code-mixed input";
}

const records = loadCsvRecords(scoresCsv);

const recordMap = new Map<string, CsvRecord>();

for (const record of records) {
  const normalizedTaskId = `T${String(
  Number(record.task_id.replace(/^T/i, ""))
).padStart(2, "0")}`;

const key = `${record.model}-${normalizedTaskId}`;

  if (recordMap.has(key)) {
    throw new Error(`Duplicate benchmark record: ${key}`);
  }

  recordMap.set(key, record);
}

function getRecord(model: string, taskId: string) {
  return recordMap.get(`${model}-${taskId}`) ?? null;
}

export const taskScores: TaskScore[] = Array.from(
  { length: 30 },
  (_, index) => {
    const taskNumber = index + 1;
    const taskId = `T${String(taskNumber).padStart(2, "0")}`;

    const openRouterRecord = getRecord("openrouter", taskId);
    const groqRecord = getRecord("groq", taskId);

    const openRouterRuns = openRouterRecord
      ? getRuns(openRouterRecord)
      : [];

    const groqRuns = groqRecord
      ? getRuns(groqRecord)
      : [];

    const complete =
      openRouterRuns.length === 3 &&
      groqRuns.length === 3 &&
      [...openRouterRuns, ...groqRuns].every(
        (score) => Number.isFinite(score) && score >= 0 && score <= 3
      );

    return {
      taskId,
      category: categoryFor(taskNumber),
      openRouter: average(openRouterRuns),
      groq: average(groqRuns),
      openRouterRuns,
      groqRuns,
      openRouterAutomatedPassRate:
        openRouterRecord?.automated_pass_rate || null,
      groqAutomatedPassRate:
        groqRecord?.automated_pass_rate || null,
      openRouterNotes: openRouterRecord?.notes ?? "",
      groqNotes: groqRecord?.notes ?? "",
      source: complete ? "real" : "pending",
    };
  }
);

function getModelAverage(
  tasks: TaskScore[],
  model: "openRouter" | "groq"
): number {
  const scores = tasks
    .map((task) => task[model])
    .filter((score): score is number => score !== null);

  if (scores.length === 0) return 0;

  return scores.reduce((sum, score) => sum + score, 0) / scores.length;
}

const baselineTasks = taskScores.filter(
  (task) => Number(task.taskId.slice(1)) <= 10
);

export const models = [
  {
    provider: "OpenRouter",
    modelId: "nvidia/nemotron-3-ultra-550b-a55b:free",
    verifiedAverage: getModelAverage(baselineTasks, "openRouter"),
    overallAverage: getModelAverage(taskScores, "openRouter"),
    verifiedTasks: "T1–T30",
    automatedChecks: "T2: 3/3 · T9: 2/3",
  },
  {
    provider: "Groq",
    modelId: "openai/gpt-oss-120b",
    verifiedAverage: getModelAverage(baselineTasks, "groq"),
    overallAverage: getModelAverage(taskScores, "groq"),
    verifiedTasks: "T1–T30",
    automatedChecks: "T2: 0/3 · T9: 0/3",
  },
] as const;

export const categoryRanges = [
  { name: "Long-document summarization", range: "T01–T08", count: 8 },
  { name: "Code debugging", range: "T09–T16", count: 8 },
  { name: "Multi-turn instruction retention", range: "T17–T24", count: 8 },
  { name: "Code-mixed input", range: "T25–T30", count: 6 },
] as const;

export const verifiedSummary = {
  taskRange: "T1–T30",
  openRouterAverage: getModelAverage(taskScores, "openRouter"),
  groqAverage: getModelAverage(taskScores, "groq"),
  verifiedAggregateCoverage: taskScores.filter(
    (task) => task.source === "real"
  ).length,
  totalTaskCount: 30,
  mockTaskCount: taskScores.filter(
    (task) => task.source === "mock"
  ).length,
  completedRunCount: taskScores.reduce(
    (total, task) =>
      total + task.openRouterRuns.length + task.groqRuns.length,
    0
  ),
  plannedRunCount: 180,
};
