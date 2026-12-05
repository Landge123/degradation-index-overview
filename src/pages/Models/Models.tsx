import { AlertCircle } from "lucide-react";
import { models } from "../../data/benchmark";

export default function ModelsPage() {
  return (
    <section className="page-content models-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">BENCHMARK WORKSPACE / MODEL REGISTRY</div>
          <h1>Models</h1>
          <p className="page-description">The model endpoints included in the current Week 1 evaluation.</p>
        </div>
        <div className="environment-label"><span className="status-dot" /> 2 models registered</div>
      </div>

      <div className="models-intro">
        <div>
          <span className="panel-label">EVALUATION CONFIGURATION</span>
          <strong>Shared evaluation protocol</strong>
          <p>Both endpoints follow the same evaluation protocol. Verified aggregate scores currently cover T1–T10.</p>
        </div>
        <div className="config-facts">
          <div><span>Prompt set</span><strong>30 fixed tasks</strong></div>
          <div><span>Runs per task</span><strong>3</strong></div>
          <div><span>Temperature</span><strong>0.0</strong></div>
        </div>
      </div>

      <div className="section-heading models-section-heading">
        <div><span className="section-index">01</span><h2>Registered models</h2></div>
        <span className="section-note">WEEK 1 BASELINE</span>
      </div>

      <div className="registered-model-grid">
        {models.map((model, index) => (
          <article className="registered-model-card" key={model.provider}>
            <div className="registered-model-top">
              <div>
                <span className="panel-label">PROVIDER {String(index + 1).padStart(2, "0")}</span>
                <h3>{model.provider}</h3>
              </div>
              <span className="model-status model-status--partial"><i /> Partial data</span>
            </div>
            <span className="model-field-label">MODEL IDENTIFIER</span>
            <code className="model-identifier">{model.modelId}</code>
            <div className="registered-score-row">
              <div>
                <span className="model-field-label">VERIFIED AGGREGATE · T1–T10</span>
                <div className="registered-score">{model.verifiedAverage.toFixed(2)}<small> / 3.00</small></div>
              </div>
              <div className="coverage-count"><strong>10 / 30</strong><span>task coverage</span></div>
            </div>
            <div className="score-track"><span style={{ width: `${(model.verifiedAverage / 3) * 100}%` }} /></div>
            <div className="registered-model-meta">
              <div><span>Automated checks</span><strong>{model.automatedChecks}</strong></div>
              <div><span>Evaluation status</span><strong>Partial verified aggregate</strong></div>
              <div><span>Remaining tasks</span><strong>20 mock values · not verified</strong></div>
            </div>
          </article>
        ))}
      </div>

      <section className="section-block">
        <div className="section-heading"><div><span className="section-index">02</span><h2>Comparison summary</h2></div></div>
        <div className="comparison-table-wrap">
          <table className="comparison-table">
            <thead><tr><th>Field</th><th>OpenRouter</th><th>Groq</th></tr></thead>
            <tbody>
              <tr><td>Model identifier</td><td><code>{models[0].modelId}</code></td><td><code>{models[1].modelId}</code></td></tr>
              <tr><td>Verified aggregate</td><td>2.73 / 3.00</td><td>2.40 / 3.00</td></tr>
              <tr><td>Aggregate coverage</td><td>T1–T10</td><td>T1–T10</td></tr>
              <tr><td>Automated checks</td><td>T2: 3/3 · T9: verify</td><td>T2: 0/3 · T9: verify</td></tr>
              <tr><td>T11–T30</td><td>Mock values</td><td>Mock values</td></tr>
            </tbody>
          </table>
        </div>
        <p className="data-note"><AlertCircle size={15} /> Model specifications beyond the provider and exact endpoint identifier are not added here because they have not been independently recorded in the project data. Mock task scores are excluded from the verified aggregates.</p>
      </section>
    </section>
  );
}

