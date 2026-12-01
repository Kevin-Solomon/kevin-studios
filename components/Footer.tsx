import { NAV_LINKS, SITE, mailto } from "@/lib/site";

export function Footer() {
  return (
    <footer>
      <div>
        <div className="b">{SITE.name}</div>
        <p>{SITE.tagline}. Based in {SITE.city}.</p>
      </div>
      <div>
        <h5>SITE</h5>
        <ul>
          {NAV_LINKS.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </div>
      <div>
        <h5>CONTACT</h5>
        <ul>
          <li><a href={mailto()}>Email</a></li>
          <li><a href={SITE.github} target="_blank" rel="noopener">GitHub</a></li>
        </ul>
      </div>
      <div className="legal">
        <span>© {new Date().getFullYear()} {SITE.name}</span>
        <span>{SITE.email}</span>
      </div>
    </footer>
  );
}
