import Image from "next/image";
import { PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";
import { HeroCanvas } from "./HeroCanvas";

export function Hero() {
  return (
    <section className="hero" id="hero">
      <HeroCanvas />
      <span className="eyebrow rv"><b />Taking on new projects in {SITE.city}</span>
      <h1 className="rv">
        Websites that <span className="mark">do the selling</span> before you pick up the phone
      </h1>
      <p className="lede rv">
        I&apos;m Kevin, a developer in {SITE.city}. I design and build fast, custom websites for real estate
        firms, builders and industrial companies, then stay on to keep them running.
      </p>
      <div className="ctas rv">
        <a className="btn primary" href="#contact">
          Start a project <span className="avatar">{SITE.initials}</span>
        </a>
        <a className="btn" href="#work">See the work</a>
      </div>
      <div className="clients rv">
        <small>Live client sites, built and shipped by me</small>
        <div className="client-row">
          {PROJECTS.map((p) => (
            <a key={p.slug} className="client" href={p.href} target="_blank" rel="noopener">
              <span className="logo"><Image src={p.logo} alt="" width={64} height={64} /></span>
              <span><strong>{p.shortName}</strong><span>{p.chip}</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
