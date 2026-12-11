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

    {/* ===================== 01 WORK ===================== */}
    <section id="work" aria-labelledby="work-h">
      <h2 className="section-label" id="work-h">Selected work</h2>
      <ul className="projects featured">
        <li>
          <h3><Link to="/work/lux-studio">Lux Studio <span aria-hidden="true">→</span></Link></h3>
          <p className="featured-result"><strong>47%</strong> <span>less design-to-dev time</span></p>
          <p>Drag-and-drop prototypes that export working Angular code.</p>
        </li>
        <li>
          <h3><Link to="/work/call-calibration">Call Calibration <span aria-hidden="true">→</span></Link></h3>
          <p className="featured-result"><strong>6.5×</strong> <span>the call review volume</span></p>
          <p>AI call scoring that helps operations teams spot where to coach.</p>
        </li>
        <li>
          <h3><Link to="/work/argusai">ArgusAI <span aria-hidden="true">→</span></Link></h3>
          <p className="featured-result"><strong>28%</strong> <span>lower onboarding drop-off</span></p>
          <p>University recommendations students can understand and refine.</p>
        </li>
      </ul>
      <div className="org">
        <h3 className="sub">More projects</h3>
        <ul className="projects projects-1">
          <li>
            <div className="project-copy">
              <h4><Link to="/work/compliance-gate">Compliance Gate</Link></h4>
              <p className="role">GenAI PR reviewer · Team build</p>
              <p className="what">Keeps AI-assisted code auditable and checked against the org's standards on every pull request.</p>
              <span className="go" aria-hidden="true">Case study →</span>
            </div>
            <div className="project-results">
              <p className="metric"><span className="big">37%</span><span className="stat-text">less pull-request review time across 10 to 20 PRs a day; 3rd of 40+ hackathon teams</span></p>
            </div>
          </li>
        </ul>
        <h4 className="sub">Also at Freddie Mac</h4>
        <ul className="also">
          <li>
            <div className="also-head">
              <span className="t">AI-assisted COBOL modernization</span>
              <span className="fact">Shipped to production</span>
            </div>
            <p>Wrote the specs and directed Kiro coding agents to replace three mainframe programs for Rocket Mortgage with a Java service, through a spec-driven workflow that logs every approved change. Replaced the legacy programs without requiring downstream changes.</p>
          </li>
          <li>
            <div className="also-head">
              <span className="t">CARRIE, an InnerSource agentic framework</span>
              <span className="fact">Governance-approved</span>
            </div>
            <p>As one of its two Trusted Committers, co-built a framework any team can extend with its own AI agents through an installable plugin, and led its leadership demos. Wrote its spec, separated the shared core from team-specific tools, and published a 7-part developer guide. Chose in-house tool workflows over the AWS Strands SDK, with human-in-the-loop, so agents don't guess on critical business logic.</p>
          </li>
          <li>
            <div className="also-head">
              <span className="t">Teaching engineers to use AI well</span>
              <span className="fact">200+ engineers trained</span>
            </div>
            <p>Evaluated five AI coding assistants and recommended Kiro for spec-driven development to engineering and governance leads, who adopted it as the division standard. Taught a multi-session prompt engineering series at the company's Developer Forum, wrote org-wide guidance on when AI should and shouldn't be used, and built a reusable prompt engineering library for another division.</p>
          </li>
        </ul>
      </div>

    </section>

    {/* ===================== MORE WORK ===================== */}
    <section id="more" aria-labelledby="more-h">
      <h2 className="section-label" id="more-h">More work</h2>
      <ul className="projects projects-2">
        <li>
          <h3><Link to="/studies/tricentis">Configurations proof of concept</Link></h3>
          <p className="role"><Link to="/studies/tricentis">Tricentis</Link> · Frontend intern · 2022</p>
          <p className="what">A React proof of concept, built on the company's new design system, to replace hand-copied test runs (768 in one small example).</p>
          <span className="go" aria-hidden="true">Case study →</span>
        </li>
        <li>
          <h3><Link to="/studies/marta">MARTA On the Go redesign</Link></h3>
          <p className="role">Concept · UX research and design · 2022–23</p>
          <p className="what">Eight interviews with riders and visitors led to every main feature within two screens, plus a new trip planner.</p>
          <span className="go" aria-hidden="true">Case study →</span>
        </li>
      </ul>
    </section>

    {/* ===================== EXPERIENCE ===================== */}
    <section id="experience" aria-labelledby="experience-h">
      <h2 className="section-label" id="experience-h">Experience</h2>
      <ul className="xp">
        <li><span className="yr">2023 – now</span><span><strong>Freddie Mac</strong> <span className="role">· Software Engineer II.</span> AI products and AI enablement; Spring Boot services replacing COBOL; a Playwright regression suite; Angular modernization. Mentored two early-career engineers.</span></li>
        <li><span className="yr">2023 – 2025</span><span><strong><Link to="/work/argusai">ArgusAI</Link></strong> <span className="role">· Designer &amp; Engineer, part-time.</span> Launched an AI admissions platform to a 2,000+ student beta; designed 100+ screens and built the student-facing platform.</span></li>
        <li><span className="yr">2022</span><span><strong><Link to="/studies/tricentis">Tricentis</Link></strong> <span className="role">· Frontend Development Intern.</span> Components for the company's first enterprise design system.</span></li>
        <li><span className="yr">2022</span><span><strong>UNC Computer Science Experience Lab</strong> <span className="role">· Workshop Lead.</span> Taught Figma, accessibility and HTML/CSS.</span></li>
        <li><span className="yr">2021 – 2022</span><span><strong>App Team Carolina</strong> <span className="role">· iOS Developer.</span> As the team's acting PM, defined MVP scope and priorities for two iOS apps, leading an 18-person cross-functional team of developers, designers, and marketers through alpha and beta testing. Shipped both apps to the App Store, including Bubbly, a brain-training game for children with Cortical Visual Impairment.</span></li>
        <li><span className="yr">2020 – 2022</span><span><strong>UNC Computer Science</strong> <span className="role">· Teaching and Learning Assistant.</span> Tutored 200+ students in Java and object-oriented design.</span></li>
        <li><span className="yr">2020 – 2021</span><span><strong>UNC Blue Sky Innovations</strong> <span className="role">· UX Designer.</span> COVID-19 testing app for the campus, and privacy-first screens for AI mask-detection kiosks.</span></li>
      </ul>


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
