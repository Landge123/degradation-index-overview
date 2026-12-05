
export default function About() {
  return (
    <section className="page-content">
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            BENCHMARK WORKSPACE / PROJECT INFORMATION
          </div>
          <h1>About</h1>
          <p className="page-description">
            Understanding the purpose behind The Degradation Index.
          </p>
        </div>

        <div className="environment-label">
          <span className="status-dot" />
          Independent benchmark
        </div>
      </div>

      {/* 01 - Introduction */}
      <div className="about-intro content-panel">
        <span className="panel-label">01 / THE PROJECT</span>

        <h2>
          AI reliability should be measured over time,
          not just at a single point.
        </h2>

        <p>
          The Degradation Index is an ongoing benchmark that evaluates
          how consistently AI assistants handle everyday tasks across
          repeated weekly evaluations.
        </p>

        <p>
          Rather than measuring only how capable a model can be,
          this project focuses on whether it continues to follow
          instructions, retain context, produce correct outputs and
          handle practical tasks reliably.
        </p>
      </div>

      {/* 02 - The problem */}
      <div className="section-heading">
        <div>
          <span>02</span>
          <h2>The problem</h2>
        </div>
      </div>

      <div className="content-panel">
        <h3>Consistency is a different measurement from capability.</h3>

        <p>
          AI assistants can produce strong results in individual
          interactions. However, a single successful response does
          not establish that the same model will behave consistently
          across different sessions or evaluation rounds.
        </p>

        <p>
          Changes in model versions, provider infrastructure and
          underlying model routing can make longitudinal evaluation
          important.
        </p>
      </div>

      {/* 03 - What we measure */}
      <div className="section-heading">
        <div>
          <span>03</span>
          <h2>What we measure</h2>
        </div>
      </div>

      <div className="about-dimensions">
        <div className="content-panel">
          <span className="panel-label">T01–T08</span>
          <h3>Long-document summarization</h3>
          <p>
            Following instructions and preserving important
            information when working with longer content.
          </p>
        </div>

        <div className="content-panel">
          <span className="panel-label">T09–T16</span>
          <h3>Code debugging</h3>
          <p>
            Identifying programming errors and providing
            appropriate corrections.
          </p>
        </div>

        <div className="content-panel">
          <span className="panel-label">T17–T24</span>
          <h3>Multi-turn instruction retention</h3>
          <p>
            Retaining and following instructions across
            multiple conversation turns.
          </p>
        </div>

        <div className="content-panel">
          <span className="panel-label">T25–T30</span>
          <h3>Code-mixed input</h3>
          <p>
            Handling mixed Devanagari and English language
            inputs accurately.
          </p>
        </div>
      </div>

      {/* 04 - Scope and limitations */}
      <div className="section-heading">
        <div>
          <span>04</span>
          <h2>Scope and limitations</h2>
        </div>
      </div>

      <div className="content-panel">
        <h3>What this benchmark does not claim</h3>

        <p>
          The Degradation Index is not a general intelligence
          ranking or a comprehensive measure of model capability.
        </p>

        <p>
          Its findings are limited to the selected models,
          fixed prompts, evaluation conditions and scoring
          methodology used in each benchmark version.
        </p>

        <p>
          Historical trends require repeated verified evaluation
          rounds. Illustrative mock values are excluded from
          verified results and comparisons.
        </p>
      </div>

      {/* 05 - Project direction */}
      <div className="section-heading">
        <div>
          <span>05</span>
          <h2>Project direction</h2>
        </div>
      </div>

      <div className="content-panel">
        <h3>Build a transparent record of AI reliability.</h3>

        <p>
          The long-term goal is to maintain a reproducible,
          transparent evaluation process that makes changes
          in everyday AI assistant reliability easier to inspect
          and understand.
        </p>
      </div>
    </section>
  );
}
