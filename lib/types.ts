export type Service = {
  id: string;
  title: string;
  slug: string;
  category_id?: string | null;
  short_description?: string | null;
  description?: string | null;
  price: number;
  sale_price?: number | null;
  duration_minutes: number;
  image_url?: string | null;
  gallery?: string[] | null;
  is_featured: boolean;
  is_active: boolean;
};

export type Offer = {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  image_url?: string | null;
  starts_at?: string | null;
  ends_at?: string | null;
  show_on_homepage: boolean;
  is_active: boolean;
};

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "rejected"
  | "no_show";
