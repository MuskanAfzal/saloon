import { ImageUpload } from "@/components/admin/ImageUpload";

export default function AdminStaffPage() {
  return (
    <form className="rounded-2xl bg-white p-6 shadow-soft">
      <h2 className="font-display text-3xl">Staff / Experts</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <input className="input" placeholder="Staff Name" />
        <input className="input" placeholder="Role e.g. Hair Stylist" />
        <input className="input" placeholder="Specialties e.g. Hair, Makeup" />
        <input className="input" placeholder="Working Hours e.g. 10 AM - 7 PM" />
        <textarea className="input min-h-28 md:col-span-2" placeholder="Bio" />
        <ImageUpload name="photo_url" />
      </div>
      <button className="btn-primary mt-6">Save Staff</button>
    </form>
  );
}
