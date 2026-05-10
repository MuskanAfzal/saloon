"use client";

import { useState } from "react";

export function ImageUpload({ name = "image_url", defaultValue = "" }: { name?: string; defaultValue?: string }) {
  const [url, setUrl] = useState(defaultValue);
  const [loading, setLoading] = useState(false);

  async function upload(file: File) {
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    setLoading(false);

    if (data.url) setUrl(data.url);
    else alert("Upload failed");
  }

  return (
    <div>
      <input type="hidden" name={name} value={url} />
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="input"
        onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
      />
      {loading && <p className="mt-2 text-sm text-copper">Uploading...</p>}
      {url && (
        <div className="mt-3 overflow-hidden rounded-xl border border-neutral-200">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="Uploaded image" className="h-40 w-full object-cover" />
        </div>
      )}
    </div>
  );
}
