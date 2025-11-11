import type React from "react";
import type { Metadata } from "next";
import "./globals.css";
import { Roboto } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "FoodWagen - Manage Your Food Items",
  description:
    "A modern platform to manage food items and restaurants. Search, add, edit, and delete food items with ease.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${roboto.className} antialiased`}>
        <main>
          <Toaster offset={{ top: 50 }} position="top-right" />
          {children}
        </main>
      </body>
    </html>
  );
}
