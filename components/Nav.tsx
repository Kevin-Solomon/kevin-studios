import { Fragment } from "react";
import { NAV_LINKS, SITE } from "@/lib/site";

export function Nav() {
  return (
    <div className="nav-wrap">
      <nav className="pill" aria-label="Main">
        <a className="brand" href="#top">{SITE.name}</a>
        <div className="links">
          {NAV_LINKS.map((l, i) => (
            <Fragment key={l.href}>
              {i > 0 && <i />}
              <a href={l.href}>{l.label}</a>
            </Fragment>
          ))}
        </div>
        <a className="btn primary" href="#contact">Start a project</a>
      </nav>
    </div>
  );
}
