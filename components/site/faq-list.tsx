import { useMessages } from 'next-intl'

type FaqItem = { q: string; a: string }

export const FaqList = () => {
  const items = useMessages().faq as FaqItem[]
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group py-4">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-body font-semibold">
            {item.q}
            <span
              aria-hidden="true"
              className="text-brass-600 transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-2 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  )
}
