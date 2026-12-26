import Link from "next/link"
import { Icon } from "./Icon"
import styles from "./PillButton.module.css"

export function PillButton({ href, children, className = "" }: { href: string; children: string; className?: string }) {
  return (
    <Link href={href} className={`${styles.pill} t-label ${className}`}>
      {children}
      <span className={styles.dot}>
        <Icon name="arrowUpRight" size={12} stroke={2.5} />
      </span>
    </Link>
  )
}
