import { ImageUpload } from "@/components/admin/ImageUpload";

export default function AdminGalleryPage() {
  return (
    <form className="rounded-2xl bg-white p-6 shadow-soft">
      <h2 className="font-display text-3xl">Gallery Management</h2>
      <p className="mt-3 text-neutral-600">Upload before/after images, portfolio work, bridal looks and salon ambience photos.</p>
      <div className="mt-6 grid gap-5">
        <input className="input" placeholder="Image Title" />
        <select className="input">
          <option>Hair Styling</option>
          <option>Makeup</option>
          <option>Skincare</option>
          <option>Bridal</option>
        </select>
        <ImageUpload />
        <button className="btn-primary w-fit">Add To Gallery</button>
      </div>
    </form>
  );
}
