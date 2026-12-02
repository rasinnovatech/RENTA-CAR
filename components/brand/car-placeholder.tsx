import type { Category } from '@/lib/fleet-data'

// Own line drawings, used until real photography exists (PROMPT.md 5.7).
const BODY: Record<Category, string> = {
  hatchback: 'M20 74V58q0-6 7-8l22-6 14-17q3-3 8-3h40q6 0 10 4l16 18 22 4q6 2 6 8v14',
  sedan: 'M16 74V59q0-6 7-8l28-7 18-18q3-3 8-3h42q6 0 10 4l18 17 24 5q6 2 6 8v16',
  suv: 'M18 74V54q0-5 6-7l20-4 8-18q2-4 8-4h84q6 0 9 4l12 18 18 5q5 2 5 8v18',
  van: 'M16 74V30q0-6 6-6h118q5 0 8 4l22 22q4 4 4 9v15',
  pickup: 'M14 74V54q0-5 6-6h58l12-16q3-3 8-3h32q5 0 8 4l8 15h66q6 0 6 6v20',
  convertible: 'M30 74V60q0-6 7-8l44-6 14-8h30q6 0 10 4l14 9 30 5q6 2 6 8v10',
  coaster: 'M10 74V26q0-6 6-6h158q6 0 9 5l8 12q3 4 3 9v28',
}

const LABEL_WIDTH = 220

export const CarPlaceholder = ({ category, name }: { category: Category; name: string }) => (
  <div className="relative aspect-[4/3] w-full overflow-hidden bg-mangrove-100">
    <svg
      viewBox="0 0 220 100"
      role="img"
      aria-label={name}
      className="absolute inset-x-0 top-1/2 w-full -translate-y-[60%] px-6 text-brass-600"
    >
      <path
        d={BODY[category]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M12 74h196" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle
        cx="62"
        cy="74"
        r="11"
        fill="var(--c-mangrove-100)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx={LABEL_WIDTH - 62}
        cy="74"
        r="11"
        fill="var(--c-mangrove-100)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
    <p className="absolute inset-x-4 bottom-3 text-small text-muted">{name}</p>
  </div>
)
