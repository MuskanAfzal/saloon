const appointments = [
  ["10:00 AM", "Ayesha Khan", "Bridal Makeup", "Pending"],
  ["12:30 PM", "Zara Ali", "Hair Styling", "Confirmed"],
  ["03:00 PM", "Sara Noor", "Hydrating Facial", "Completed"]
];

export default function AdminAppointmentsPage() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-3xl">Appointments</h2>
        <button className="btn-primary">Add Manual Booking</button>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <input className="input" type="date" />
        <select className="input"><option>All Status</option><option>Pending</option><option>Confirmed</option><option>Completed</option></select>
        <select className="input"><option>All Services</option></select>
        <input className="input" placeholder="Search customer" />
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-neutral-100">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream text-xs uppercase tracking-[0.15em] text-neutral-500">
            <tr>
              <th className="p-4">Time</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Service</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((row) => (
              <tr key={row.join("-")} className="border-t border-neutral-100">
                {row.map((cell) => <td key={cell} className="p-4">{cell}</td>)}
                <td className="p-4">
                  <button className="mr-2 text-copper">Confirm</button>
                  <button className="text-neutral-500">Cancel</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
