import { Link, useParams } from "react-router-dom";
import { usePageTitle } from "../lib.js";
import NotFound from "./NotFound.jsx";
import { withProjectLinks } from "../components/ProjectText.jsx";

export const NOTES = [
  {
    slug: "whats-missing",
    date: "July 2026",
    updated: "December 2026",
    title: "Start with what's missing, not the ticket",
    dek: "Some of my best work started with a gap I noticed, not a request someone filed.",
    body: [
      "Working across design and engineering has taught me to see product problems from both the user's and the builder's side. At my Tricentis internship, that's what led me to notice designers and developers misreading each other, and to propose a role between them.",
      "I still work that way. I partner closely with product owners to turn ambiguous needs into clear requirements, challenge the assumptions behind a request, and try to understand the problem before jumping into a solution.",
      "My three main projects all started that way. Lux Studio came from watching designers redraw look-alikes of components that already existed. Call Calibration grew from a planned single table of scores into an analytics tool once it was clear the team needed patterns across servicers. Compliance Gate started from a question nobody could answer: did AI-assisted code actually follow our standards?",
    ],
  },
  {
    slug: "team-not-laptop",
    date: "December 2026",
    title: "Build AI for the team, not the laptop",
    dek: "Personal AI chats don't compound. Shared context, shared agents and someone checking them do.",
    body: [
      "Much of the AI use I've seen at work happens in personal chats, and personal chats don't compound: what one person works out isn't there for the next. What compounds is shared context, a few shared agents that each do one job for many people, and someone checking them. The projects of mine that worked follow that pattern.",
      "Shared context. Compliance Gate checks code against the org-wide steering files our coding agents load, so people and agents work from one set of standards. When a check fails because a standard is stale or irrelevant, that goes back to the group that owns the files, so the shared context improves instead of drifting.",
      "One job, many users, someone checking. Call Calibration is built as one grading pipeline that more teams can join: a new business unit is a configuration change, each team sees only its own data, and a person reviews a sample before anyone acts on a grade. Lux Studio replaced a loop where designers kept drawing look-alike components with one tool the whole division builds on.",
      "Run on events, not on memory. Compliance Gate doesn't wait for someone to ask. It runs on every pull request.",
      "Access is a design decision. In Call Calibration, a directory group decides what each team can see, and those rules get the same review as code. In CARRIE, every database tool is read-only.",
      "Own the context, not the model. Models will keep changing, so the lasting asset is the context and checks around them. Call Calibration versions every prompt, so each result traces back to what produced it, and we plan for model changes instead of assuming the model stays put.",
      "The idea I've done least with is evals that rerun on every change. Schema checks and versioned prompts catch a lot, but they aren't a test set. That's where I'd start next.",
    ],
  },
  {
    slug: "human-checkpoints",
    date: "March 2026",
    title: "Human checkpoints are a product decision",
    dek: "Where a person reviews AI output is part of the design, not a safety net added at the end.",
    body: [
      "Most of the AI tools I've built have a place where a person looks at the output before it matters. It's easy to treat that as a safety net added at the end. I treat it as one of the first product decisions, because it decides what the tool is allowed to do on its own.",
      "I started small with AI: catching bugs, raising test coverage and analyzing latency. As the tools matured, I began running parallel agents across frontend fixes, schema design and backend analysis, and my role shifted from writing every line to scoping work that can run independently, coordinating agents and reviewing what they produce. With that, the question shifted. It became less about whether AI can complete a task and more about deciding what work can safely be delegated, what needs human judgment, and how to make the whole process reliable.",
      "In Call Calibration, the model grades collection calls, but nothing acts on a grade automatically. A person reviews a sample before anyone follows up with a servicer, and the output never feeds a loan decision.",
      "When I replaced three COBOL programs with a Java service for Rocket Mortgage, the AI sometimes changed legacy behavior without saying so. A silent change in mortgage servicing code is a real risk. So the workflow made the AI flag what it wasn't sure about, routed those questions to my tech lead, and logged every approved change.",
      "I helped define the core architecture for CARRIE, an InnerSource framework teams can extend with their own agents. I built deterministic workflows that pause and ask users to confirm required business inputs when those inputs are missing.",
      "The pattern is the same each time: decide where being wrong is expensive, put a person there, and make the hand-off cheap enough that people actually do it. The goal isn't to replace people's judgment. It's to take the repetitive work off their plate, so their judgment goes where it matters.",
    ],
  },
  {
    slug: "standards-not-developers",
    date: "December 2026",
    title: "Audit the standards, not the developer",
    dek: "How we made AI-assisted code auditable without watching how anyone writes it.",
    body: [
      "When AI coding tools reached every developer at work, governance had an obvious answer: log the prompts. It would have answered the audit question and lost the developers.",
      "With Compliance Gate, my part was the trust model and the privacy design. A hook records only which standards a coding session loaded, by ID and version. Never prompts, keystrokes or code. That record is signed once on the server, and every pull request is re-checked live against the current rules, so a rule change applies at once.",
      "The trade-off is real. The dashboard can show where standards are failing, but not who to coach. I think that's the right cost: a control people trust enough to leave switched on is worth more than one that sees everything.",
      "We also kept it advisory. Its verdict goes on every pull request, but it won't block a merge until its failures have been reviewed and confirmed. Some failures point at a stale or irrelevant standard rather than bad code, and those go back to the group that manages the standards.",
    ],
  },
  {
    slug: "smallest-job",
    date: "January 2026",
    title: "Give the model the smallest job",
    dek: "The parts of a product that must be the same every time shouldn't be generated.",
    body: [
      "In Lux Studio, a layout already defines its HTML, so code writes the HTML the same way every time. The model writes one thing: the TypeScript class, with the component library's documentation in its prompt. Exports stay consistent, and when something is wrong it's easy to tell which half is at fault.",
      "Call Calibration works the same way. The model grades each call, but it doesn't do the arithmetic. Totals are recomputed in code, and a response that doesn't match the schema is flagged and kept, not thrown away.",
      "It's tempting to hand a model the whole task because it can mostly do it. I'd rather give it the part only it can do, and keep everything that must be exact in plain code.",
    ],
  },
];

