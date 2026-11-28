type TrashIconProps = {
  className?: string
  strokeWidth?: number
}

const TrashIcon = ({ className, strokeWidth = 2 }: TrashIconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth={strokeWidth}
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />
  </svg>
)

export default TrashIcon
