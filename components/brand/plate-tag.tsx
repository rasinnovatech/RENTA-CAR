type PlateTagProps = { year: number | null; transmission: string }

export const PlateTag = ({ year, transmission }: PlateTagProps) => (
  <span className="inline-flex items-center rounded-xs border border-ink-900 bg-white px-2 text-micro font-semibold text-ink-900 tabular">
    <bdi>{[year, transmission].filter(Boolean).join(' ')}</bdi>
  </span>
)
