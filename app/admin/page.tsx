const stats = [
  { label: "Today's Appointments", value: "12" },
  { label: "Pending Bookings", value: "08" },
  { label: "Active Services", value: "24" },
  { label: "Monthly Revenue", value: "Rs 280k" }
];

export default function AdminDashboardPage() {
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl bg-white p-6 shadow-soft">
            <p className="text-sm text-neutral-500">{stat.label}</p>
            <p className="mt-3 font-display text-4xl">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-soft">
          <h2 className="font-display text-3xl">Today’s Schedule</h2>
          <div className="mt-6 grid gap-4">
            {["10:00 AM - Bridal Makeup", "12:30 PM - Hair Styling", "03:00 PM - Hydrating Facial"].map((item) => (
              <div key={item} className="rounded-xl border border-neutral-100 p-4 text-sm">{item}</div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-soft">
          <h2 className="font-display text-3xl">Admin Features</h2>
          <ul className="mt-6 grid gap-3 text-sm leading-7 text-neutral-700">
            <li>Manage services, prices, duration and images</li>
            <li>Approve, reject, cancel or complete appointments</li>
            <li>Create percentage/fixed discounts and homepage offers</li>
            <li>Write high-end blogs with rich editor and SEO fields</li>
            <li>Upload images from PC or mobile gallery</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
