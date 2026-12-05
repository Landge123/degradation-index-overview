import type { TaskScore } from "../../data/benchmark";

export default function ScoreCell({ score, source }: { score: number | null; source: TaskScore["source"] }) {
  if (source === "pending" || score === null) return <span className="score-cell score-cell--pending">N/A</span>;
  return (
    <span className={`score-cell score-cell--${score} ${source === "mock" ? "score-cell--mock" : ""}`} title={source === "mock" ? "Illustrative mock score" : "Verified score"}>
      {score}<small>/3</small>
    </span>
  );
}
