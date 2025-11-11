"use client";

import { CompanyLogo } from "@/components/logo";
import { SaveMeal } from "@/components/screens/landing/save-meal";
import Link from "next/link";

export function Header() {
  return (
    <header className="fixed z-10 top-0 left-0 right-0 bg-primary-foreground p-2 shadow-md">
      <div className="max-w-7xl mx-5 md:mx-36 lg:mx-40 flex items-center justify-between">
        <Link href="/" className="flex gap-2">
          <CompanyLogo />
          <div className="flex">
            <div className="text-3xl font-bold text-secondary">Food</div>
            <div className="text-3xl font-bold text-primary">Wagen</div>
          </div>
        </Link>
        <SaveMeal />
      </div>
    </header>
  );
}
