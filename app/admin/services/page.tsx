import { ImageUpload } from "@/components/admin/ImageUpload";

export default function AdminServicesPage() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div className="rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="font-display text-3xl">Services</h2>
        <div className="mt-6 overflow-hidden rounded-xl border border-neutral-100">
          <table className="w-full text-left text-sm">
            <thead className="bg-cream text-xs uppercase tracking-[0.15em] text-neutral-500">
              <tr>
                <th className="p-4">Service</th>
                <th className="p-4">Price</th>
                <th className="p-4">Duration</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {["Luxury Hair Styling", "Bridal Makeup", "Hydrating Facial"].map((name, i) => (
                <tr key={name} className="border-t border-neutral-100">
                  <td className="p-4">{name}</td>
                  <td className="p-4">Rs {[4500, 35000, 6000][i]}</td>
                  <td className="p-4">{[60, 150, 75][i]} min</td>
                  <td className="p-4 text-copper">Active</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <form className="rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="font-display text-3xl">Add Service</h2>
        <div className="mt-6 grid gap-4">
          <input className="input" name="title" placeholder="Service Name" />
          <input className="input" name="price" placeholder="Price" type="number" />
          <input className="input" name="sale_price" placeholder="Discount Price" type="number" />
          <input className="input" name="duration_minutes" placeholder="Duration in minutes" type="number" />
          <textarea className="input min-h-28" name="description" placeholder="Description" />
          <ImageUpload />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="is_featured" /> Show as featured
          </label>
          <button className="btn-primary">Save Service</button>
        </div>
      </form>
    </div>
  );
}
