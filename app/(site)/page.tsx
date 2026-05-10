import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/site/Hero";
import { ServiceCard } from "@/components/site/ServiceCard";
import { getFeaturedServices, getHomepageOffers } from "@/lib/db";

export default async function HomePage() {
  const services = await getFeaturedServices();
  const offers = await getHomepageOffers();

  return (
    <main>
      <Hero />

      <section className="section-y">
        <div className="container-page text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-copper">Your satisfaction is our priority</p>
          <h2 className="mx-auto mt-4 max-w-3xl heading-lg">We Will Enhance Your Natural Beauty</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-neutral-600">
            Professional salon services, luxury treatments and expert stylists for your special look.
          </p>
        </div>

        <div className="container-page mt-12 grid gap-8 md:grid-cols-3">
          {services.slice(0, 3).map((service) => (
            <ServiceCard key={service.id} service={service as any} />
          ))}
        </div>
      </section>

      <section className="bg-cream section-y">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-full bg-white">
            <Image
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1200"
              alt="Salon expert"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-copper">About Us</p>
            <h2 className="mt-4 heading-lg">We Can Create Your Dream Look</h2>
            <p className="mt-6 leading-8 text-neutral-700">
              From hair styling to bridal makeup and skin treatments, our salon provides a calm and premium beauty experience.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-5">
              <div>
                <p className="font-display text-5xl">20+</p>
                <p className="mt-2 text-sm uppercase tracking-[0.18em] text-muted">Services</p>
              </div>
              <div>
                <p className="font-display text-5xl">9k</p>
                <p className="mt-2 text-sm uppercase tracking-[0.18em] text-muted">Happy Clients</p>
              </div>
            </div>
            <Link href="/about" className="btn-primary mt-9">More About Us</Link>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-copper">Special Offers</p>
          <h2 className="mt-4 heading-lg">Limited Time Beauty Deals</h2>
        </div>
        <div className="container-page mt-12 grid gap-8 md:grid-cols-2">
          {offers.map((offer: any) => (
            <div key={offer.id} className="grid overflow-hidden bg-cream md:grid-cols-2">
              <div className="relative min-h-[280px]">
                {offer.image_url && <Image src={offer.image_url} alt={offer.title} fill className="object-cover" />}
              </div>
              <div className="p-8">
                <p className="text-xs uppercase tracking-[0.22em] text-copper">
                  {offer.discount_type === "percentage" ? `${offer.discount_value}% Off` : `Rs ${offer.discount_value} Off`}
                </p>
                <h3 className="mt-4 font-display text-3xl">{offer.title}</h3>
                <p className="mt-4 leading-7 text-neutral-600">{offer.description}</p>
                <Link href="/book" className="btn-primary mt-7">Claim Offer</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink py-20 text-white">
        <div className="container-page text-center">
          <h2 className="heading-lg">Ready For Your New Look?</h2>
          <p className="mx-auto mt-5 max-w-xl text-white/70">Book your appointment online and our team will confirm your slot.</p>
          <Link href="/book" className="mt-8 inline-flex bg-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-ink">
            Book Now
          </Link>
        </div>
      </section>
    </main>
  );
}
