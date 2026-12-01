"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/lib/projects";
import { ArrowUpRight, Check } from "./icons";

export function CaseStudy({ project }: { project: Project }) {
  const [active, setActive] = useState(0);
  const page = project.pages[active];

  return (
    <article className="case rv">
      <div className="case-stage">
        <div className="browser">
          <div className="bar">
            <i /><i /><i />
            <span className="url">{page.url}</span>
          </div>
          <div className="shot">
            <Image
              key={page.src}
              src={page.src}
              alt={`${project.shortName} ${page.label.toLowerCase()} page`}
              width={1440}
              height={900}
              sizes="(max-width: 820px) 100vw, 760px"
            />
          </div>
        </div>
        <div className="phone">
          <div className="screen">
            <Image src={project.mobile} alt={`${project.shortName} on a phone`} width={780} height={1688} sizes="170px" />
          </div>
        </div>
      </div>

      <div className="tabs" role="tablist" aria-label={`${project.shortName} pages`}>
        {project.pages.map((p, i) => (
          <button key={p.src} role="tab" aria-selected={i === active} onClick={() => setActive(i)}>
            {p.label}
          </button>
        ))}
        <a className="visit" href={project.href} target="_blank" rel="noopener">
          Visit site <ArrowUpRight />
        </a>
      </div>

      <div className="case-body">
        <div>
          <div className="tag">
            <b><Image src={project.logo} alt="" width={64} height={64} /></b>
            {project.tag}
          </div>
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
          <div className="stack">
            {project.stack.map((s) => <span key={s}>{s}</span>)}
          </div>
        </div>
        <ul>
          {project.built.map((b) => (
            <li key={b}><Check />{b}</li>
          ))}
        </ul>
      </div>

      <div className="stats">
        {project.stats.map((s) => (
          <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
        ))}
      </div>
    </article>
  );
}
