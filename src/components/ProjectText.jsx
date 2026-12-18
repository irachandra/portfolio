import { Link } from "react-router-dom";

export const PROJECTS = {
  "Call Calibration": "/work/call-calibration",
  "Lux Studio": "/work/lux-studio",
  "Compliance Gate": "/work/compliance-gate",
  "Tricentis": "/studies/tricentis",
};

const pattern = new RegExp(`(${Object.keys(PROJECTS).join("|")})`, "g");

// Turns project names in plain text into links to their case studies.
export function withProjectLinks(text) {
  return text.split(pattern).map((part, i) =>
    PROJECTS[part] ? <Link key={i} to={PROJECTS[part]}>{part}</Link> : part
  );
}
