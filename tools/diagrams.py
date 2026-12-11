"""Generate simple vertical flow diagrams as inline SVG (no dependencies).
Usage: python3 tools/diagrams.py   (writes src/diagrams/*.svg, imported by the React pages)
"""
import sys, html, os

W = 360           # viewBox width
BX, BW = 8, 240   # main box x / width
NX, NW = 258, 98 # side-note x / width
BH, GAP = 54, 24  # box height / vertical gap
TOP = 8

def esc(s): return html.escape(s, quote=True)

def flow(id_, title, desc, steps, notes=None, group=None):
    """steps: list of (title, subtitle). notes: {step_index: [lines]}.
    group: (first_idx, last_idx, label) draws a dashed boundary around steps."""
    notes = notes or {}
    n = len(steps)
    H = TOP + n * BH + (n - 1) * GAP + 12
    out = [f'<svg viewBox="0 0 {W} {H}" role="img" aria-labelledby="{id_}-t {id_}-d" xmlns="http://www.w3.org/2000/svg">',
           f'<title id="{id_}-t">{esc(title)}</title>',
           f'<desc id="{id_}-d">{esc(desc)}</desc>',
           '<defs><marker id="%s-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-arrowhead"/></marker></defs>' % id_]
    def y(i): return TOP + i * (BH + GAP)
    if group:
        a, b, label = group
        gy, gh = y(a) - 6, y(b) + BH - y(a) + 12
        out.append(f'<rect x="{BX-5}" y="{gy}" width="{BW+10}" height="{gh}" rx="8" class="d-group"/>')
        out.append(f'<text x="{BX+BW+1}" y="{gy-0}" class="d-grouplabel" text-anchor="end" dy="-3">{esc(label)}</text>')
    for i, (t, sub) in enumerate(steps):
        yy = y(i)
        out.append(f'<rect x="{BX}" y="{yy}" width="{BW}" height="{BH}" rx="6" class="d-box"/>')
        out.append(f'<text x="{BX+12}" y="{yy+22}" class="d-title">{esc(t)}</text>')
        out.append(f'<text x="{BX+12}" y="{yy+41}" class="d-sub">{esc(sub)}</text>')
        if i < n - 1:
            cx = BX + 28
            out.append(f'<line x1="{cx}" y1="{yy+BH}" x2="{cx}" y2="{yy+BH+GAP-2}" class="d-line" marker-end="url(#{id_}-a)"/>')
        if i in notes:
            lines = notes[i]
            nh = 14 + 15 * len(lines)
            ny = yy + (BH - nh) / 2
            out.append(f'<line x1="{BX+BW}" y1="{yy+BH/2}" x2="{NX-2}" y2="{yy+BH/2}" class="d-line d-dash" marker-end="url(#{id_}-a)"/>')
            out.append(f'<rect x="{NX}" y="{ny}" width="{NW}" height="{nh}" rx="6" class="d-note"/>')
            for k, ln in enumerate(lines):
                out.append(f'<text x="{NX+8}" y="{ny+20+15*k}" class="d-notetext">{esc(ln)}</text>')
    out.append('</svg>')
    return "\n".join(out)

DIAGRAMS = {
 "call-calibration": flow(
   "cc", "Call Calibration pipeline",
   "Call audio is transcribed on-prem with self-hosted Whisper, PII is removed by a redaction step before the grading model sees any text, "
   "an LLM grades the transcript with a versioned prompt, the response is validated against a JSON Schema "
   "and totals are recomputed in code, results are stored in PostgreSQL, and a reporting API feeds an Angular UI "
   "with Excel export. Failed audio files are quarantined; invalid LLM responses are flagged but still stored.",
   [("Call audio", "from a shared document library"),
    ("Transcribe", "self-hosted Whisper, on-prem"),
    ("Redact PII", "dedicated redaction step"),
    ("Grade", "LLM + versioned prompt"),
    ("Validate", "JSON Schema · totals in code"),
    ("Store", "PostgreSQL · prompt versions"),
    ("Report", "REST API → Angular UI → Excel")],
   notes={1: ["failed audio", "→ quarantine"], 4: ["invalid", "→ flag, keep"]},
   group=(1, 2, "before the grading LLM")),

 "lux-studio": flow(
   "lx", "Lux Studio flow",
   "Users drag real production components onto a canvas, using templates and wiring screens into flows. "
   "A validation engine checks the design against UX guidelines. On export, the HTML is generated deterministically "
   "from the layout, and an LLM, given the component API docs, writes only the TypeScript class. The result is an Angular component.",
   [("Component library", "production Angular components"),
    ("Canvas", "drag-drop · templates · wiring"),
    ("Validate", "checks against UX guidelines"),
    ("Export HTML", "deterministic, no LLM"),
    ("Write TypeScript", "LLM + component API docs"),
    ("Angular component", "ready for developers")],
   notes={2: ["rule broken", "→ fix first"]},
   group=(4, 4, "only LLM step in export")),

 "compliance-gate": flow(
   "cg", "Compliance Gate flow",
   "While a developer codes with Kiro, a workstation hook records only which governed standards were loaded, by ID and version, "
   "never prompts, keystrokes or code. A finalize step binds that record to the reviewed commit, and a signing service signs it "
   "server-side with Ed25519 so its origin can be proven. When the pull request opens, a seven-stage fail-closed check verifies "
   "the signed record, re-fetches the current rules and re-checks the actual diff against them. A verdict is posted to the pull "
   "request as advisory, and an adoption dashboard tracks results with no developer identity.",
   [("Coding session", "Kiro + org steering files"),
    ("Standards record", "IDs and versions only"),
    ("Sign once", "Ed25519, server-side"),
    ("Pull request", "diff + signed record"),
    ("7-stage check", "live rules, re-run on the diff"),
    ("Verdict on the PR", "advisory, doesn't block merges"),
    ("Dashboard", "adoption, no developer identity")],
   notes={1: ["never prompts", "or code"], 4: ["any doubt", "→ fail closed"]},
   group=(1, 2, "proves origin")),

 "tricentis": flow(
   "tc", "Configurations proof of concept",
   "Today a tester duplicates and edits a test run by hand for every configuration. In the proposed flow, the tester defines the "
   "test run once, attaches a configuration set (for example 3 laptops, 4 CPUs, 4 RAM sizes, 4 SSD sizes and 4 languages), the tool "
   "generates every combination (768 in that example), and the tester bulk-edits variables and sets who can see them.",
   [("Test run", "defined once"),
    ("Configuration set", "laptop · CPU · RAM · SSD · language"),
    ("Generate runs", "3 × 4 × 4 × 4 × 4 = 768"),
    ("Bulk edit", "many variables at once"),
    ("Visibility", "who sees which variables")],
   notes={0: ["today: copy +", "edit by hand"]},
   group=(2, 2, "the step the PoC automates")),
}

if __name__ == "__main__":
    outdir = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), "..", "src", "diagrams")
    os.makedirs(outdir, exist_ok=True)
    for k, svg in DIAGRAMS.items():
        with open(os.path.join(outdir, k + ".svg"), "w") as f:
            f.write(svg)
        print(k, len(svg))
