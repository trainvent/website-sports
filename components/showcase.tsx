import Image from "next/image";
import Link from "next/link";
import { CONTENT, PATHS, type Lang } from "@/lib/content";
import styles from "./showcase.module.css";

const PREVIEWS = {
  workbook: { src: "Bildschirmfoto vom 2026-11-25 20-04-09.png", width: 1673, height: 848 },
  storage: { src: "Bildschirmfoto vom 2026-11-25 20-12-49.png", width: 1913, height: 851 },
  editor: { src: "07_light_editor.png", dark: "05_dark_editor.png", width: 1080, height: 2400 },
  sheet: { src: "08_light_sheet.png", dark: "06_dark_sheet.png", width: 1080, height: 2400 },
  plan: { src: "Bildschirmfoto vom 2026-11-25 20-10-07.png", width: 1084, height: 1220 },
  stats: { src: "Eingefügtes Bild.png", width: 1084, height: 1220 },
} as const;

type PreviewName = keyof typeof PREVIEWS;
const previewPath = (file: string) => `/previews/de/${encodeURIComponent(file)}`;

function Preview({ name, caption, enlarge }: { name: PreviewName; caption: string; enlarge: string }) {
  const preview = PREVIEWS[name];
  return (
    <figure className={styles.preview}>
      <a className={styles.imageLink} href={previewPath(preview.src)} aria-label={`${enlarge}: ${caption}`}>
        <Image src={previewPath(preview.src)} width={preview.width} height={preview.height} alt={caption} />
      </a>
      {"dark" in preview && (
        <a className={styles.darkImageLink} href={previewPath(preview.dark)} aria-label={`${enlarge}: ${caption}`}>
          <Image src={previewPath(preview.dark)} width={preview.width} height={preview.height} alt={caption} />
        </a>
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function Showcase({ lang }: { lang: Lang }) {
  const text = CONTENT[lang].home.showcase;
  const chapters = [
    { id: "workbook", previews: ["workbook", "storage"], guide: "workbook", style: styles.workbook },
    { id: "calcrow", previews: ["editor", "sheet"], guide: "tracking", style: styles.phones },
    { id: "obsidian", previews: ["plan", "stats"], guide: "using-sports", style: styles.notes },
  ] as const;
  return (
    <section className={styles.showcase} aria-labelledby="workflow-heading">
      <div className={styles.intro}>
        <p className={styles.eyebrow}>{text.eyebrow}</p>
        <h2 id="workflow-heading">{text.title}</h2>
        <p>{text.lead}</p>
        {lang === "en" && <p className={styles.languageNote}>{text.languageNote}</p>}
      </div>
      {chapters.map((chapter, index) => {
        const copy = text.chapters[index];
        return (
          <section id={chapter.id} className={styles.chapter} key={chapter.id} aria-labelledby={`${chapter.id}-heading`}>
            <div className={styles.copy}>
              <span className={styles.step} aria-hidden="true">0{index + 1}</span>
              <h3 id={`${chapter.id}-heading`}>{copy.title}</h3>
              <p>{copy.body}</p>
              <Link className={styles.guide} href={`${PATHS[lang].docs}${chapter.guide}/`}>{copy.link} <span aria-hidden="true">↗</span></Link>
            </div>
            <div className={`${styles.media} ${chapter.style}`}>
              {chapter.previews.map((name, imageIndex) => <Preview key={name} name={name} caption={copy.captions[imageIndex]} enlarge={text.enlarge} />)}
            </div>
          </section>
        );
      })}
    </section>
  );
}
