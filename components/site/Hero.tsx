import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-[680px] overflow-hidden bg-cream">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-85"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(247,241,237,.95), rgba(247,241,237,.55), rgba(247,241,237,.1)), url('https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1800')"
        }}
      />
      <div className="container-page relative flex min-h-[680px] items-center">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-copper">
            Luxury Salon & Beauty Care
          </p>
          <h1 className="mt-5 heading-xl">
            Hair & Beauty Salon For Your Perfect Look
          </h1>
          <p className="mt-6 max-w-lg leading-8 text-neutral-700">
            Book premium hair, makeup, skincare and wellness treatments with a soft luxury experience.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/book" className="btn-primary">Book Appointment</Link>
            <Link href="/services" className="btn-outline">Our Services</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
