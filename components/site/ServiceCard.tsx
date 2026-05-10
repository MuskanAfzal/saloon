import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="group">
      <div className="relative aspect-[4/3] overflow-hidden bg-cream">
        {service.image_url && (
          <Image
            src={service.image_url}
            alt={service.title}
            fill
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        )}
      </div>
      <div className="pt-5">
        <p className="text-xs uppercase tracking-[0.2em] text-copper">
          {service.duration_minutes} min
        </p>
        <h3 className="mt-2 font-display text-2xl">{service.title}</h3>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-neutral-600">
          {service.short_description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <p className="font-display text-xl">
            Rs {service.sale_price || service.price}
            {service.sale_price && (
              <span className="ml-2 text-sm text-neutral-400 line-through">Rs {service.price}</span>
            )}
          </p>
          <Link href={`/services/${service.slug}`} className="text-xs font-semibold uppercase tracking-[0.18em]">
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
