import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NARA AI",
  description: "Your personal AI assistant",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#080d18",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
