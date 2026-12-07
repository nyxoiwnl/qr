import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menú Digital • Ekop Urban Sushi",
  description: "Experience Authentic Japanese Flavors • Seven Club, La Boyera, Caracas",
};

export default function MenuEkopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
