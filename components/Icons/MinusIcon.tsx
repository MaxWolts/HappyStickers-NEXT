type MinusIconProps = {
  className?: string
  strokeWidth?: number
}

const MinusIcon = ({ className, strokeWidth = 2 }: MinusIconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth={strokeWidth}
    stroke="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 12H6" />
  </svg>
)

export default MinusIcon
