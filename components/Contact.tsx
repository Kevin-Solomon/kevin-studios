import Image from "next/image";
import type { CSSProperties } from "react";
import { SITE, mailto } from "@/lib/site";

const LEFT: { src: string; style: CSSProperties }[] = [
  { src: "/work/fr-emi.webp", style: { top: 24, right: -40 } },
  { src: "/work/aq-services.webp", style: { top: 200, right: 30 } },
];
const RIGHT: { src: string; style: CSSProperties }[] = [
  { src: "/work/aq-home.webp", style: { top: 40, left: 30 } },
  { src: "/work/fr-blog.webp", style: { top: 220, left: -40 } },
];

const Side = ({ shots }: { shots: typeof LEFT }) => (
  <div className="side">
    {shots.map((s) => (
      <Image key={s.src} src={s.src} alt="" width={1440} height={900} sizes="300px" style={s.style} />
    ))}
  </div>
);

export function Contact() {
  return (
    <section className="cta" id="contact">
      <Side shots={LEFT} />
      <div className="mid rv">
        <h2>Let&apos;s get your website <span className="mark">built and live</span>.</h2>
        <p style={{ color: "var(--muted)", marginTop: 12, fontSize: 15 }}>
          Tell me about your business. I&apos;ll reply within a day with a few ideas and a free preview offer.
        </p>
        <div className="ctas">
          <a className="btn primary" href={mailto("New website project")}>
            Email me <span className="avatar">{SITE.initials}</span>
          </a>
          <a className="btn" href="#work">See the work again</a>
        </div>
      </div>
      <Side shots={RIGHT} />
    </section>
  );
}
