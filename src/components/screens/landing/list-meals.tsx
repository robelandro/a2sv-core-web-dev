"use client";

import { useEffect, useMemo, useState } from "react";
import { MealI } from "@/interfaces/meal";
import { CardMeals } from "./card-meals";
import { Button } from "@/components/ui/button";
import { useBreakpoint } from "@/hooks/use-breakpoint";

type Cfg = { initial: number; step: number };

const CONFIG: Record<"lg" | "md" | "sm", Cfg> = {
  lg: { initial: 8, step: 4 },
  md: { initial: 6, step: 3 },
  sm: { initial: 4, step: 2 },
};

export const ListMeals = ({ mealsData }: { mealsData: MealI[] }) => {
  const bp = useBreakpoint();

  // Sort newest first by createdAt
  const sortedMeals = useMemo(() => {
    return [...mealsData].sort((a, b) => {
      const ta = new Date(a.createdAt).getTime();
      const tb = new Date(b.createdAt).getTime();
      return tb - ta;
    });
  }, [mealsData]);

  const { initial, step } = CONFIG[bp];

  const [visibleCount, setVisibleCount] = useState(initial);

  useEffect(() => {
    setVisibleCount((prev) => Math.max(prev, initial));
  }, [initial]);

  const visibleMeals = sortedMeals.slice(0, visibleCount);
  const canShowMore = visibleCount < sortedMeals.length;

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + step, sortedMeals.length));
  };

  return (
    <section className="flex flex-col max-w-7xl mx-5 my-10 md:mx-36 lg:mx-40 gap-6">
      <div className="text-3xl font-bold text-center mb-2 md:mb-5">
        Featured Meals
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-6">
        {visibleMeals.map((meal) => (
          <CardMeals key={meal.id} meal={meal} />
        ))}
      </div>

      {canShowMore && (
        <div className="flex justify-center mb-10">
          <Button
            onClick={handleShowMore}
            className="px-6 text-base font-semibold"
            variant="default"
          >
            Show more
          </Button>
        </div>
      )}
    </section>
  );
};
