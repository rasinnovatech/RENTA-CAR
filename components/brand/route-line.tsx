type RouteLineProps = { animate?: boolean; className?: string }

export const RouteLine = ({ animate = false, className }: RouteLineProps) => (
  <svg
    viewBox="0 0 600 12"
    preserveAspectRatio="none"
    className={`block h-3 w-full text-brass-600 ${className ?? ''}`}
    aria-hidden="true"
  >
    <circle cx="6" cy="6" r="5" fill="currentColor" />
    <line
      x1="6"
      y1="6"
      x2="594"
      y2="6"
      pathLength="1"
      stroke="currentColor"
      strokeWidth="2"
      vectorEffect="non-scaling-stroke"
      className={animate ? 'route-line' : undefined}
    />
    <circle
      cx="594"
      cy="6"
      r="5"
      fill="currentColor"
      className={animate ? 'route-dot-end' : undefined}
    />
  </svg>
)
