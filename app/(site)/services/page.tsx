import { ServiceCard } from "@/components/site/ServiceCard";
import { getServices } from "@/lib/db";

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <main>
      <section className="bg-cream py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-copper">What We Offer</p>
        <h1 className="mt-4 heading-xl">Our Services</h1>
      </section>
      <section className="section-y">
        <div className="container-page grid gap-10 md:grid-cols-3">
          {services.map((service: any) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>
    </main>
  );
}
