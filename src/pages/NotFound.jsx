import { Link } from "react-router-dom";
import { usePageTitle } from "../lib.js";

export default function NotFound() {
  usePageTitle("Not found — Ira Chandramouli");
  return (
    <main id="main" className="wrap notfound">
      <h1>This page wandered off.</h1>
      <p><Link to="/">Back to the homepage →</Link></p>
    </main>
  );
}
