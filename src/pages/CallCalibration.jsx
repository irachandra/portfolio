import { Link } from "react-router-dom";
import { usePageTitle } from "../lib.js";
import Diagram from "../components/Diagram.jsx";

export default function CallCalibration() {
  usePageTitle("Call Calibration — Ira Chandramouli");
  return (
    <main id="main" className="wrap cs">
      <p className="crumbs"><Link to="/#work">Work</Link> / Call Calibration</p>

      <div className="cs-head">
        <h1>Call Calibration</h1>
        <p className="role-line">Freddie Mac · Product, design and sole developer · Nov 2025 – present</p>
        <p className="summary">An AI pipeline that grades mortgage collection calls, built so a compliance team can check every grade it gives.</p>
        <ul className="tags" aria-label="Results">
          <li>6.5× monthly call review volume</li>
          <li>23 hours a month saved</li>
          <li>18% of 1,065 calls flagged</li>
        </ul>
      </div>

      <h2>Problem</h2>
      <p>A business operations team reviews collection calls between mortgage servicers and homeowners, mostly on non-performing loans. Every call was graded by hand, about 45 a month, so coverage was limited by people's time. Reviewing individual calls was useful, but the team also needed to understand whether the same issues were coming up repeatedly across different calls and servicers.</p>

      <h2>What I recommended and built</h2>
      <p>After talking with business users, I realized grading calls was only part of the problem. They also needed to understand patterns across servicers, identify recurring failures, and see where compliance was breaking down. I recommended building an analytics tool around the grading pipeline rather than stopping at the planned single table of scores. The result shows trends by month, servicer and question.</p>
      <p>I got the screens approved with the designers and built the whole data and reporting layer, on top of a pipeline that transcribes on-prem, strips personal information before the model sees anything, and checks every grade in code. It's built as one pipeline other teams can join: a new business unit is a configuration change, not new code, and each team sees only its own data.</p>

      <figure className="diagram">
        <Diagram name="call-calibration" />
        <figcaption>The pipeline, simplified. Raw audio and transcripts are handled before any text reaches the grading model.</figcaption>
      </figure>

      <h2>What happened</h2>
      <ul>
        <li><strong>Coverage:</strong> call review went from about 45 hand-graded calls a month to 292, roughly 6.5 times the coverage, and the team saves about 23 hours a month.</li>
        <li><strong>Compliance findings:</strong> since Release 3 launched in August 2026, it has scored 1,065 calls across four servicers. 18% failed at least one compliance check and were routed for further review, so servicer coaching could focus on them.</li>
        <li><strong>Governance:</strong> I secured AI governance approval with PII redaction, versioned prompts, schema validation and sampled human review, which opened a path to production for later AI use cases.</li>
        <li><strong>Model choice:</strong> I benchmarked three LLM deployments against historical manual grades, worked with analysts to resolve scoring discrepancies, and selected and deployed a new model to production.</li>
      </ul>

      <h2>Not built, and why</h2>
      <ul className="notbuilt">
        <li><strong>Automatic action on a grade.</strong> A person reviews a sample before anyone acts, and the output never feeds a loan decision.</li>
        <li><strong>A hosted transcription API.</strong> Call audio holds personal information, so it stays inside the company network. We pay for that by running the model ourselves.</li>
      </ul>

      <h2>What I'd do differently</h2>
      <p>I underestimated how much the grading prompt would need to evolve once we started processing real calls. Having a set of manually graded calls ready from the beginning would have made it easier to evaluate those changes. We also wrote down two other lessons: automated tests are what make upgrades safe, and model changes have to be planned for.</p>

      <h2>What's next</h2>
      <p>Bring more business units onto the same pipeline. The first step is testing whether the grading prompt holds up for other teams' calls, then tuning the pipeline for the larger call volume that brings.</p>

      <details className="more">
        <summary>Details: stack, how it works, decisions</summary>

        <dl className="meta">
          <dt>Stack</dt>
          <dd>Python 3.11, Flask, LangGraph, self-hosted Whisper, FredAI (Freddie Mac's internal OpenAI-compatible LLM), PostgreSQL, Kubernetes on AWS, Angular</dd>
          <dt>Status</dt>
          <dd>In production since January 2026. Release 3 live since August 2026.</dd>
          <dt>Used by</dt>
          <dd>The whole business operations team that reviews servicer calls, and its reports</dd>
          <dt>Measured by</dt>
          <dd>The goal going in was coverage: a broad set of graded calls instead of a small hand-graded sample. Time saved was measured after launch.</dd>
          <dt>Role</dt>
          <dd>I acted as product manager, designer and developer: gathered the analytics needs with the business users, got the screens approved with the designers.</dd>
        </dl>

        <h3>How it works</h3>
        <p>Two independent pipelines, sized to their bottlenecks: audio transcription capped at two concurrent jobs, and documents run as a LangGraph graph with parallel workers. For Release 3 I built the application's whole database schema, the Angular reporting dashboard, and an 11-endpoint reporting API with 6 filter dimensions and Excel export.</p>

        <h3>Decisions and trade-offs</h3>
        <ol className="decisions">
          <li><span className="what">Don't trust the model's arithmetic.</span><p>Every response is validated against a JSON Schema and totals are recomputed in code. Invalid responses are flagged but still stored, so no call's data is lost. Cost: flagged results need a person to look at them.</p></li>
          <li><span className="what">Version every prompt.</span><p>Prompts are registered at startup with a version and use case and stored in full, so every result traces back to the exact prompt that produced it, with a rule for when results from different versions can be compared. Cost: older results aren't always comparable.</p></li>
          <li><span className="what">Make onboarding configuration, not code.</span><p>A directory group maps to a use case, so each business unit sees only its own data and a new group needs no code change. Cost: access rules need the same review as code.</p></li>
          <li><span className="what">Quarantine, don't delete.</span><p>Audio files that fail processing are set aside for manual recovery instead of being dropped.</p></li>
        </ol>

        <h3>Also</h3>
        <p>The product owner's estimate is that the pipeline could cover roughly 60,000 calls. This is a capacity estimate, not measured review volume.</p>
        <blockquote className="quote"><p>“Using AI-driven call grading across a large loan sample enables us to identify targeted opportunities with servicers … ultimately improving outcomes and keeping more borrowers in their homes.”</p><footer>— A member of the team that uses the tool</footer></blockquote>
        <blockquote className="quote"><p>“Consistently exceeds expectations as the lead for high-impact initiatives like Call Calibration.”</p><footer>— My manager's feedback</footer></blockquote>
        <p className="notice">Internal tool at Freddie Mac. No internal data or screenshots.</p>
      </details>

      <nav className="next-prev" aria-label="Case studies">
        <Link to="/#work">← All work</Link>
        <Link to="/work/lux-studio">Next: Lux Studio →</Link>
      </nav>
    </main>
  );
}
