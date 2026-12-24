import type { Lang } from "@/lib/content";
import type { DocHeading } from "@/lib/docs";
import styles from "./plan-overview.module.css";

const labels = {
  de: {
    steps: ["Strategie", "Bibliothek", "Vorgaben", "Tagebuch", "Obsidian"],
    title: "Beispiel · 12 Wochen mit zwei Übungsgruppen",
    phases: ["Basis", "Aufbau", "Zielphase"], weeks: "Woche",
    pull: ["Klimmzug", "Hoher Klimmzug", "Unterstützter Muscle-up"],
    dips: ["Barrendip", "Dip an der geraden Stange", "Dip an der geraden Stange"],
    tip: "Die Dips haben zwei Stufen. In der Zielphase bleibt deshalb der Dip an der geraden Stange erhalten.",
    axis: "Wiederholungen je Satz", sets: "3 Sätze",
  },
  en: {
    steps: ["Strategy", "Library", "Targets", "Daily", "Obsidian"],
    title: "Example · 12 weeks with two exercise groups",
    phases: ["Base", "Build", "Target"], weeks: "Weeks",
    pull: ["Pull-up", "High pull-up", "Assisted muscle-up"],
    dips: ["Parallel-bar dip", "Straight-bar dip", "Straight-bar dip"],
    tip: "Dips have two stages. The straight-bar dip carries over to the target phase.",
    axis: "Reps per set", sets: "3 sets",
  },
};
const reps = [[5, 6, 7, 8], [2, 3, 3, 4], [1, 1, 2, 2]];
const maxReps = Math.max(...reps.flat());

export function PlanOverview({lang, headings}: {lang: Lang; headings: DocHeading[]}) {
  const ui = labels[lang];
  return <>
    <ol className={styles.flow}>
      {headings.map(({id}, i) => <li key={id}><a href={"#" + id}>{ui.steps[i]}</a></li>)}
    </ol>
    <figure className={styles.example}>
      <figcaption>{ui.title}</figcaption>
      <small>{ui.sets} · {ui.axis}</small>
      <div className={styles.phases}>
        {ui.phases.map((phase,i) => <section key={phase}>
          <strong>{phase}</strong>
          <small>{ui.weeks} {i*4+1}–{i*4+4}</small>
          <b>{ui.pull[i]}</b>
          <div className={styles.chart} aria-label={ui.axis} role="group">
            {reps[i].map((n,j) => <span key={j} style={{height: (100*n/maxReps)+"%"}}>{n}</span>)}
          </div>
          <b>{ui.dips[i]}</b>
        </section>)}
      </div>
      <p>{ui.tip}</p>
    </figure>
  </>;
}
