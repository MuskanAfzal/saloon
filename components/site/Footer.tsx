import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-neutral-100 bg-white">
      <div className="container-page grid gap-10 py-16 md:grid-cols-3">
        <div>
          <h3 className="font-display text-2xl">Quick links</h3>
          <div className="mt-6 grid gap-3 text-sm text-neutral-600">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About Us</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact Us</Link>
          </div>
        </div>

        <div className="text-center">
          <h3 className="font-display text-3xl">Beautifly</h3>
          <p className="mx-auto mt-5 max-w-sm leading-7 text-neutral-600">
            A premium beauty destination for salon treatments, skincare, makeup and complete wellness.
          </p>
          <p className="mt-5 text-copper">+92 300 0000000</p>
        </div>

        <div className="md:text-right">
          <h3 className="font-display text-2xl">Contact Us</h3>
          <p className="mt-6 leading-7 text-neutral-600">
            Main Road, City Center<br />
            Pakistan
          </p>
          <p className="mt-4 leading-7 text-neutral-600">
            Monday - Saturday: 9am - 8pm<br />
            Sunday: Closed
          </p>
        </div>
      </div>

      <div className="bg-cream py-14 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-copper">Newsletter Signup</p>
        <h3 className="mx-auto mt-4 max-w-xl font-display text-3xl md:text-4xl">
          Want To Get Updates On Beauty & Wellness News?
        </h3>
        <form className="mx-auto mt-8 flex max-w-2xl border-b border-neutral-400">
          <input className="w-full bg-transparent px-3 py-4 outline-none" placeholder="Your email" />
          <button className="text-xs font-semibold uppercase tracking-[0.22em]">Subscribe</button>
        </form>
      </div>

      <p className="py-8 text-center text-sm text-neutral-500">
        © Copyright 2026 Beautifly. All rights reserved.
      </p>
    </footer>
  );
}
