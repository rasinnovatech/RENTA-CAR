import Image from 'next/image'
import photos from '@/lib/car-photos.generated.json'
import type { Car } from '@/lib/fleet-data'
import { CarPlaceholder } from './car-placeholder'

type CarImageProps = { car: Car; sizes: string; priority?: boolean }

const lookup: Record<string, string | undefined> = photos

// A real photo when one exists in public/cars, otherwise the drawn placeholder.
export const CarImage = ({ car, sizes, priority = false }: CarImageProps) => {
  const src = lookup[car.slug]
  if (!src) return <CarPlaceholder category={car.category} name={car.name} />
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-mangrove-100">
      <Image
        src={src}
        alt={car.name}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  )
}
