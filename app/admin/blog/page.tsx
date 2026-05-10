import { ImageUpload } from "@/components/admin/ImageUpload";
import { RichBlogEditor } from "@/components/admin/RichBlogEditor";

export default function AdminBlogPage() {
  return (
    <form className="rounded-2xl bg-white p-6 shadow-soft">
      <h2 className="font-display text-3xl">High-End Blog Editor</h2>
      <div className="mt-6 grid gap-5">
        <input className="input" name="title" placeholder="Blog Title" />
        <input className="input" name="slug" placeholder="SEO Slug" />
        <textarea className="input min-h-24" name="excerpt" placeholder="Short Excerpt" />
        <ImageUpload name="featured_image" />
        <RichBlogEditor />
        <div className="grid gap-5 md:grid-cols-2">
          <input className="input" name="seo_title" placeholder="SEO Title" />
          <input className="input" name="seo_description" placeholder="SEO Description" />
        </div>
        <select className="input" name="status">
          <option value="draft">Save as Draft</option>
          <option value="published">Publish</option>
          <option value="scheduled">Schedule</option>
        </select>
        <button className="btn-primary w-fit">Save Blog Post</button>
      </div>
    </form>
  );
}