export function NotesIndex() {
  usePageTitle("Notes — Ira Chandramouli");
  return (
    <main id="main" className="wrap cs">
      <div className="cs-head">
        <h1>Notes</h1>
        <p className="summary">Short notes on building AI products people can trust.</p>
      </div>
      <ul className="notes-list" style={{ marginTop: "2.5rem" }}>
        {NOTES.map((n) => (
          <li key={n.slug}>
            <Link to={`/notes/${n.slug}`}>{n.title}</Link>
            <p>{n.dek}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

export function Note() {
  const { slug } = useParams();
  const i = NOTES.findIndex((n) => n.slug === slug);
  const n = NOTES[i];
  usePageTitle(n ? `${n.title} — Ira Chandramouli` : "Not found — Ira Chandramouli");
  if (!n) return <NotFound />;
  const next = NOTES[(i + 1) % NOTES.length];
  return (
    <main id="main" className="wrap cs">
      <p className="crumbs"><Link to="/notes">Notes</Link></p>
      <div className="cs-head">
        <h1>{n.title}</h1>
        <p className="role-line">{n.date}{n.updated && ` · Updated ${n.updated}`}</p>
        <p className="summary">{n.dek}</p>
      </div>
      <div className="note-body" style={{ marginTop: "2rem" }}>
        {n.body.map((p, k) => <p key={k}>{withProjectLinks(p)}</p>)}
      </div>
      <nav className="next-prev" aria-label="Notes">
        <Link to="/notes">← All notes</Link>
        <Link to={`/notes/${next.slug}`}>Next: {next.title} →</Link>
      </nav>
    </main>
  );
}
