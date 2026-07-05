import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "15 Jalan Merlimau — Project Document Hub",
  description:
    "A single index of every design, engineering and systems document produced for the 15 Jalan Merlimau project — reviews, plans and technical specifications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
