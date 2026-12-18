import { Link } from "react-router-dom";
import { usePageTitle } from "../lib.js";
import Diagram from "../components/Diagram.jsx";

export default function ComplianceGate() {
  usePageTitle("Compliance Gate — Ira Chandramouli");
  return (
    <main id="main" className="wrap cs">
      <p className="crumbs"><Link to="/#work">Work</Link> / Compliance Gate</p>

      <div className="cs-head">
        <h1>Compliance Gate</h1>
        <p className="role-line">Freddie Mac · Team build · My part: trust model, privacy design, demos · Aug – Oct 2026</p>
        <p className="summary">A GenAI pull-request reviewer that proves which coding standards AI-assisted code was written under, without recording anything about the developer.</p>
        <ul className="tags" aria-label="Results">
          <li>37% less review time</li>
          <li>3rd of 40+ hackathon teams</li>
          <li>Backed for org-wide rollout</li>
        </ul>
      </div>

      <h2>Problem</h2>
      <p>AI coding tools were rolling out to every developer, with Kiro as the standard and org-wide steering files telling it which patterns and libraries to follow. Teams needed a way to verify whether AI-generated code actually followed those engineering standards. But asking developers to document every AI interaction would create friction and raise privacy concerns.</p>

      <h2>What I recommended and built</h2>
      <p>I helped shape the trust model and privacy approach, focusing on how we could verify which standards applied without tracking individual developers or collecting their prompts and code. A big consideration for me was how developers would feel about using the tool. I wanted to give governance the information it needed without making developers feel like their working habits were being monitored.</p>
      <p>I designed the audit model to log only the IDs and versions of the engineering standards each coding session loads for use. The tool separately checks every pull request against the current rules, so changes take effect immediately. Coding agents and pull-request checks use the same org-wide steering files.</p>

      <figure className="diagram">
        <Diagram name="compliance-gate" />
        <figcaption>Simplified view. The signed record proves origin; the live check evaluates compliance against today's rules.</figcaption>
      </figure>

      <h2>What happened</h2>
      <p>Pull-request review time fell by 37% on my team, where it reviews 10 to 20 pull requests a day. It placed 3rd of 40+ teams at the division's Code Jam 2026 hackathon. I led the demos that followed, and division leaders are now backing a production rollout across the organization.</p>

      <h2>Not built, and why</h2>
      <ul className="notbuilt">
        <li><strong>Blocking merges.</strong> Its verdict is posted to each pull request but stays advisory until every failure has been reviewed and confirmed to fail for valid reasons.</li>
        <li><strong>Any record of the developer.</strong> No prompts, keystrokes or code are stored, and the dashboard has no field that identifies a person. The dashboard helps us understand which standards are causing problems without identifying individual developers.</li>
      </ul>

      <h2>What I'd do differently</h2>
      <p>We built the checks before checking the standards themselves. Some failures turned out to be outdated or irrelevant steering files, not bad code, and sorting those by hand is part of why it's still advisory. I'd review the steering files with their owners first.</p>

      <h2>What's next</h2>
      <p>Once its failures have proven reliable, let it block merges, so the standards are enforced, not just reported.</p>

      <details className="more">
        <summary>Details: stack, how it works, decisions</summary>

        <dl className="meta">
          <dt>Stack</dt>
          <dd>Python, Ed25519 signing, RFC 8785 JSON canonicalization, SQLite, Bitbucket pull-request integration, Kiro, Gradle, Docker</dd>
          <dt>Recognition</dt>
          <dd>3rd of 40+ teams at Freddie Mac's Single-Family Code Jam 2026 hackathon, recognized for implementation strength and a demo-ready result</dd>
          <dt>Measured by</dt>
          <dd>Pull-request review time before and after adoption, and whether each failure is valid: a real issue in the code, a mistake by the tool, or a steering file that's stale, wrong or not relevant. On my team it flags real issues several times a day and rarely flags wrongly.</dd>
        </dl>

        <h3>How it works</h3>
        <p>The workstation record is bound to the reviewed commit and signed with Ed25519; the private key never leaves the signing service, and the author comes from the authenticated caller, not the record. When the pull request opens, a seven-stage, fail-closed check verifies the record, re-fetches the current rules and re-runs them on the actual diff. A pull request that references no standards is still graded against the full active rule set, which closes the obvious way around it. The adoption dashboard tracks gate health, failures by stage and the most-failed rules over 24 hours, 7 days and 30 days, with no field that identifies a developer.</p>

        <h3>Decisions and trade-offs</h3>
        <ol className="decisions">
          <li><span className="what">Sign once, re-check live.</span><p>Cost: every pull request pays for a fresh check instead of trusting an earlier result.</p></li>
          <li><span className="what">Fail closed, but never break normal review.</span><p>A missing, tampered, expired or revoked record fails the check. A failure in the gate itself is isolated, so it never degrades the team's normal AI code review.</p></li>
          <li><span className="what">Treat some failures as feedback on the standards.</span><p>When a steering file wasn't used, the file may be stale, wrong or not relevant. Those cases go to the group that manages the org-wide steering files. Cost: every failure still needs a person to decide which kind it is.</p></li>
        </ol>
        <p className="notice">Internal tool at Freddie Mac. No internal data or screenshots.</p>
      </details>

      <nav className="next-prev" aria-label="Case studies">
        <Link to="/work/lux-studio">← Lux Studio</Link>
        <Link to="/work/argusai">Next: ArgusAI →</Link>
      </nav>
    </main>
  );
}
