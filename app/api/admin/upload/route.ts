import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import sharp from "sharp";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const BUCKET = process.env.NEXT_PUBLIC_STORAGE_BUCKET || "salon-media";

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const file = form.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "File is too large. Max 10MB." }, { status: 400 });
    }

    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      return NextResponse.json({ error: "Only PNG, JPG and WEBP images are allowed." }, { status: 400 });
    }

    const input = Buffer.from(await file.arrayBuffer());
    const output = await sharp(input)
      .rotate()
      .resize({ width: 1800, withoutEnlargement: true })
      .webp({ quality: 86 })
      .toBuffer();

    const objectPath = `uploads/${new Date().getFullYear()}/${randomUUID()}.webp`;
    const supabase = createAdminClient();

    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(objectPath, output, {
        contentType: "image/webp",
        upsert: true,
        cacheControl: "31536000"
      });

    if (error) throw error;

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(objectPath);

    return NextResponse.json({ url: data.publicUrl });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Upload failed" }, { status: 500 });
  }
}
