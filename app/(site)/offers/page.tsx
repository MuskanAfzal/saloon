import Image from "next/image";
import Link from "next/link";
import { getHomepageOffers } from "@/lib/db";

export default async function OffersPage() {
  const offers = await getHomepageOffers();

  return (
    <main>
      <section className="bg-cream py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-copper">Beauty Deals</p>
        <h1 className="mt-4 heading-xl">Special Offers</h1>
      </section>
      <section className="section-y">
        <div className="container-page grid gap-8 md:grid-cols-2">
          {offers.map((offer: any) => (
            <div key={offer.id} className="card">
              <div className="relative aspect-[16/10] bg-cream">
                {offer.image_url && <Image src={offer.image_url} alt={offer.title} fill className="object-cover" />}
              </div>
              <div className="p-8">
                <p className="text-xs uppercase tracking-[0.22em] text-copper">
                  {offer.discount_type === "percentage" ? `${offer.discount_value}% Off` : `Rs ${offer.discount_value} Off`}
                </p>
                <h2 className="mt-3 font-display text-3xl">{offer.title}</h2>
                <p className="mt-4 leading-7 text-neutral-600">{offer.description}</p>
                <Link href="/book" className="btn-primary mt-7">Book Now</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
