import type { Lang } from "@/lib/content";
import type { DocHeading } from "@/lib/docs";
import styles from "./plan-overview.module.css";

const labels = {
  de: {
    steps: ["Strategie", "Bibliothek", "Vorgaben", "Tagebuch", "Obsidian"],
    title: "Beispiel · 12 Wochen mit zwei Übungsgruppen",
    phases: ["Basis", "Aufbau", "Zielphase"], weeks: "Woche",
    pull: ["Klimmzug", "Hoher Klimmzug", "Unterstützter Muscle-up"],
    dip: "Barrendip", load: ["ohne Zusatzgewicht", "+6 kg"],
    tip: "Jeder Balken steht für eine Woche. Ab Woche 9 trägst du beim Barrendip eine Gewichtsweste mit 6 kg. Deshalb beginnt die letzte Phase wieder mit 6 Wiederholungen.",
    axis: "Wiederholungen je Satz", sets: "Sätze",
  },
  en: {
    steps: ["Strategy", "Library", "Targets", "Daily", "Obsidian"],
    title: "Example · 12 weeks with two exercise groups",
    phases: ["Base", "Build", "Target"], weeks: "Weeks",
    pull: ["Pull-up", "High pull-up", "Assisted muscle-up"],
    dip: "Parallel-bar dip", load: ["bodyweight", "+13.23 lb"],
    tip: "Each bar represents one week. In week 9 you add a 13.23 lb weighted vest for dips, so the final phase starts back at 6 reps.",
    axis: "Reps per set", sets: "sets",
  },
};
const pull = [[5, 6, 6, 7], [2, 3, 3, 4], [1, 2, 2, 3]];
const dips = [[6, 7, 7, 8], [8, 9, 9, 10], [6, 7, 9, 10]];
const pullSets = [5, 4, 4];
const dipSets = 3;
const maxReps = Math.max(...pull.flat(), ...dips.flat());

function WeeklyReps({values, label}: {values: number[]; label: string}) {
  return <div className={styles.chart} aria-label={label} role="group">
    {values.map((n,j) => <span key={j} style={{height: (100*n/maxReps)+"%"}}>{n}</span>)}
  </div>;
}

export function PlanOverview({lang, headings}: {lang: Lang; headings: DocHeading[]}) {
  const ui = labels[lang];
  return <>
    <ol className={styles.flow}>
      {headings.map(({id}, i) => <li key={id}><a href={"#" + id}>{ui.steps[i]}</a></li>)}
    </ol>
    <figure className={styles.example}>
      <figcaption>{ui.title}</figcaption>
      <small>{ui.axis}</small>
      <div className={styles.phases}>
        {ui.phases.map((phase,i) => <section key={phase}>
          <strong>{phase}</strong>
          <small>{ui.weeks} {i*4+1}–{i*4+4}</small>
          <b>{ui.pull[i]}</b>
          <small>{pullSets[i]} {ui.sets}</small>
          <WeeklyReps values={pull[i]} label={ui.pull[i]} />
          <b>{ui.dip}</b>
          <small>{dipSets} {ui.sets} · {ui.load[i === 2 ? 1 : 0]}</small>
          <WeeklyReps values={dips[i]} label={ui.dip} />
        </section>)}
      </div>
      <p>{ui.tip}</p>
    </figure>
  </>;
}
