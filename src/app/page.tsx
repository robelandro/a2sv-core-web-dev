import { Footer } from "@/components/layouts/footer";
import { Header } from "@/components/layouts/headers";
import HeroSection from "@/components/screens/landing/hero-section";
import { ListMeals } from "@/components/screens/landing/list-meals";
import { MealI } from "@/interfaces/meal";
import { getMeals } from "@/services/meal.api";
import { Suspense } from "react";

export default async function LandingPage() {
  let mealsData: MealI[] = [];
  const res = await getMeals();
  if (!res.success) {
    mealsData = [];
  } else {
    mealsData = res.data.filter((meal) => meal.image && meal.name);
  }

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
