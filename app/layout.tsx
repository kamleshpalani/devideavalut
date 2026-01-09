import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevIdea Vault - Turn Ideas Into Projects",
  description:
    "Capture, organize, and evolve your development ideas into real projects",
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
