import { Link } from "react-router-dom";
import { usePageTitle } from "../lib.js";
import Diagram from "../components/Diagram.jsx";

// Short shape (Dec 3, 2026): role line, 3 tags, one visual, Problem / What I recommended and built /
// What happened / Not built, and why / What's next. Everything else is kept, unchanged, under "Details".
export default function CallCalibration() {
  usePageTitle("Call Calibration — Ira Chandramouli");
  return (
    <main id="main" className="wrap cs">
      <p className="crumbs"><Link to="/#work">Work</Link> / Call Calibration</p>

      <div className="cs-head">
        <h1>Call Calibration</h1>
        <p className="role-line">Freddie Mac · Lead and sole developer · Nov 2025 – present</p>
        <p className="summary">An AI pipeline that grades mortgage collection calls, built so a compliance team can check every grade it gives.</p>
        <ul className="tags" aria-label="Results">
          <li>45 → 292 calls a month</li>
          <li>23 hours a month saved</li>
          <li>18% of calls flagged</li>
        </ul>
      </div>

      <figure className="diagram lead-visual">
        <Diagram name="call-calibration" />
        <figcaption>The pipeline, simplified. Raw audio and transcripts are handled before any text reaches the grading model.</figcaption>
      </figure>

      <h2>Problem</h2>
      <p>A business operations team reviews collection calls between mortgage servicers and homeowners, mostly on non-performing loans. Every call was graded by hand, about 45 a month, so coverage was limited by people's time. And the team's real questions were about servicers, across many calls, which one call at a time can't answer.</p>

      <h2>What I recommended and built</h2>
      <p>The plan was one table of calls, questions and AI grades. After talking with the business users, I recommended turning it into an analytics tool: trends over time, servicers side by side, and the questions that fail most. I got the screens approved with the designers and built the whole data and reporting layer, on top of a pipeline that transcribes on-prem, strips personal information before the model sees anything, and checks every grade in code. It's built as one pipeline other teams can join: a new business unit is a configuration change, not new code, and each team sees only its own data.</p>

      <h2>What happened</h2>
      <p>Review went from about 45 hand-graded calls a month to about 292, roughly 6.5 times the coverage, and the team saves about 23 hours a month. Since August 2026 it has scored 1,065 calls across 4 servicers and flagged a failed compliance check on 18% of them. It's one of the division's first AI business use cases in production.</p>

      <h2>Not built, and why</h2>
      <ul className="notbuilt">
        <li><strong>Automatic action on a grade.</strong> A person reviews a sample before anyone acts, and the output never feeds a loan decision.</li>
        <li><strong>A hosted transcription API.</strong> Call audio holds personal information, so it stays inside the company network. We pay for that by running the model ourselves.</li>
      </ul>

      <h2>What's next</h2>
      <p>Fix the performance issues in the code, and test whether the grading prompt holds up for other teams' needs. The lessons we wrote down: prompt tuning isn't a launch task, it takes sustained iteration; human oversight and risk controls matter; automated tests are what make upgrades safe; and model changes have to be planned for.</p>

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
          <dd>I acted as product manager, designer and developer: gathered the analytics needs with the business users, got the screens approved with the designers, and delivered beyond the planned scope within the promised timeframe.</dd>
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
        <p>I delivered 44 of the 52 story points in the MVP3 release, and 30.4% of all story points in the Servicing GenAI program, the largest share among its 19 engineers. The team graded about 45 calls a month by hand; the product owner's estimate is that the pipeline could cover roughly 60,000.</p>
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
