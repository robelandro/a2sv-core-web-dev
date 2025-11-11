import type React from "react";
import type { Metadata } from "next";
import "./globals.css";
import { Source_Code_Pro } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Toaster } from "@/components/ui/sonner";

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "700"], // choose weights you need
  variable: "--font-source-code-pro",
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
      <body className={`${sourceCodePro.className} antialiased`}>
        <main>
          <Toaster position="top-right" />
          <NuqsAdapter>{children}</NuqsAdapter>
        </main>
      </body>
    </html>
  );
}
