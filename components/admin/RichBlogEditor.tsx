"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";

export function RichBlogEditor({ name = "content" }: { name?: string }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      Link.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: "Write your blog content here..." })
    ],
    content: "<p></p>",
    immediatelyRender: false
  });

  function addImage() {
    const url = window.prompt("Paste image URL");
    if (url) editor?.chain().focus().setImage({ src: url }).run();
  }

  return (
    <div className="rounded-xl border border-neutral-200">
      <input type="hidden" name={name} value={editor?.getHTML() || ""} readOnly />
      <div className="flex flex-wrap gap-2 border-b border-neutral-200 p-3">
        <button type="button" className="rounded bg-cream px-3 py-2 text-xs" onClick={() => editor?.chain().focus().toggleBold().run()}>Bold</button>
        <button type="button" className="rounded bg-cream px-3 py-2 text-xs" onClick={() => editor?.chain().focus().toggleItalic().run()}>Italic</button>
        <button type="button" className="rounded bg-cream px-3 py-2 text-xs" onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}>H2</button>
        <button type="button" className="rounded bg-cream px-3 py-2 text-xs" onClick={() => editor?.chain().focus().toggleBulletList().run()}>List</button>
        <button type="button" className="rounded bg-cream px-3 py-2 text-xs" onClick={addImage}>Image</button>
      </div>
      <EditorContent editor={editor} className="prose-salon min-h-80 p-5 outline-none" />
    </div>
  );
}
