import { getServices } from "@/lib/db";
import { BookingForm } from "@/components/site/BookingForm";

export default async function BookPage() {
  const services = await getServices();

  return (
    <main>
      <section className="bg-cream py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-copper">Appointment</p>
        <h1 className="mt-4 heading-xl">Book Your Visit</h1>
      </section>
      <section className="section-y">
        <div className="container-page max-w-4xl">
          <BookingForm services={services as any} />
        </div>
      </section>
    </main>
  );
}
