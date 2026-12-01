import { Cursor } from "./icons";

const STEPS = [
  {
    color: "var(--blue)",
    title: "Design",
    text: "starts with a free preview of your site, built from your real business, before you pay anything.",
    art: (
      <div className="card-ui wf" style={{ position: "relative" }}>
        <div className="r" style={{ width: "40%" }} />
        <div className="hero-b" />
        <div className="r" style={{ width: "80%" }} />
        <div className="r" style={{ width: "55%" }} />
        <div className="cols"><div /><div /><div /></div>
        <div className="cursor"><Cursor /><span>You</span></div>
      </div>
    ),
  },
  {
    color: "#eab308",
    title: "Build",
    text: "on a modern stack that loads fast on a phone and is simple to change later.",
    art: (
      <div className="code">
        <span className="c">{"// one place for every figure"}</span><br />
        <span className="k">export const</span> <span className="t">IMPACT</span> = {"{"}<br />
        {"  "}<span className="t">plants</span>: <span className="f">350</span>,<br />
        {"  "}<span className="t">states</span>: <span className="f">14</span>,<br />
        {"}"} <span className="k">as const</span>;<br /><br />
        <span className="k">await</span> <span className="f">fetch</span>(<span className="s">&quot;/leads&quot;</span>, {"{"}{" "}
        <span className="t">method</span>: <span className="s">&quot;POST&quot;</span> {"}"})
      </div>
    ),
  },
  {
    color: "#ec4899",
    title: "Launch",
    text: "with your domain, hosting, SEO basics and analytics set up for you.",
    art: (
      <div className="card-ui deploy">
        <div className="row"><span className="ok">✓</span>Build passed<em>42s</em></div>
        <div className="row"><span className="ok">✓</span>Domain and SSL connected<em>yourname.in</em></div>
        <div className="row"><span className="ok">✓</span>Sitemap sent to Google<em>live</em></div>
        <div className="score"><div>98</div><div>100</div><div>100</div></div>
      </div>
    ),
  },
  {
    color: "#f97316",
    title: "Look after",
    text: "it once it's live. Changes, fixes and new pages over WhatsApp, quickly.",
    art: (
      <div className="card-ui chat">
        <div className="head">Website updates <span>● online</span></div>
        <div className="bub them">Can we add the new Whitefield project this week?</div>
        <div className="bub me">Done. Photos, floor plans and brochure are live. Here&apos;s the link.</div>
        <div className="bub them">Perfect, sharing it with buyers now.</div>
      </div>
    ),
  },
];

export function Process() {
  return (
    <section id="process" style={{ paddingBottom: 0 }}>
      <div className="sec-head left rv">
        <h2>A process that keeps things moving</h2>
        <p>Design, build, launch, look after. You always know what&apos;s happening and what&apos;s next.</p>
      </div>
      <div className="steps">
        {STEPS.map((s, i) => (
          <div key={s.title} className="step rv">
            <div className="art">{s.art}</div>
            <div className="cap">
              <span className="num" style={{ background: s.color }}>{i + 1}</span>
              <p><b>{s.title}</b> {s.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
