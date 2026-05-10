import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";

const schema = z.object({
  customer_name: z.string().min(2),
  customer_phone: z.string().min(5),
  customer_email: z.string().email().optional().or(z.literal("")),
  service_id: z.string().min(1),
  appointment_date: z.string().min(1),
  appointment_time: z.string().min(1),
  notes: z.string().optional()
});

export async function POST(req: Request) {
  try {
    const body = schema.parse(await req.json());
    const supabase = createAdminClient();

    const { error } = await supabase.from("appointments").insert({
      ...body,
      status: "pending"
    });

    if (error) throw error;

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ ok: false, error: "Invalid booking request" }, { status: 400 });
  }
}
