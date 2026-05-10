import { createAdminClient } from "@/lib/supabase/admin";
import { sampleOffers, sampleServices } from "@/lib/sample-data";

export async function getServices() {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data?.length ? data : sampleServices;
  } catch {
    return sampleServices;
  }
}

export async function getFeaturedServices() {
  const services = await getServices();
  return services.filter((service: any) => service.is_featured).slice(0, 6);
}

export async function getHomepageOffers() {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("offers")
      .select("*")
      .eq("is_active", true)
      .eq("show_on_homepage", true)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data?.length ? data : sampleOffers;
  } catch {
    return sampleOffers;
  }
}
