import { Link } from "react-router-dom";
import { usePageTitle, asset } from "../lib.js";
import FernPrint from "../components/FernPrint.jsx";
import { NOTES } from "./Notes.jsx";

export default function Home() {
  usePageTitle('Ira Chandramouli — Product, design and engineering');
  return (
    <main id="main" className="wrap home">
    {/* ===================== HEADER ===================== */}
    <header className="hero">
      <div className="hero-text">
        <p className="kicker"><span className="kicker-mark" aria-hidden="true" />Product · Design · Engineering</p>
        <h1>Ira<br />Chandramouli</h1>
        <p className="lede lede-lg">I design, build and ship AI products. Looking for my next role in AI product management.</p>
        <div className="actions">
          <a className="btn" href={asset("resume/Ira_Chandramouli_Resume.pdf")} target="_blank" rel="noopener">Résumé (PDF) <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="hero-print"><FernPrint /></div>
    </header>

    <ul className="stats" aria-label="Highlights">
      <li><span className="stat-label">Call Calibration</span><span className="big">6.5×</span><span className="stat-text">about 6.5 times more calls reviewed each month by an AI grading platform that also saves its team 23 hours a month</span></li>
      <li><span className="stat-label">Lux Studio</span><span className="big">63%</span><span className="stat-text">less design-to-development time with a prototyping tool now used across my division</span></li>
      <li><span className="stat-label">Compliance Gate</span><span className="big">37%</span><span className="stat-text">about 37% less pull-request review time from a team-built code reviewer, 3rd of 40+ teams</span></li>
    </ul>

    {/* ===================== 01 WORK ===================== */}
    <section id="work" aria-labelledby="work-h">
      <h2 className="section-label" id="work-h">Selected work</h2>
      <p className="section-intro">AI in regulated work has to be checkable before it's trusted. Each of these is built that way: a person reviews the AI's grades, code writes what must be exact, and standards are proven without watching developers.</p>

      <div className="org">
        <div className="org-head">
          <h3>Freddie Mac · Software Developer</h3>
          <span className="when">Jun 2023 – present</span>
        </div>

        <ul className="projects">
          <li>
            <h4><Link to="/work/call-calibration">Call Calibration</Link></h4>
            <p className="role">AI call grading · Lead &amp; sole developer</p>
            <p className="what">Replaced manual call grading with an auditable AI pipeline, in production since January 2026.</p>
            <span className="go" aria-hidden="true">Case study →</span>
          </li>
          <li>
            <h4><Link to="/work/lux-studio">Lux Studio</Link></h4>
            <p className="role">AI prototyping tool · Sole owner</p>
            <p className="what">Lets non-technical teams prototype with real production components and export working code.</p>
            <span className="go" aria-hidden="true">Case study →</span>
          </li>
          <li>
            <h4><Link to="/work/compliance-gate">Compliance Gate</Link></h4>
            <p className="role">GenAI PR reviewer · Team build</p>
            <p className="what">Keeps AI-assisted code auditable and checked against the org's standards on every pull request.</p>
            <span className="go" aria-hidden="true">Case study →</span>
          </li>
        </ul>

        <h4 className="sub">Also at Freddie Mac</h4>
        <ul className="plain">
          <li>
            <span className="t">AI-assisted COBOL modernization</span>
            <div className="d">Replaced three mainframe programs for Rocket Mortgage with a Java service, through a spec-driven AI workflow that logs every approved change. Delivered 2 weeks early, with zero new integration code.</div>
          </li>
          <li>
            <span className="t">CARRIE, an InnerSource agentic framework</span> <span className="d">· in progress</span>
            <div className="d">One of two Trusted Committers. Built human-in-the-loop so agents pause for user context, chose to build over the AWS Strands SDK, and kept every database tool read-only.</div>
          </li>
          <li>
            <span className="t">Teaching engineers to use AI well</span>
            <div className="d">My evaluation of five AI coding assistants influenced leaders' choice of spec-driven development with Kiro as the division standard. Taught a multi-session prompt engineering series to 200+ engineers.</div>
          </li>
        </ul>

        <details className="more" style={{ marginTop: "1.5rem" }}>
          <summary>Details: COBOL, CARRIE, AI enablement</summary>
          <h3>AI-assisted COBOL modernization</h3>
          <p>Single-handedly replaced three COBOL mainframe programs with a Java service that reproduces the mainframe's 11-return-code contract, so the downstream loan pipeline was reused with zero new integration code. AI-generated changes sometimes drifted from legacy behavior, and a silent change in mortgage servicing code is a real risk, so I designed a spec-driven agent workflow where the AI flags ambiguities, routes them to the tech lead and logs every approved change. Delivered two weeks early and beyond the committed scope, and it reached production.</p>
          <h3>CARRIE</h3>
          <p>A framework that lets any team launch AI agents without starting from scratch; its first proof of concept sits behind Loan Central, an internal loan-servicing chatbot. I built its UI, configurable agents and tools, and chat context management, and led its leadership demos. I split it into an installable plugin package with a 7-part developer guide so teams add their own agents without forking it, designed its 11-table conversation data model for audit, and wrote the Python port of the enterprise logging library it depends on (7,617 lines, 402 tests). I chose to build human-in-the-loop into CARRIE over adopting the AWS Strands SDK: cheaper, a better fit and more flexible.</p>
          <h3>AI enablement</h3>
          <p>Piloted five AI coding assistants (GPT, Claude, GitHub Copilot, Amazon Q Developer and Kiro) and presented the findings to engineering leaders. Wrote org-wide guidance on when AI should and shouldn't be used, and built a reusable prompt engineering library for the Investor Reporting division. Talks at the Freddie Mac Developer Forum: Prompt Engineering Fundamentals (200+ engineers), Advanced Prompt Engineering, Meta Prompting Techniques, AI Workflow Automation, Generative AI for Software Engineering, and a GitHub Copilot Enterprise demonstration.</p>
        </details>
      </div>
    </section>

    {/* ===================== MORE WORK ===================== */}
    <section id="more" aria-labelledby="more-h">
      <h2 className="section-label" id="more-h">More work</h2>
      <ul className="projects projects-2">
        <li>
          <h3><Link to="/studies/tricentis">Configurations proof of concept</Link></h3>
          <p className="role">Tricentis · Frontend intern · 2022</p>
          <p className="what">Replaced hand-copied test runs (768 in one small example) with a React proof of concept built on the company's new design system.</p>
          <span className="go" aria-hidden="true">Case study →</span>
        </li>
        <li>
          <h3><Link to="/studies/marta">MARTA On the Go redesign</Link></h3>
          <p className="role">Concept · UX research and design · 2022–23</p>
          <p className="what">Eight rider interviews led to every main feature within two screens, plus a new trip planner.</p>
          <span className="go" aria-hidden="true">Case study →</span>
        </li>
      </ul>
    </section>

    {/* ===================== EXPERIENCE ===================== */}
    <section id="experience" aria-labelledby="experience-h">
      <h2 className="section-label" id="experience-h">Experience</h2>
      <ul className="xp">
        <li><span className="yr">2023 – now</span><span><strong>Freddie Mac</strong> <span className="role">· Software Developer.</span> AI products and AI enablement; Spring Boot services replacing COBOL; a Playwright regression suite; Angular modernization. Mentored two early-career engineers.</span></li>
        <li><span className="yr">2023 – 2025</span><span><strong>ArgusAI</strong> <span className="role">· Designer &amp; Engineer, part-time.</span> Launched an AI admissions platform to a 2,000+ student beta; designed 100+ screens and built the student-facing platform.</span></li>
        <li><span className="yr">2022</span><span><strong>Tricentis</strong> <span className="role">· Frontend Development Intern.</span> Components for the company's first enterprise design system.</span></li>
        <li><span className="yr">2022</span><span><strong>UNC Computer Science Experience Lab</strong> <span className="role">· Workshop Lead.</span> Taught Figma, accessibility and HTML/CSS.</span></li>
        <li><span className="yr">2021 – 2022</span><span><strong>App Team Carolina</strong> <span className="role">· iOS Developer.</span> Two App Store apps, including Bubbly, a brain-training game for children with Cortical Visual Impairment. Defined the MVP and ran alpha and beta testing.</span></li>
        <li><span className="yr">2020 – 2022</span><span><strong>UNC Computer Science</strong> <span className="role">· Teaching and Learning Assistant.</span> Tutored 200+ students in Java and object-oriented design.</span></li>
        <li><span className="yr">2020 – 2021</span><span><strong>UNC Blue Sky Innovations</strong> <span className="role">· UX Designer.</span> COVID-19 testing app for the campus, and privacy-first screens for AI mask-detection kiosks.</span></li>
      </ul>

      <details className="more" style={{ marginTop: "1.5rem" }}>
        <summary>Details: ArgusAI</summary>
        <p>An early-stage AI admissions startup; I worked directly with the founder. I designed 100+ screens (desktop and mobile) for onboarding, assessment and AI proctoring, then built the student-facing platform where students take tests, see their scores and get matched to universities. I set product direction and feature priorities with the founder for its launch to a 2,000+ student beta.</p>
        <p>In usability tests with 100 students, 75% or more asked how they'd been matched. I built AI match explanations and profile customization in response: nearly 1,300 beta students customized their profiles, and 85% of them explored the match explanations. The trade-off throughout was balancing what schools needed from the platform against the experience of students in a high-stakes process.</p>
      </details>

      <h3 className="sub">Education</h3>
      <ul className="xp">
        <li><span className="yr">2024 – 2025</span><span><strong>UT Austin, McCombs School of Business</strong> <span className="role">· Post Graduate Program in AI &amp; ML: Business Applications</span></span></li>
        <li><span className="yr">2020 – 2023</span><span><strong>UNC Chapel Hill</strong> <span className="role">· B.A. Computer Science</span></span></li>
      </ul>
    </section>

    {/* ===================== NOTES ===================== */}
    <section id="notes" aria-labelledby="notes-h">
      <h2 className="section-label" id="notes-h">Notes</h2>
      <ul className="notes-list">
        {NOTES.map((n) => (
          <li key={n.slug}><Link to={`/notes/${n.slug}`}>{n.title}</Link><p>{n.dek}</p></li>
        ))}
      </ul>
    </section>

    {/* ===================== CONTACT ===================== */}
    <section id="contact" aria-labelledby="contact-h">
      <h2 className="section-label" id="contact-h">Contact</h2>
      <p>The fastest way to reach me is email.</p>
      <ul className="links">
        <li><a href="mailto:irachandra00@gmail.com">irachandra00@gmail.com</a></li>
        <li><a href="https://www.linkedin.com/in/ira-chandra/">LinkedIn</a></li>
        <li><a href="https://github.com/irachandra">GitHub</a></li>
      </ul>
    </section>
    </main>
  );
}
