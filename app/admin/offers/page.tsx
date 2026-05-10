import { ImageUpload } from "@/components/admin/ImageUpload";

export default function AdminOffersPage() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
      <div className="rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="font-display text-3xl">Special Offers</h2>
        <p className="mt-4 text-neutral-600">Create homepage banners, seasonal deals, percentage discounts, fixed discounts and coupon-style promotions.</p>
      </div>

      <form className="rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="font-display text-3xl">Add Offer</h2>
        <div className="mt-6 grid gap-4">
          <input className="input" placeholder="Offer Title" />
          <textarea className="input min-h-24" placeholder="Offer Description" />
          <select className="input">
            <option value="percentage">Percentage Discount</option>
            <option value="fixed">Fixed Amount Discount</option>
          </select>
          <input className="input" placeholder="Discount Value" type="number" />
          <div className="grid gap-4 md:grid-cols-2">
            <input className="input" type="date" />
            <input className="input" type="date" />
          </div>
          <ImageUpload />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" /> Show on homepage
          </label>
          <button className="btn-primary">Save Offer</button>
        </div>
      </form>
    </div>
  );
}
