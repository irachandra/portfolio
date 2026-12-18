import { Link } from "react-router-dom";
import { usePageTitle, asset } from "../lib.js";
import Diagram from "../components/Diagram.jsx";

export default function Tricentis() {
  usePageTitle("Tricentis: bulk test configuration — Ira Chandramouli");
  return (
    <main id="main" className="wrap cs">
      <p className="crumbs"><Link to="/#more">Earlier work</Link> / Tricentis</p>

      <div className="cs-head">
        <h1>Bulk test configuration</h1>
        <p className="role-line">Tricentis · Frontend Development Intern · May – Sep 2022 · Atlanta, GA</p>
        <p className="summary">A React proof of concept that generates test runs for every device configuration instead of having testers copy them by hand.</p>
        <ul className="tags" aria-label="Facts">
          <li>768 hand-copied runs in one small example</li>
          <li>Components for the first enterprise design system</li>
          <li>Presented to leadership</li>
        </ul>
      </div>

      <figure className="shot lead-visual">
        <img src={asset("img/tricentis/mockups.webp")} width="792" height="816" loading="lazy"
             alt="Three high-fidelity mockups of the configuration screen, showing variable tables grouped as individual and multiple configurations." />
        <figcaption>Configuration mockups, designed in Figma.</figcaption>
      </figure>

      <h2>Problem</h2>
      <p>Teams run the same tests across many devices, operating systems and CPUs, so testers copied and edited the same test run by hand for every configuration. Three laptop sizes, four CPUs, four RAM sizes, four SSD sizes and four languages is already 768 runs. Client research with a UX researcher and usability testing helped me scope the feature: bulk test creation, plus control over who sees which test cases and variables.</p>

      <h2>What I recommended and built</h2>
      <p>I wanted clients to be able to try the proposed workflow before we invested time building the back end. I designed the bulk-configuration screen in Figma through several rounds of peer review, built each piece as a reusable component for Aura, the company's new design system, and combined them into a working React proof of concept on a mock API, so the client could click through the real flow early.</p>

      <h2>What happened</h2>
      <p>I presented the working React prototype to leadership. I also contributed reusable components to Aura, Tricentis’ first enterprise design system and now the standard across its client-facing products.</p>

      <h2>Not built, and why</h2>
      <ul className="notbuilt">
        <li><strong>The real back end.</strong> The proof of concept only had to prove the flow and show the design and code matched. The plan was to agree the API contract first, so front end and back end could be built in parallel.</li>
      </ul>

      <h2>What I took from it</h2>
      <p>The biggest drag on the team wasn't time zones. It was designers and developers misreading each other. It's the same handoff gap I later built <Link to="/work/lux-studio">Lux Studio</Link> to close.</p>

      <details className="more">
        <summary>Details: stack, flow, decisions</summary>
        <dl className="meta">
          <dt>Stack</dt>
          <dd>Figma, React, TypeScript, Material UI, Storybook</dd>
        </dl>
        <figure className="diagram">
          <Diagram name="tricentis" />
          <figcaption>The proposed flow. The proof of concept automates generating the runs.</figcaption>
        </figure>
        <h3>Decisions and trade-offs</h3>
        <ol className="decisions">
          <li><span className="what">Build on the design system, not one-off UI.</span><p>Every piece was a reusable Aura component on Material UI, so the work could serve other products, not just this feature.</p></li>
          <li><span className="what">Test components on their own first.</span><p>Storybook let me check each component's behavior in isolation before combining them. Together they work as a micro-frontend architecture for the bulk-configuration product.</p></li>
        </ol>
        <figure className="shot">
          <img src={asset("img/tricentis/accelerated-dev.webp")} width="1400" height="709" loading="lazy"
               alt="Internship slide titled The Future, Accelerated Application Development. Three parallel tracks: front end goes from Figma mockup diagrams to an engineered prototype built on Aura UI; API goes from defining the contract to mock APIs, which the prototype uses; back end goes from defining the schema to building the database and business logic to implemented APIs, which the finished app uses." />
          <figcaption>From my internship presentation: front end, API and back end built in parallel.</figcaption>
        </figure>
        <p>At the time, I proposed a role between designers and developers: someone who knows what the code can and can't do and also has an eye for design, so handoffs stop losing information.</p>
      </details>

      <nav className="next-prev" aria-label="Case studies">
        <Link to="/#more">← Earlier work</Link>
        <Link to="/studies/marta">Next: MARTA redesign →</Link>
      </nav>
    </main>
  );
}
