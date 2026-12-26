import type { CSSProperties } from "react"

const paths = {
  arrowUpRight: ["M6 18 13.125 10.875", "M8.25 6H18V15.75Z"],
  arrowDown: ["M5.25 13.5 12 20.25 18.75 13.5Z", "M12 3.75V13.5"],
  arrowLeft: ["M20.25 12H10.5", "M10.5 5.25 3.75 12 10.5 18.75Z"],
  arrowRight: ["M3.75 12H13.5", "M13.5 5.25 20.25 12 13.5 18.75Z"],
  menu: ["M3.75 12H20.25", "M3.75 6H20.25", "M3.75 18H20.25"],
  close: ["M18.75 5.25 5.25 18.75", "M18.75 18.75 5.25 5.25"],
  plus: ["M3.75 12H20.25", "M12 3.75V20.25"],
  check: ["M6 12.75 9.75 16.5 18.75 7.5"],
  grab: [
    "M12 8.625C12 7.589 11.161 6.75 10.125 6.75 9.089 6.75 8.25 7.589 8.25 8.625V11.25",
    "M15.75 10.125V8.625C15.75 7.589 14.911 6.75 13.875 6.75 12.839 6.75 12 7.589 12 8.625V11.25",
    "M8.25 14.25V11.25H6.375C5.339 11.25 4.5 12.089 4.5 13.125V14.25C4.5 18.392 7.858 21.75 12 21.75 16.142 21.75 19.5 18.392 19.5 14.25V10.125C19.5 9.089 18.661 8.25 17.625 8.25 16.589 8.25 15.75 9.089 15.75 10.125V11.25",
  ],
} as const

export type IconName = keyof typeof paths

export function Icon({
  name,
  size = 20,
  stroke = 1.5,
  className,
  style,
}: {
  name: IconName
  size?: number
  stroke?: number
  className?: string
  style?: CSSProperties
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ flex: "none", ...style }}
      aria-hidden="true"
    >
      {paths[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
