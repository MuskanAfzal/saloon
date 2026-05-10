import Image from "next/image";
import Link from "next/link";
import { getServices } from "@/lib/db";

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const services = await getServices();
  const service: any = services.find((item: any) => item.slug === slug) || services[0];

  return (
    <main>
      <section className="bg-cream py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-copper">Treatment</p>
        <h1 className="mt-4 heading-xl">{service.title}</h1>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden bg-cream">
            {service.image_url && <Image src={service.image_url} alt={service.title} fill className="object-cover" />}
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-copper">{service.duration_minutes} minutes</p>
            <h2 className="mt-4 heading-lg">About This Service</h2>
            <p className="mt-6 leading-8 text-neutral-700">{service.description}</p>
            <div className="mt-7 border-y border-neutral-100 py-6">
              <p className="font-display text-4xl">
                Rs {service.sale_price || service.price}
                {service.sale_price && <span className="ml-3 text-lg text-neutral-400 line-through">Rs {service.price}</span>}
              </p>
            </div>
            <Link href={`/book?service=${service.id}`} className="btn-primary mt-8">Book This Service</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
