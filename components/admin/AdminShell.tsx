import Link from "next/link";
import { CalendarDays, Gift, Home, ImageIcon, LayoutDashboard, LogOut, Newspaper, Scissors, Settings, Users } from "lucide-react";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/admin/services", label: "Services", icon: Scissors },
  { href: "/admin/offers", label: "Offers", icon: Gift },
  { href: "/admin/blog", label: "Blog", icon: Newspaper },
  { href: "/admin/staff", label: "Staff", icon: Users },
  { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/admin/settings", label: "Settings", icon: Settings }
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-50">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-neutral-200 bg-white p-6 lg:block">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-copper text-copper">B</div>
          <span className="font-display text-2xl">Beautifly</span>
        </Link>

        <nav className="mt-10 grid gap-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-neutral-700 hover:bg-cream hover:text-ink">
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link href="/" className="absolute bottom-6 left-6 flex items-center gap-3 text-sm text-neutral-500">
          <Home className="h-4 w-4" /> View Website
        </Link>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-neutral-200 bg-white px-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-copper">Admin Panel</p>
            <h1 className="font-display text-2xl">Salon Management</h1>
          </div>
          <button className="flex items-center gap-2 text-sm text-neutral-600">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </header>
        <main className="p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
