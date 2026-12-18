import { Link } from "react-router-dom";
import { usePageTitle } from "../lib.js";

export default function ArgusAI() {
  usePageTitle("ArgusAI — Ira Chandramouli");
  return (
    <main id="main" className="wrap cs">
      <p className="crumbs"><Link to="/#work">Work</Link> / ArgusAI</p>

      <div className="cs-head">
        <h1>ArgusAI</h1>
        <p className="role-line">Early-stage startup · Designer &amp; Engineer, part-time · Mar 2023 – Mar 2025 · Remote</p>
        <p className="summary">A student-facing AI admissions platform, where students take tests, see their scores and get matched to universities.</p>
        <ul className="tags" aria-label="Results">
          <li>2,000+ student beta</li>
          <li>28% lower onboarding drop-off</li>
          <li>65% explored match explanations</li>
        </ul>
      </div>

      <h2>Problem</h2>
      <p>ArgusAI was building an AI admissions platform that matches students to universities. But a list of recommended schools wasn't enough. In usability tests with groups of about 20 students at a few schools, 57% asked to see and edit how they'd been matched.</p>

      <h2>What I recommended and built</h2>
      <p>I worked directly with the founder, setting product direction and feature priorities for the launch to a 2,000+ student beta. I designed 100+ screens, desktop and mobile, including AI proctoring, then built the student-facing platform myself, with its onboarding, assessment and university-matching flows.</p>
      <p>Based on the tests, I designed and built match explanations so students could see why a school matched them, and profile editing controls so they could update the information behind their matches.</p>

      <h2>What happened</h2>
      <p>I shipped profile customization based on student feedback, and onboarding drop-off fell by 28% after the update. Personalized explanations drove 65% of students to explore why universities were recommended.</p>

      <h2>Not built, and why</h2>
      <ul className="notbuilt">
        <li><strong>A more elaborate matching algorithm.</strong> The students we spoke to weren't necessarily looking for more university recommendations. They wanted to understand why particular universities were being recommended to them and have some control over the results. Making the matching algorithm more elaborate wouldn't address that trust gap.</li>
      </ul>

      <h2>What I'd do differently</h2>
      <p>I would have tested the matching experience separately from onboarding. Getting students through onboarding was only part of the problem. We also needed to understand whether they trusted the recommendations, understood why schools matched, and felt confident using the results.</p>

      <h2>The trade-off</h2>
      <p>Choosing a university is a pretty personal decision. I wanted students to feel involved in that process rather than simply being given a list of schools by an AI.</p>

      <nav className="next-prev" aria-label="Case studies">
        <Link to="/work/compliance-gate">← Compliance Gate</Link>
        <Link to="/#work">All work →</Link>
      </nav>
    </main>
  );
}
