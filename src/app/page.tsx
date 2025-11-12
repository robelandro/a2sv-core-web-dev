import { Footer } from "@/components/layouts/footer";
import { Header } from "@/components/layouts/headers";
import HeroSection from "@/components/screens/landing/hero-section";
import { ListMeals } from "@/components/screens/landing/list-meals";
import { getMeals } from "@/services/meal.api";
import { Suspense } from "react";

export default async function LandingPage() {
  const res = await getMeals();
  if (!res.success) {
    throw new Error("Failed to fetch meals data");
  }
  console.log(res);

  const mealsData = res.data.filter((meal) => meal.image && meal.name);
  console.log(mealsData);
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <div className="flex-1">
        <HeroSection />
        <Suspense fallback={<div>Loading meals...</div>}>
          <ListMeals mealsData={mealsData} />
        </Suspense>
      </div>

      <Footer />
    </div>
  );
}
