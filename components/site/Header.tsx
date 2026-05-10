import Link from "next/link";
import { CalendarDays, Menu, Search } from "lucide-react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/offers", label: "Offers" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contacts" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-100 bg-white/95 backdrop-blur">
      <div className="container-page flex h-24 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-copper text-copper">
            B
          </div>
          <span className="font-display text-3xl">Beautifly</span>
        </Link>

        <nav className="hidden items-center gap-9 text-xs font-semibold uppercase tracking-[0.25em] lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-copper">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Search className="hidden h-5 w-5 md:block" />
          <Link href="/book" className="btn-outline hidden md:inline-flex">
            <CalendarDays className="mr-2 h-4 w-4" />
            Book Now
          </Link>
          <Menu className="h-7 w-7" />
        </div>
      </div>
    </header>
  );
}
