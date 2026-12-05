import { useMemo, useState } from "react";
import { AlertCircle, ChevronDown, X } from "lucide-react";
import { categoryRanges, taskScores } from "../../data/benchmark";
import type { Category, TaskScore } from "../../data/benchmark";
import ScoreCell from "../../components/common/ScoreCell";

export default function ResultsPage() {
  const [category, setCategory] = useState<"All categories" | Category>("All categories");
  const [source, setSource] = useState<"All data" | "T1–T10 range" | "Mock">("All data");
  const [modelFilter, setModelFilter] = useState<"Both models" | "OpenRouter" | "Groq">("Both models");
  const [selected, setSelected] = useState<TaskScore | null>(null);

  const filteredTasks = useMemo(() => taskScores.filter((task) => {
    const categoryMatch = category === "All categories" || task.category === category;
    const sourceMatch = source === "All data"
      || (source === "T1–T10 range" && task.taskId <= "T10")
      || (source === "Mock" && task.source === "mock");
    return categoryMatch && sourceMatch;
  }), [category, source]);

//  const displayedModels = models.filter((model) =>
//   modelFilter === "Both models" || model.provider === modelFilter
// );

  return (
    <section className="page-content results-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">BENCHMARK WORKSPACE / MOCK-SCORED TASKS</div>
          <h1>Results</h1>
          <p className="page-description">Inspect task scores, data provenance and the current verified baseline.</p>
        </div>
        <div className="environment-label"><span className="status-dot" /> Week 1 · Preliminary</div>
      </div>

      <div className="results-summary-grid">
        <article className="results-summary-card">
          <span className="metric-label">OPENROUTER · VERIFIED T1–T10</span>
          <strong>2.73 <small>/ 3.00</small></strong>
          <span className="metric-foot">Aggregate score only</span>
        </article>
        <article className="results-summary-card">
          <span className="metric-label">GROQ · VERIFIED T1–T10</span>
          <strong>2.40 <small>/ 3.00</small></strong>
          <span className="metric-foot">Aggregate score only</span>
        </article>
        <article className="results-summary-card">
          <span className="metric-label">TASK-LEVEL SCORES</span>
          <strong>20 <small>/ 30</small></strong>
          <span className="metric-foot">Mock values for T11–T30</span>
        </article>
        <article className="results-summary-card">
          <span className="metric-label">RUN-LEVEL BREAKDOWN</span>
          <strong className="summary-unavailable">N/A</strong>
          <span className="metric-foot">Individual run records not loaded</span>
        </article>
      </div>

      <div className="results-integrity-note">
        <AlertCircle size={16} />
        <p><strong>Data integrity:</strong> T1–T10 have verified aggregate averages, but their individual task scores are not present in this source folder. T11–T30 display illustrative mock scores. Mock values are not included in the verified averages.</p>
      </div>

      <section className="section-block">
        <div className="section-heading section-heading--wrap">
          <div>
            <span className="section-index">01</span>
            <h2>Task results</h2>
            <p className="section-subtitle">Filter the benchmark tasks and select a row to inspect its data status.</p>
          </div>
          <div className="results-filter-bar">
            <label className="filter-control">Category
              <span className="select-wrap">
                <select value={category} onChange={(event) => setCategory(event.target.value as typeof category)}>
                  <option>All categories</option>
                  {categoryRanges.map((item) => <option key={item.name}>{item.name}</option>)}
                </select><ChevronDown size={14} />
              </span>
            </label>
            <label className="filter-control">Data source
              <span className="select-wrap">
                <select value={source} onChange={(event) => setSource(event.target.value as typeof source)}>
                  <option>All data</option><option>T1–T10 range</option><option>Mock</option>
                </select><ChevronDown size={14} />
              </span>
            </label>
            <label className="filter-control">Model
              <span className="select-wrap">
                <select value={modelFilter} onChange={(event) => setModelFilter(event.target.value as typeof modelFilter)}>
                  <option>Both models</option><option>OpenRouter</option><option>Groq</option>
                </select><ChevronDown size={14} />
              </span>
            </label>
          </div>
        </div>

        <div className="results-table-panel">
          <div className="results-table-meta">
            <span>SHOWING <strong>{filteredTasks.length}</strong> OF 30 TASKS</span>
            <span>Scores use a 0–3 rubric</span>
          </div>
          <div className="results-table-scroll">
            <table className="results-table">
              <thead>
                <tr>
                  <th>Task</th><th>Category</th>
                  {modelFilter !== "Groq" && <th>OpenRouter</th>}
                  {modelFilter !== "OpenRouter" && <th>Groq</th>}
                  <th>Data status</th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.map((task) => (
                  <tr key={task.taskId} className={selected?.taskId === task.taskId ? "results-row-selected" : ""} onClick={() => setSelected(task)}>
                    <td><button className="task-link" onClick={() => setSelected(task)}>{task.taskId}<span>Inspect</span></button></td>
                    <td>{task.category}</td>
                    {modelFilter !== "Groq" && <td><ScoreCell score={task.openRouter} source={task.source} /></td>}
                    {modelFilter !== "OpenRouter" && <td><ScoreCell score={task.groq} source={task.source} /></td>}
                    <td><span className={`result-source result-source--${task.source}`}>{task.source === "real" ? "VERIFIED" : task.source === "mock" ? "MOCK DATA" : "AGGREGATE ONLY"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredTasks.length === 0 && <div className="results-empty">No tasks match the selected filters.</div>}
          </div>
          <div className="results-table-legend">
            <span><i className="legend-swatch legend-swatch--3" /> 3 · Perfect</span>
            <span><i className="legend-swatch legend-swatch--2" /> 2 · Minor degradation</span>
            <span><i className="legend-swatch legend-swatch--1" /> 1 · Severe degradation</span>
            <span><i className="legend-swatch legend-swatch--0" /> 0 · Failure</span>
            <span><i className="legend-swatch legend-swatch--mock" /> Mock</span>
          </div>
        </div>

        {selected && (
          <div className="result-detail-panel">
            <div className="result-detail-heading">
              <div><span className="panel-label">TASK INSPECTOR</span><h3>{selected.taskId}</h3><span>{selected.category}</span></div>
              <button className="close-inspector" aria-label="Close task details" onClick={() => setSelected(null)}><X size={16} /></button>
            </div>
            {selected.source === "mock" ? (
              <>
                <div className="result-detail-scores">
                  <div><span>OpenRouter · illustrative</span><ScoreCell score={selected.openRouter} source="mock" /></div>
                  <div><span>Groq · illustrative</span><ScoreCell score={selected.groq} source="mock" /></div>
                </div>
                <p className="data-note"><AlertCircle size={15} /> These are mock task scores used to complete the interface. They are not measured results and are excluded from official aggregates.</p>
              </>
            ) : (
              <>
                <div className="aggregate-context">
                  <div className="aggregate-context-heading">
                    <span className="panel-label">VERIFIED AGGREGATE CONTEXT</span>
                    <span className="result-source result-source--real">T1–T10 RANGE</span>
                  </div>
                  <div className="aggregate-context-grid">
                    <div><span>OpenRouter aggregate</span><strong>2.73 <small>/ 3.00</small></strong></div>
                    <div><span>Groq aggregate</span><strong>2.40 <small>/ 3.00</small></strong></div>
                  </div>
                  <p className="aggregate-context-caption">These are averages across T1–T10, not the individual score for {selected.taskId}.</p>
                </div>
                <div className="result-detail-unavailable">
                  <AlertCircle size={16} />
                  <p>The verified T1–T10 aggregate is available, but the individual score for {selected.taskId} is not present in the currently connected source data. Import the original task-level CSV values to show this task's score.</p>
                </div>
              </>
            )}
            <div className="run-breakdown-placeholder">
              <span className="panel-label">INDIVIDUAL RUNS</span>
              <strong>Run-level records not loaded</strong>
              <p>Three-run score breakdowns will appear here once the raw evaluation records are connected.</p>
            </div>
          </div>
        )}
      </section>

      <section className="section-block">
        <div className="section-heading"><div><span className="section-index">02</span><h2>Scoring reference</h2></div><span className="section-note">0–3 SCALE</span></div>
        <div className="scoring-reference-grid">
          <div><i className="legend-swatch legend-swatch--3" /><strong>3 · Perfect</strong><span>Meets the task requirements.</span></div>
          <div><i className="legend-swatch legend-swatch--2" /><strong>2 · Minor degradation</strong><span>Small issue, mostly correct.</span></div>
          <div><i className="legend-swatch legend-swatch--1" /><strong>1 · Severe degradation</strong><span>Major issue or incomplete result.</span></div>
          <div><i className="legend-swatch legend-swatch--0" /><strong>0 · Failure</strong><span>Fails the task requirements.</span></div>
        </div>
      </section>
    </section>
  );
}
