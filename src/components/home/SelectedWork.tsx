import Image from "next/image"
import Link from "next/link"
import { projects } from "@/lib/projects"
import { Icon } from "../Icon"
import { SplitText } from "../Reveal"
import styles from "./SelectedWork.module.css"

export function SelectedWork() {
  const featured = projects.filter((p) => p.featured)
  return (
    <section id="work" className={styles.section}>
      <div className={styles.heading}>
        <SplitText text="Selected work" className="t-xl fit" />
        <div className={styles.aside}>
          <p className={`${styles.note} t-body muted balance`}>Four of our favourite twists from the last two years.</p>
          <Link href="/work" className={`${styles.all} t-label`}>
            All projects
          </Link>
        </div>
      </div>
      <div className={styles.cards}>
        {featured.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            className={styles.card}
            style={{ background: p.color, color: p.ink, rotate: `${i % 2 === 0 ? -1.5 : 1}deg` }}
          >
            <div className={styles.media}>
              <Image
                src={p.cover}
                alt=""
                fill
                quality={85}
                sizes="(max-width: 809px) 100vw, (max-width: 1199px) 62vw, 900px"
                style={{ objectFit: "cover" }}
              />
              <span className={`${styles.year} t-label`}>{p.year}</span>
            </div>
            <div className={styles.panel}>
              <div className={styles.row}>
                <span className="t-s">{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.thumb}>
                  <Image src={p.image2} alt="" fill quality={85} sizes="92px" style={{ objectFit: "cover" }} />
                </span>
              </div>
              <div className={styles.copy}>
                <h3 className="t-l">{p.name}</h3>
                <p className={`${styles.summary} t-body`}>{p.summary}</p>
              </div>
              <div className={`${styles.row} ${styles.end}`}>
                <span className={`${styles.tag} t-small`} style={{ background: p.ink, color: p.color }}>
                  {p.category}
                </span>
                <span className={styles.circle} style={{ background: p.ink, color: p.color }}>
                  <Icon name="arrowUpRight" size={22} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
