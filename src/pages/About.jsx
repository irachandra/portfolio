import { Link } from "react-router-dom";
import { usePageTitle, asset } from "../lib.js";

export default function About() {
  usePageTitle('About — Ira Chandramouli');
  return (
    <main id="main" className="wrap cs">

    <div className="cs-head about-head">
      <h1>About</h1>
      <p className="summary">Hi, I'm Ira! an engineer who cares just as much about design and the people using what I build. Across every role I've had, I've found myself connecting the three to figure out what to build and why. That's what I want to do full time.</p>
      <p>I write about how I build products in my <Link to="/notes">notes</Link>.</p>
    </div>

    <h2>Outside work</h2>
    <p>My cat, Kyrie, and my dog, Bruna, keep me busy. When I'm not with them, you'll usually find me at the ceramics studio, trying a new recipe, or planning my next trip. I want to see as much of the world as I can. Most recently, I rode the Ha Giang Loop in Vietnam!</p>

    <div className="polaroids">
      <div className="pol">
        <figure className="polaroid">
          <span className="tape" aria-hidden="true"></span>
          <img src={asset("img/about/vietnam.webp")} width="640" height="800" loading="lazy"
            alt="Ira on a rocky trail on the Ha Giang Loop, with green mountains behind her" />
          <figcaption>Ha Giang, Vietnam</figcaption>
        </figure>
      </div>
      <div className="pol">
        <figure className="polaroid">
          <img src={asset("img/about/bruna.webp")} width="640" height="800" loading="lazy"
            alt="Bruna, a tan and white dog, smiling on a wooden dock" />
          <figcaption>Bruna</figcaption>
        </figure>
      </div>
      <div className="pol">
        <figure className="polaroid">
          <span className="tape" aria-hidden="true"></span>
          <img src={asset("img/about/kyrie.webp")} width="640" height="800" loading="lazy"
            alt="Kyrie, an orange tabby cat, lounging on a blue chair" />
          <figcaption>Kyrie</figcaption>
        </figure>
      </div>
      <div className="pol">
        <figure className="polaroid">
          <img src={asset("img/about/ceramics.webp")} width="640" height="800" loading="lazy"
            alt="Small clay figures Ira sculpted, sitting and lying on clay mushrooms" />
          <figcaption>my ceramics</figcaption>
        </figure>
      </div>
    </div>

    <nav className="next-prev" aria-label="Pages">
      <Link to="/#work">← Work</Link>
      <Link to="/#contact">Contact →</Link>
    </nav>
  
    </main>
  );
}
