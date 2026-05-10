import Image from "next/image";

export default function AboutPage() {
  return (
    <main>
      <section
        className="bg-cover bg-center py-32 text-center text-white"
        style={{ backgroundImage: "linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url('https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1800')" }}
      >
        <h1 className="heading-xl">About Us</h1>
      </section>
      <section className="section-y">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-copper">About Us</p>
            <h2 className="mt-4 heading-lg">Welcome To Our Luxury Salon</h2>
            <p className="mt-6 leading-8 text-neutral-700">
              We provide premium salon treatments, bridal styling, skincare and wellness services in a calm, elegant space.
            </p>
            <p className="mt-4 leading-8 text-neutral-700">
              Our goal is to help every client feel confident, relaxed and beautifully refreshed.
            </p>
          </div>
          <div className="relative aspect-[4/5] bg-cream">
            <Image src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1200" alt="Salon" fill className="object-cover" />
          </div>
        </div>
      </section>
    </main>
  );
}
