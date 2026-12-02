// Simplified ajrak band: 8-point star with a lozenge between. Footer and receipt only.
export const AjrakBorder = () => (
  <svg width="100%" height="12" className="block text-brass-600 opacity-40" aria-hidden="true">
    <defs>
      <pattern id="ajrak" width="24" height="12" patternUnits="userSpaceOnUse">
        <path d="M6 0l1.6 4.4L12 6l-4.4 1.6L6 12l-1.6-4.4L0 6l4.4-1.6z" fill="currentColor" />
        <path d="M18 2l4 4-4 4-4-4z" fill="none" stroke="currentColor" strokeWidth="1" />
      </pattern>
    </defs>
    <rect width="100%" height="12" fill="url(#ajrak)" />
  </svg>
)
