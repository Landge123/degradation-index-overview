import { useState } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, X } from "lucide-react";
import { categoryRanges, models, taskScores } from "../../data/benchmark";
import type { Category, TaskScore } from "../../data/benchmark";
import ScoreCell from "../../components/common/ScoreCell";

export default function Overview() {
  const [selectedTask, setSelectedTask] = useState<TaskScore | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<"All categories" | Category>("All categories");
  const visibleTasks = categoryFilter === "All categories" ? taskScores : taskScores.filter((task) => task.category === categoryFilter);
  return (
<section className="page-content">
          <div className="page-heading">
            <div><div className="eyebrow">BENCHMARK WORKSPACE / WEEK 1</div><h1>Overview</h1><p className="page-description">A snapshot of model reliability across the current evaluation.</p></div>
            <div className="environment-label"><span className="status-dot" /> Preliminary baseline</div>
          </div>

          <div className="metric-grid">
            <article className="metric-card"><span className="metric-label">MODELS EVALUATED</span><strong>02</strong><span className="metric-foot">OpenRouter · Groq</span></article>
            <article className="metric-card"><span className="metric-label">BENCHMARK TASKS</span><strong>30</strong><span className="metric-foot">Across 4 categories</span></article>
            <article className="metric-card"><span className="metric-label">VERIFIED DATA COVERAGE</span><strong>10<span className="metric-unit">/30</span></strong><span className="metric-foot">T1–T10 aggregate available</span></article>
            <article className="metric-card"><span className="metric-label">PLANNED RUN SLOTS</span><strong>180</strong><span className="metric-foot">30 tasks × 3 runs × 2 models · planned</span></article>
          </div>

          <p className="data-note run-slot-note"><AlertCircle size={15} /> 180 is the planned number of run slots, not a claim that all runs are complete. Verified aggregate scores currently cover T1–T10 only.</p>

          <section className="section-block">
            <div className="section-heading"><div><span className="section-index">01</span><h2>Model comparison</h2></div><span className="section-note">VERIFIED AGGREGATE · T1–T10</span></div>
            <div className="model-grid">
              {models.map((model) => (
                <article className="model-card" key={model.provider}>
                  <div className="model-card-top"><span className="provider-name">{model.provider}</span><span className="verified-tag"><CheckCircle2 size={13} /> Aggregate available</span></div>
                  <code>{model.modelId}</code>
                  <div className="model-score"><strong>{model.verifiedAverage.toFixed(2)}</strong><span>/ 3.00</span></div>
                  <div className="score-track"><span style={{ width: `${(model.verifiedAverage / 3) * 100}%` }} /></div>
                  <div className="model-card-foot"><span>{model.verifiedTasks}</span><span>{model.automatedChecks}</span></div>
                </article>
              ))}
            </div>
          </section>

          <section className="section-block">
            <div className="section-heading section-heading--wrap">
              <div><span className="section-index">02</span><h2>Task performance matrix</h2><p className="section-subtitle">Select a task to inspect its data status.</p></div>
              <label className="filter-control">Category <span className="select-wrap"><select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value as "All categories" | Category)}><option>All categories</option>{categoryRanges.map((category) => <option key={category.name}>{category.name}</option>)}</select><ChevronDown size={14} /></span></label>
            </div>
            <div className="heatmap-panel">
              <div className="heatmap-legend">
                <span><i className="legend-swatch legend-swatch--3" />3 · Perfect</span>
                <span><i className="legend-swatch legend-swatch--2" />2 · Minor degradation</span>
                <span><i className="legend-swatch legend-swatch--1" />1 · Severe degradation</span>
                <span><i className="legend-swatch legend-swatch--0" />0 · Failure</span>
                <span><i className="legend-swatch legend-swatch--mock" />Mock</span>
              </div>
              <div className="heatmap-head"><span>Task</span><span>OpenRouter</span><span>Groq</span><span>Source</span></div>
              {visibleTasks.map((task, index) => {
                const previousCategory = index > 0 ? visibleTasks[index - 1].category : null;
                const showCategory = previousCategory !== task.category;
                return (
                  <div key={task.taskId}>
                    {showCategory && <div className="heatmap-category"><span>{task.category}</span><span className="mono">{categoryRanges.find((item) => item.name === task.category)?.range}</span></div>}
                    <button className={`heatmap-row ${selectedTask?.taskId === task.taskId ? "heatmap-row--selected" : ""}`} onClick={() => setSelectedTask(task)}>
                      <span className="task-id">{task.taskId}</span>
                      <span><ScoreCell score={task.openRouter} source={task.source} /></span>
                      <span><ScoreCell score={task.groq} source={task.source} /></span>
                      <span className={`source-label source-label--${task.source}`}>{task.source === "real" ? "VERIFIED" : task.source === "mock" ? "MOCK DATA" : "PENDING"}</span>
                    </button>
                  </div>
                );
              })}
              {selectedTask && (
                <div className="task-inspector">
                  <div><span className="panel-label">SELECTED TASK</span><strong>{selectedTask.taskId}</strong><span>{selectedTask.category}</span></div>
                  <div className="inspector-status"><AlertCircle size={16} /><span>{selectedTask.source === "pending" ? "Exact per-task scores have not been imported yet." : selectedTask.source === "mock" ? "Illustrative mock values. Excluded from all official averages." : "Verified evaluation data."}</span></div>
                  <button className="close-inspector" aria-label="Close task details" onClick={() => setSelectedTask(null)}><X size={16} /></button>
                </div>
              )}
            </div>
            <p className="data-note"><AlertCircle size={15} /> T1–T10 verified aggregate averages are shown above. Their individual task scores are pending import. T11–T30 are illustrative mock scores and are excluded from official averages.</p>
          </section>

          <div className="bottom-grid">
            <section className="section-block compact-section">
              <div className="section-heading"><div><span className="section-index">03</span><h2>Automated checks</h2></div></div>
              <div className="checks-panel">
                <div className="check-row"><div><strong>T2 · JSON validity</strong><span>json.loads() validation</span></div><div className="check-results"><b>OpenRouter 3/3</b><b>Groq 0/3</b></div></div>
                <div className="check-row"><div><strong>T9 · Code execution</strong><span>Python execution check</span></div><div className="check-results"><b>OpenRouter · verify</b><b>Groq · 0/3</b></div></div>
                <p className="panel-footnote">Selected automated checks only. Not all tasks are automatically graded.</p>
              </div>
            </section>
            <section className="section-block compact-section">
              <div className="section-heading"><div><span className="section-index">04</span><h2>Data coverage</h2></div></div>
              <div className="coverage-panel">
                <div className="coverage-top"><strong>Week 1 baseline</strong><span>10 / 30 tasks</span></div>
                <div className="coverage-track"><span /></div>
                <div className="coverage-legend"><span><i className="coverage-dot coverage-dot--verified" />Verified aggregate</span><span><i className="coverage-dot coverage-dot--mock" />Mock values</span></div>
                <p>Trend comparisons are withheld until sufficient verified weekly observations are available.</p>
              </div>
            </section>
          </div>
        </section>
  );
}
