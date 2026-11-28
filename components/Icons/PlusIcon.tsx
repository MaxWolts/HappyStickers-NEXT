type PlusIconProps = {
  className?: string
  strokeWidth?: number
}

const PlusIcon = ({ className, strokeWidth = 2 }: PlusIconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth={strokeWidth}
    stroke="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 4.5v15m7.5-7.5h-15"
    />
  </svg>
)

export default PlusIcon
