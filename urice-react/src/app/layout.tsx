import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "URICE | Premium Web Design Agency",
  description: "We create landing pages, websites, web apps, and e-commerce stores with conversion-focused UX/UI design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAFAF8] text-[#303330]">
        {children}
      </body>
    </html>
  );
}