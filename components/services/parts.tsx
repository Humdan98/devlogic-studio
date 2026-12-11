import { PROJECTS, type ProjectKey } from "@/data/projects";
import type { Pair } from "@/data/services";
import { Arrow } from "@/components/ui/icons";

/** A live project shown in a browser-window frame. */
export function BrowserFrame({ project, className = "", delay = 0 }: { project: ProjectKey; className?: string; delay?: number }) {
  const p = PROJECTS[project];
  const domain = p.url.replace("https://", "");
  return (
    <a className={`frame ${className}`} href={p.url} target="_blank" rel="noopener noreferrer" data-aos="fade-up" data-aos-delay={delay}>
      <div className="frame__bar"><i /><i /><i /><span>{domain}</span></div>
      <div className="frame__shot"><img src={`/assets/${p.image}`} alt={`${p.name} website built by Dev Logic Studio`} loading="lazy" /></div>
      <div className="frame__meta"><div><strong>{p.name}</strong><span>{p.category}</span></div><em>Visit site <Arrow /></em></div>
    </a>
  );
}

/** "How a project with us works" — four numbered steps with the fill line. */
export function Flow({ steps }: { steps: Pair[] }) {
  return (
    <ol className="flow" id="svcFlow">
      <span className="flow__line" aria-hidden="true"><span className="flow__fill" /></span>
      {steps.map(([t, d], i) => (
        <li key={t} className="flow__step" data-aos="fade-up" data-aos-delay={i * 90}>
          <span className="flow__node">{i + 1}</span>
          <h3>{t}</h3>
          <p>{d}</p>
        </li>
      ))}
    </ol>
  );
}

/** Scrolling keyword strip under the hero. */
export function Marquee({ words, reverseRow = true }: { words: string[]; reverseRow?: boolean }) {
  const track = (
    <div className="svc-marquee__track">
      {[0, 1].map((n) =>
        words.map((w, i) => [<span key={`${n}-${i}-w`}>{w}</span>, <b key={`${n}-${i}-b`}>✦</b>]),
      )}
    </div>
  );
  return (
    <div className="svc-marquee" aria-hidden="true">
      <div className="svc-marquee__row">{track}</div>
      {reverseRow && <div className="svc-marquee__row svc-marquee__row--rev">{track}</div>}
    </div>
  );
}

/** Background used by service, hub heroes. */
export function HeroBg() {
  return (
    <div className="hero__bg" aria-hidden="true">
      <canvas id="circuitCanvas" />
      <div className="hero__grid" />
    </div>
  );
}
