import { Link } from "react-router-dom";
import { usePageTitle, asset } from "../lib.js";

export default function About() {
  usePageTitle('About — Ira Chandramouli');
  return (
    <main id="main" className="wrap cs">

    <div className="cs-head about-head">
      <h1>About</h1>
      <p className="summary">I'm Ira. I'm a software engineer who keeps ending up doing the product work, and I want that to be the job. Most of what I build puts AI into regulated work, where people need to be able to check it before they trust it.</p>
    </div>

    <h2>Why product</h2>
    <p>My career has spanned UX design, research and development. Working as a jack of all trades kept me out of technical silos and trained me to see product problems from both the user's and the builder's side.</p>
    <p>At my Tricentis internship in 2022, the biggest drag on our international team wasn't time zones. It was designers and developers misreading each other. I proposed a role that sits in between: someone who knows what the code can do and also cares how the product looks and feels. At ArgusAI, an early-stage startup, I designed 100+ screens and then built the student-facing platform myself.</p>
    <p>Even as an engineer, I've been oriented toward product ownership. At Freddie Mac, I partner with product owners to turn ambiguous needs into clear requirements, and I challenge the initial ask when it doesn't address the root problem. My best work started with a gap I noticed rather than a ticket: <Link to="/work/lux-studio">Lux Studio</Link>, <Link to="/work/call-calibration">Call Calibration</Link> and <Link to="/work/compliance-gate">Compliance Gate</Link> all began that way.</p>
    <p>Product managers drive (not own) the vision, strategy, design and execution of a product, connecting the human experience with technology. I'm most energized by defining what to build and why, then bringing design, engineering and business partners together to make it real. I want to be accountable for outcomes, not just output.</p>

    <h2>Why AI products</h2>
    <p>AI feels like a genius with amnesia: brilliant in the moment, but quick to lose context. My job is to supply that context and rigorously validate the output.</p>
    <p>I started small: catching bugs, raising test coverage and analyzing latency. As the tools matured, I began running parallel agents across frontend fixes, schema design and backend analysis. My role shifted from writing every line to scoping work that can run independently, coordinating agents and reviewing what they produce.</p>
    <p>The turning point was a COBOL modernization project for one of our largest clients. AI-generated changes sometimes deviated from legacy behavior, and a silent deviation in mortgage servicing code is a real risk. I built an agent workflow that made the AI flag ambiguities, routed them to my tech lead, and logged every approved enhancement. It taught me to pair AI's speed and volume with traceability, so complex work moves faster and stays accountable.</p>
    <p>I see AI as a way to reduce execution overhead, so teams can spend more time on judgment, user empathy and better experiences.</p>

    <h2>How I build</h2>
    <ol className="decisions">
      <li>
        <span className="what">Watch the work before building.</span>
        <p>I interviewed eight riders before redesigning a transit app, and ran usability tests with 100 students at ArgusAI before building for a 2,000+ student beta. The useful finding is usually not what people ask for first.</p>
      </li>
      <li>
        <span className="what">Put a person where being wrong is expensive.</span>
        <p>Call Calibration's grades are sampled by a person before anyone acts. On the COBOL modernization, the AI flagged what it wasn't sure of and my tech lead decided. In CARRIE, agents pause for context instead of guessing.</p>
      </li>
      <li>
        <span className="what">Give the model the smallest job.</span>
        <p>In Lux Studio, code writes the HTML and the model only writes the TypeScript. In Call Calibration, the model grades but code does the arithmetic.</p>
      </li>
      <li>
        <span className="what">Record standards, not people.</span>
        <p>Compliance Gate proves which standards AI-assisted code was written under without storing a single prompt or keystroke.</p>
      </li>
      <li>
        <span className="what">Start small and let users widen it.</span>
        <p>Lux Studio began as a pilot with 6 teams and grew feature by feature as people asked. At Tricentis, the client clicked through a proof of concept on a mock API before any back end existed.</p>
      </li>
    </ol>

    <h2>Outside work</h2>
    <p>I've always been into games. In college I designed the interface for Bubbly, an iPad brain-training game for children with Cortical Visual Impairment.</p>
    <p>I paint and do 2D character and concept design. I also cook, run and swim.</p>
    <p>For six years I fostered cats with LifeLine Animal Project: 15 of them, until every one found a home.</p>

    <nav className="next-prev" aria-label="Pages">
      <Link to="/#work">← Work</Link>
      <Link to="/#contact">Contact →</Link>
    </nav>
  
    </main>
  );
}
