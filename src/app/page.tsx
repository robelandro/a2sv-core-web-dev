import { Footer } from "@/components/layouts/footer";
import { Header } from "@/components/layouts/headers";
import HeroSection from "@/components/screens/landing/hero-section";
import { ListMeals } from "@/components/screens/landing/list-meals";
import { getMeals } from "@/services/meal.api";

export default async function LandingPage() {
  const res = await getMeals();
  console.log(res);
  if (!res.success) {
    throw new Error("Failed to fetch meals data");
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <ListMeals mealsData={res.data} />
      </main>

      <Footer />
    </div>
  );
}
