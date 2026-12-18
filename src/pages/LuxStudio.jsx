import { Link } from "react-router-dom";
import { usePageTitle } from "../lib.js";
import Diagram from "../components/Diagram.jsx";

export default function LuxStudio() {
  usePageTitle("Lux Studio — Ira Chandramouli");
  return (
    <main id="main" className="wrap cs">
      <p className="crumbs"><Link to="/#work">Work</Link> / Lux Studio</p>

      <div className="cs-head">
        <h1>Lux Studio</h1>
        <p className="role-line">Freddie Mac · Led product, design, and development from 0 to 1</p>
        <p className="summary">A drag-and-drop tool where analysts, designers and product owners build screens from the company's real production components and export working Angular code.</p>
        <ul className="tags" aria-label="Results">
          <li>47% less design-to-dev time</li>
          <li>63% less developer build time</li>
          <li>6-team pilot → division-wide</li>
        </ul>
      </div>

      <h2>Problem</h2>
      <p>Design and development used different components. Analysts wrote requirements, designers worked in Justinmind and Figma, and developers built with the production Angular library. I watched a product owner spend a month going back and forth with a designer because the prototypes kept missing business functions, and analysts on other teams described the same loop.</p>

      <h2>What I recommended and built</h2>
      <p>The fix wasn't a better handoff. It was closing the gap between what was used to design and what was used to develop.</p>
      <p>I defined the product, designed it and built it. People drag the company's production design-system components onto a canvas, see guideline checks while they build, and export working Angular code. As more people started using the tool, I got a better sense of what each group needed. Designers wanted templates to keep screens consistent, while analysts wanted to connect multiple screens and walk through an entire business process.</p>

      <figure className="diagram">
        <Diagram name="lux-studio" />
        <figcaption>Export, simplified. The LLM is used for one step only: writing the TypeScript class.</figcaption>
      </figure>

      <h2>What happened</h2>
      <p>Three different measures improved:</p>
      <ul>
        <li>The full workflow took <strong>47% less time</strong>, from initial design through product owner approval to an implemented screen.</li>
        <li>With code export, developers spent <strong>63% less time</strong> turning an approved design into working code and integrating it into the production codebase.</li>
        <li><strong>Requirement to a screen the product owner signs off on:</strong> from up to a month to as little as two days, though it varies.</li>
      </ul>
      <p>After one working session, an analyst linked 10+ screens and presented the full flow to leadership.</p>

      <h3>How it spread</h3>
      <p>It started as a pilot with 6 teams. What took it to the whole division wasn't a feature. It was demos: I showed senior leaders, the design-system team, developer forums and other teams what they could build with it. 12 teams across the division now build on one shared tool.</p>

      <h2>Not built, and why</h2>
      <ul className="notbuilt">
        <li><strong>A Figma replacement.</strong> I wanted to make building standard screens easier without taking away the flexibility designers have in Figma. Lux Studio replaces the standard-screen work designers were doing in Justinmind.</li>
        <li><strong>AI-written HTML.</strong> The layout already defines the HTML, so code writes it the same way every time, and every export matches its prototype. The model only writes the TypeScript class, with the component docs in its prompt.</li>
      </ul>

      <h2>What I'd do differently</h2>
      <p>I spent too long adding features before showing it around. What actually spread it from 6 teams to the whole division was demos, so I'd start demoing much earlier.</p>

      <h2>What's next</h2>
      <p>Before it goes company-wide I want three things: designers find it intuitive enough to drop Justinmind, non-technical people build screens on their own, and the code holds up at enterprise scale.</p>

      <details className="more">
        <summary>Details: stack, features, decisions</summary>

        <dl className="meta">
          <dt>Role</dt>
          <dd>Software Engineer II, Single-Family Servicing at Freddie Mac · June 2023 – present · McLean, VA</dd>
          <dt>Stack</dt>
          <dd>Angular 19, TypeScript, RxJS, D3.js, Playwright, Python and Flask, Docker, Gradle, Kubernetes on AWS, LLM code generation and vision (GPT-4.1 via FredAI, Freddie Mac's internal LLM)</dd>
          <dt>Used by</dt>
          <dd>12 teams across the Single-Family Servicing division. It serves four groups: designers prototype with the real components and need no Angular; developers get a working component from a layout in seconds; product teams share clickable prototypes instead of screenshots; and new team members learn the component library visually.</dd>
          <dt>Measured by</dt>
          <dd>Time from a requirement to a screen the product owner signs off on, plus design-to-development and developer build time (see What happened).</dd>
        </dl>

        <h3>Before Lux Studio</h3>
        <p>Designers prototyped in Justinmind and Figma, not with the production Angular components, and some analysts had started sharing AI-generated screens that didn't match the production components at all.</p>

        <h3>Features</h3>
        <p>88+ production Angular components across 3 supported versions of the design system. Multi-page prototypes with screen linking, a full-screen play mode, 50-step undo and a per-column data editor, so non-technical users never touch JSON. 23 real-time checks cover form fields, layout, accessibility and component usage, and each one jumps straight to the problem. An AI vision pipeline turns any UI screenshot into an editable component tree. It also hosts the official component documentation developers use: 55 interactive pages covering 30+ component packages.</p>

        <h3>Decisions and trade-offs</h3>
        <ol className="decisions">
          <li><span className="what">Design with the components that ship.</span><p>A prototype made from production components is already close to the screen that ships. Cost: the tool is tied to the company's component library.</p></li>
          <li><span className="what">Generate the HTML in code.</span><p>Output stays consistent from one export to the next. Cost: the HTML generator is code to maintain as the component library changes.</p></li>
          <li><span className="what">Catch guideline violations while building, not at code review.</span><p>A design that breaks a guideline is fixed on the canvas, not found after a developer has already built it.</p></li>
          <li><span className="what">Import screenshots in two stages.</span><p>Screenshot to structure, then structure to a tree of real, editable components, instead of image straight to code.</p></li>
        </ol>
        <p className="notice">Internal tool at Freddie Mac. No internal data or screenshots.</p>
      </details>

      <nav className="next-prev" aria-label="Case studies">
        <Link to="/work/call-calibration">← Call Calibration</Link>
        <Link to="/work/compliance-gate">Next: Compliance Gate →</Link>
      </nav>
    </main>
  );
}
