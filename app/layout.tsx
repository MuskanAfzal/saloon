import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Beautifly Salon",
  description: "Premium salon, beauty clinic and appointment booking website."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
