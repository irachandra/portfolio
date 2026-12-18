import { useEffect, useLayoutEffect, useRef } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

const NAV = [
  ["/#work", "Work"],
  ["/about", "About"],
  ["/notes", "Notes"],
  ["/#contact", "Contact"],
];

// Things that fade up as they scroll into view.
const REVEAL = [
  "main h2", "main .card", "main .org-head", "main .also > li", "main .xp > li",
  "main .decisions > li", "main figure", "main .meta", "main .quote", "main .scope",
  "main .cs-head", "main .projects > li", "main .notbuilt > li", "main .notes-list > li",
].join(",");

function useScrollToHash() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const el = document.getElementById(hash.slice(1));
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth", block: "start" }));
  }, [pathname, hash]);
}

function useReveal() {
  const { pathname } = useLocation();
  const firstPath = useRef(pathname);
  const navigated = useRef(false);
  useEffect(() => {
    if (pathname !== firstPath.current) navigated.current = true;
    // On the first page load the content is already painted from the prerendered HTML,
    // so only what's below the fold fades in. Hiding what's on screen would flicker.
    const onFirstLoad = !navigated.current;
    const els = [...document.querySelectorAll(REVEAL)].filter(
      (el) => !onFirstLoad || el.getBoundingClientRect().top > window.innerHeight
    );
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("rv-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.matches(REVEAL));
      el.style.setProperty("--rv-delay", `${Math.min(siblings.indexOf(el), 5) * 70}ms`);
      el.classList.add("rv");
      io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);
}

export default function Layout() {
  const { pathname } = useLocation();
  useScrollToHash();
  useReveal();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar">
        <div className="wrap">
          <Link className="home" to="/">Ira Chandramouli</Link>
          <nav aria-label="Site">
            <ul>
              {NAV.map(([to, label]) => (
                <li key={to}>
                  {to.startsWith("/#") ? <Link to={to}>{label}</Link> : <NavLink to={to}>{label}</NavLink>}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <div className="page" key={pathname}>
        <Outlet />
      </div>

      <footer className="foot">
        <div className="wrap">
          <p>© 2026 Ira Chandramouli</p>
          <p>
            <a href="mailto:irachandra00@gmail.com">Email</a> · <a href="https://www.linkedin.com/in/ira-chandra/">LinkedIn</a> · <a href="https://github.com/irachandra">GitHub</a>
          </p>
          <p>Updated December 2026</p>
        </div>
      </footer>
    </>
  );
}
