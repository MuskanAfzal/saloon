export default function ContactPage() {
  return (
    <main>
      <section className="bg-cream py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-copper">Get In Touch</p>
        <h1 className="mt-4 heading-xl">Contact Us</h1>
      </section>
      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="heading-lg">Visit Our Salon</h2>
            <p className="mt-6 leading-8 text-neutral-700">
              Main Road, City Center, Pakistan<br />
              Phone: +92 300 0000000<br />
              Email: hello@beautifly.com
            </p>
          </div>
          <form className="card grid gap-5 p-8">
            <input className="input" placeholder="Your Name" />
            <input className="input" placeholder="Email Address" />
            <input className="input" placeholder="Phone Number" />
            <textarea className="input min-h-32" placeholder="Message" />
            <button className="btn-primary w-fit">Send Message</button>
          </form>
        </div>
      </section>
    </main>
  );
}
