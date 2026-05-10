export default function AdminSettingsPage() {
  return (
    <form className="rounded-2xl bg-white p-6 shadow-soft">
      <h2 className="font-display text-3xl">Website Settings</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <input className="input" placeholder="Salon Name" defaultValue="Beautifly" />
        <input className="input" placeholder="Phone Number" />
        <input className="input" placeholder="Email" />
        <input className="input" placeholder="WhatsApp Number" />
        <input className="input md:col-span-2" placeholder="Address" />
        <textarea className="input min-h-28 md:col-span-2" placeholder="Working Hours" />
      </div>
      <button className="btn-primary mt-6">Save Settings</button>
    </form>
  );
}
