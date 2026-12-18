import { Link } from "react-router-dom";
import { usePageTitle, asset } from "../lib.js";

export default function Marta() {
  usePageTitle("MARTA On the Go redesign — Ira Chandramouli");
  return (
    <main id="main" className="wrap cs">
      <p className="crumbs"><Link to="/#more">Earlier work</Link> / MARTA redesign</p>

      <div className="cs-head">
        <h1>MARTA On the Go: app redesign</h1>
        <p className="role-line">Personal concept · UX research and design · Dec 2022 – Jan 2023 · Not affiliated with MARTA</p>
        <p className="summary">A redesign of Atlanta's transit app, driven by interviews with riders and visitors: every main feature within two screens, and a new trip planner.</p>
        <ul className="tags" aria-label="Facts">
          <li>8 interviews</li>
          <li>Up to 5 screens → 2</li>
          <li>New trip planner</li>
        </ul>
      </div>

      <figure className="shot lead-visual">
        <img src={asset("img/marta/before-after.webp")} width="1400" height="701" loading="lazy"
             alt="Four phone screens side by side: the current app's station list, the redesigned station list on a map, the current app's dense timetable, and the redesigned timetable grouped by hour." />
        <figcaption>Current app vs redesign: station list and timetable.</figcaption>
      </figure>

      <h2>Problem</h2>
      <p>The app had a 2-star App Store rating at the time. I interviewed eight people, four regular riders and four visitors, and ran a short usability test with each. Schedules, one of the most-used features, took up to five screens to reach. Each step was clear, but riders are on the move. And people planned trips by flipping between station schedules, which faster schedules alone wouldn't fix.</p>

      <h2>What I recommended and built</h2>
      <p>The interviews made me think less about redesigning individual screens and more about helping someone get the information they needed while travelling. I flattened the flows so any part of the app is at most two screens away, and designed for two kinds of rider: pinned stations and delay alerts for regulars, and a trip planner that guides first-timers through a whole trip.</p>

      <h2>What happened</h2>
      <p>Testers found the redesign much easier to navigate, and found the trip planner especially useful for saving routes.</p>

      <h2>Not built, and why</h2>
      <ul className="notbuilt">
        <li><strong>Buses and streetcars.</strong> Rail only, to fit the timeline. The real MARTA experience depends on them, so this isn't a complete solution.</li>
      </ul>

      <h2>What I'd do differently</h2>
      <p>Looking back, I spent too much time refining the visual design before testing some of the more fundamental navigation decisions.</p>

      <details className="more">
        <summary>Details: flows, personas, wireframes, prototype</summary>
        <figure className="shot">
          <img src={asset("img/marta/user-flow.webp")} width="1600" height="900" loading="lazy"
               alt="User flow diagram comparing the existing multi-step filtering screens with the proposed flow, where search, station map and trip planner each lead to schedules in one or two steps." />
          <figcaption>Existing vs proposed user flow.</figcaption>
        </figure>
        <figure className="shot">
          <img src={asset("img/marta/personas.webp")} width="1600" height="900" loading="lazy"
               alt="Two personas with their use cases and user flows. Christina, a 20-year-old Atlanta resident, checks delay alerts for her own and a friend's stations. William, a 40-year-old visitor, plans and saves a trip to the airport, then opens the saved trip on the day." />
          <figcaption>The two personas: a regular rider and a first-time visitor.</figcaption>
        </figure>
        <figure className="shot">
          <img src={asset("img/marta/wireframes.webp")} width="1600" height="760" loading="lazy"
               alt="Four low-fidelity wireframes: a map home screen with a delay banner, a schedule with line and direction filters, search results sorted by distance, and a trip planner with departure and arrival times." />
          <figcaption>Low-fidelity wireframes for the four core screens.</figcaption>
        </figure>
        <figure className="videos">
          <div className="video-grid">
            <div>
              <video controls muted loop playsInline preload="none" poster={asset("img/marta/final1-poster.webp")} aria-label="Screen recording: pinning stations and seeing a delay alert">
                <source src={asset("img/marta/final1.mp4")} type="video/mp4" />
              </video>
              <p>Pinned stations and visible delay alerts</p>
            </div>
            <div>
              <video controls muted loop playsInline preload="none" poster={asset("img/marta/final2-poster.webp")} aria-label="Screen recording: searching for a station">
                <source src={asset("img/marta/final2.mp4")} type="video/mp4" />
              </video>
              <p>Search to find a station fast</p>
            </div>
            <div>
              <video controls muted loop playsInline preload="none" poster={asset("img/marta/final3-poster.webp")} aria-label="Screen recording: reading a schedule filtered by line and direction">
                <source src={asset("img/marta/final3.mp4")} type="video/mp4" />
              </video>
              <p>Schedule split into readable chunks, with line and direction filters</p>
            </div>
            <div>
              <video controls muted loop playsInline preload="none" poster={asset("img/marta/final4-poster.webp")} aria-label="Screen recording: planning a trip and saving the route">
                <source src={asset("img/marta/final4.mp4")} type="video/mp4" />
              </video>
              <p>Trip planner with trip times, routes and saved trips</p>
            </div>
          </div>
          <figcaption>The final prototype. Press play on each.</figcaption>
        </figure>
        <h3>Next steps I'd take</h3>
        <ol className="plainlist">
          <li>Run deeper usability tests on the final screens.</li>
          <li>Bring in buses and streetcars, in schedules and in the trip planner.</li>
          <li>Let the trip planner take any address, not just station names.</li>
          <li>Add onboarding so regular riders can save their usual stations.</li>
        </ol>
      </details>

      <nav className="next-prev" aria-label="Case studies">
        <Link to="/studies/tricentis">← Tricentis</Link>
        <Link to="/#more">Earlier work →</Link>
      </nav>
    </main>
  );
}
