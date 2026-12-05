
export default function Methodology() {
  return (
    <section className="page-content">
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            BENCHMARK WORKSPACE / EVALUATION DESIGN
          </div>
          <h1>Methodology</h1>
          <p className="page-description">
            How models are evaluated, scored and compared over time.
          </p>
        </div>

        <div className="environment-label">
          <span className="status-dot" />
          Protocol v1
        </div>
      </div>

      {/* 01 - Evaluation protocol */}
      <div className="section-heading">
        <div>
          <span>01</span>
          <h2>Evaluation protocol</h2>
        </div>
      </div>

      <div className="metric-grid">
        <div className="metric-card">
          <span className="panel-label">FIXED PROMPTS</span>
          <h2>30</h2>
          <p>Same prompt set across evaluated models.</p>
        </div>

        <div className="metric-card">
          <span className="panel-label">RUNS PER TASK</span>
          <h2>3</h2>
          <p>Repeated runs for each prompt and model.</p>
        </div>

        <div className="metric-card">
          <span className="panel-label">TEMPERATURE</span>
          <h2>0.0</h2>
          <p>Configured consistently across evaluations.</p>
        </div>

        <div className="metric-card">
          <span className="panel-label">SCORING SCALE</span>
          <h2>0–3</h2>
          <p>Four-level task scoring rubric.</p>
        </div>
      </div>

      {/* 02 - Benchmark categories */}
      <div className="section-heading">
        <div>
          <span>02</span>
          <h2>Benchmark categories</h2>
        </div>
      </div>

      <div className="content-panel">
        <p>T01–T08 · Long-document summarization</p>
        <p>T09–T16 · Code debugging</p>
        <p>T17–T24 · Multi-turn instruction retention</p>
        <p>T25–T30 · Code-mixed Devanagari/English input</p>
      </div>

      {/* 03 - Scoring rubric */}
      <div className="section-heading">
        <div>
          <span>03</span>
          <h2>Scoring rubric</h2>
        </div>
      </div>

      <div className="content-panel rubric-list">
        <div>
          <strong>3</strong>
          <section>
            <b>Perfect</b>
            <p>Fully satisfies the task requirements.</p>
          </section>
        </div>

        <div>
          <strong>2</strong>
          <section>
            <b>Minor degradation</b>
            <p>Small errors or omissions.</p>
          </section>
        </div>

        <div>
          <strong>1</strong>
          <section>
            <b>Severe degradation</b>
            <p>Significant failure to follow requirements.</p>
          </section>
        </div>

        <div>
          <strong>0</strong>
          <section>
            <b>Failure</b>
            <p>Does not successfully complete the task.</p>
          </section>
        </div>
      </div>

      {/* 04 - Data integrity */}
      <div className="section-heading">
        <div>
          <span>04</span>
          <h2>Data integrity</h2>
        </div>
      </div>

      <div className="content-panel">
        <p>
          Verified results and illustrative mock values are kept separate.
          Mock values are excluded from all verified aggregates.
        </p>

        <p>
          Automated checks and human-graded evaluations are identified
          separately. Missing data is reported as unavailable, not zero.
        </p>
      </div>
    </section>
  );
}
