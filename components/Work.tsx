import { PROJECTS } from "@/lib/projects";
import { CaseStudy } from "./CaseStudy";

export function Work() {
  return (
    <section id="work">
      <div className="sec-head rv">
        <h2>Recent work, <span className="blue">live in production</span> and earning enquiries.</h2>
        <p>Click through the pages. Every screenshot is the real site as it runs today.</p>
      </div>
      {PROJECTS.map((p) => <CaseStudy key={p.slug} project={p} />)}
    </section>
  );
}
