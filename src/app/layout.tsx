import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Haesehong — AI/ML Researcher",
  description:
    "Research portfolio of Haesehong — exploring the frontiers of artificial intelligence and machine learning.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="noise">{children}</body>
    </html>
  );
}
