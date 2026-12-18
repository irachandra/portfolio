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
    dek: "A ticket can tell me exactly what to build without telling me why someone needs it.",
    body: [
      "When I started working across design and development, both teams spent a lot of time working around each other's tools. Designers used components that developers didn't work with, so developers spent time recreating things that had already been designed. It was an accepted part of the process.",
      "What stuck with me was how normal this had become for both teams. Nobody really questioned how much extra work it created.",
      "I've run into something similar when building tools around data. Sometimes people ask for more information when what they really need is a better way to make sense of the information they already have.",
      "Some of the most useful conversations I've had with users happened when they were walking me through their work rather than telling me what they needed.",
    ],
  },
  {
    slug: "team-not-laptop",
    date: "December 2026",
    title: "Build AI for the team, not the laptop",
    dek: "One of the most exciting things about AI to me is how accessible information has become and how much faster we can learn. But a lot of that learning happens independently. How do we make sure what one person discovers benefits everyone else?",
    body: [
      "A developer might spend an afternoon figuring out how to get AI to work with an internal framework, only for someone else on the team to repeat that process the next day. I keep wondering how much of this duplicated effort we could avoid if that knowledge carried over from one developer to the next.",
      "Documenting how systems work, why decisions were made and what business rules need to be followed has always been important. With AI, we have a way to put that knowledge to use while we're doing the work, without having to dig through documentation every time.",
      "What I'm still curious about is how we maintain that shared knowledge as our systems and our understanding of them change. Outdated context can introduce a whole new set of problems.",
      "Beyond measuring how much faster an individual can work with AI, I'd love to see how much duplicated effort we're eliminating across a team. How quickly can someone new get up to speed using what everyone else has already learned?",
    ],
  },
  {
    slug: "human-checkpoints",
    date: "March 2026",
    title: "Human checkpoints are a product decision",
    dek: "As I've started giving AI more responsibility in my own work, I've become much more aware of where I want to stay involved.",
    body: [
      "My comfort with letting AI work independently varies quite a bit depending on the task. A styling bug is usually easy to catch and fix. A small change to business logic might go unnoticed and affect thousands of people.",
      "Having someone review every little thing an AI does has its own cost. At some point you're creating more work for the person you were trying to help.",
      "Working with AI on legacy systems made me appreciate the value of reviewing its assumptions before it starts writing code. Catching a misunderstanding early is a very different experience from finding it buried in hundreds of lines of code.",
      "I've also become more interested in how AI presents its work for review. There's a big difference between getting a finished output and being able to understand the decisions and assumptions that went into it.",
      "For me, a useful measure of success is whether people are spending less time on routine checks and more time making decisions that need their judgment.",
    ],
  },
  {
    slug: "standards-not-developers",
    date: "December 2026",
    title: "Audit the standards, not the developer",
    dek: "As AI becomes a bigger part of software development, companies naturally want more visibility into how it's being used. But there's a difference between making sure people are using AI responsibly and monitoring everything they do with it.",
    body: [
      "I really value having the freedom to experiment, make mistakes and explore solutions that might fall outside our existing standards. Sometimes that's how we discover better ways of doing things. Finding the balance between that freedom and the responsibility we have for what goes into production is something I've been thinking about a lot.",
      "If the concern is whether AI-generated code follows company standards, do we really need to know what someone typed into their coding assistant? What matters here is which standards the AI was given and whether the code follows them.",
      "We explored this with Compliance Gate. We recorded which versions of the standards were loaded during a coding session without collecting prompts, keystrokes or code from the session itself. The code was then checked against the current standards during pull request review.",
      "One thing I appreciated about working on Compliance Gate was realizing that a failed check could tell us just as much about our standards as it could about the code. Sometimes the rules themselves needed another look. I like the idea of developers having a part in shaping those rules instead of just following them.",
    ],
  },
  {
    slug: "smallest-job",
    date: "January 2026",
    title: "Give the model the smallest job",
    dek: "Some of the most useful technical decisions I've made while building with AI have been about which parts of the product didn't need it.",
    body: [
      "In Lux Studio, a layout already defines its HTML, so code writes the HTML the same way every time. The model writes one thing: the TypeScript class, with the component library's documentation in its prompt. Exports stay consistent, and when something is wrong it's easy to tell which half is at fault.",
      "Call Calibration works the same way. The model grades each call, but it doesn't do the arithmetic. Totals are recomputed in code, and a response that doesn't match the schema is flagged and kept, not thrown away.",
      "Both projects made me appreciate how much more predictable an AI product can become when the model has a smaller, more clearly defined role.",
    ],
  },
];

export function NotesIndex() {
  usePageTitle("Notes — Ira Chandramouli");
  return (
    <main id="main" className="wrap cs">
      <div className="cs-head">
        <h1>Notes</h1>
        <p className="summary">Things I've been thinking about</p>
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
