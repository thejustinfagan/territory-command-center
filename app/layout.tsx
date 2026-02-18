import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Territory Command Center - Marketing Intelligence Platform",
  description: "Executive marketing intelligence dashboard showing supply/demand dynamics, market gaps, and strategic opportunities across territories.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-gray-900 text-white">
        {children}
      </body>
    </html>
  );
}