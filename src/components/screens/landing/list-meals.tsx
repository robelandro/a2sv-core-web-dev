"use client";

import { useEffect, useMemo, useState } from "react";
import { MealI } from "@/interfaces/meal";
import { CardMeals } from "./card-meals";
import { Button } from "@/components/ui/button";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { useSearchParams } from "next/navigation";
import { getMeals } from "@/services/meal.api";

type Cfg = { initial: number; step: number };

const CONFIG: Record<"lg" | "md" | "sm", Cfg> = {
  lg: { initial: 8, step: 4 },
  md: { initial: 6, step: 3 },
  sm: { initial: 4, step: 2 },
};

export const ListMeals = ({ mealsData }: { mealsData: MealI[] }) => {
  const searchParams = useSearchParams();
  const query = searchParams.get("query")?.toLowerCase() || "";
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

  const [loading, setLoading] = useState(false);
  const [filteredMeals, setFilteredMeals] = useState<MealI[] | null>(null);

  useEffect(() => {
    setVisibleCount((prev) => Math.max(prev, initial));
  }, [initial]);

  const handleShowMore = () => {
    setVisibleCount((prev) =>
      Math.min(prev + step, (filteredMeals ?? sortedMeals).length)
    );
  };

  useEffect(() => {
    const fetchData = async () => {
      if (query.length === 0) {
        setFilteredMeals(null);
        return;
      }

      setLoading(true);
      try {
        const res = await getMeals(query);
        if (res.success && res.data) {
          setFilteredMeals(res.data);
        } else {
          setFilteredMeals([]);
        }
      } catch (err) {
        console.error(err);
        setFilteredMeals([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [query]);

  const mealsToShow = filteredMeals ?? sortedMeals;
  const visibleMeals = mealsToShow.slice(0, visibleCount);
  const canShowMore = visibleCount < mealsToShow.length;

  return (
    <section
      id="list-meals"
      className="flex flex-col max-w-7xl mx-5 my-10 md:mx-36 lg:mx-40 gap-6"
    >
      <div className="text-3xl font-bold text-center mb-2 md:mb-5">
        Featured Meals
      </div>

      {loading ? (
        <div className="text-center text-gray-500 text-lg">
          Loading meals...
        </div>
      ) : mealsToShow.length === 0 ? (
        <div className="flex gap-2 items-center justify-center text-center text-gray-500 text-lg">
          No meals found
          {query && (
            <div>
              for <span className="font-semibold text-secondary">{query}</span>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-6">
            {visibleMeals.map((meal) => (
              <CardMeals key={meal.id} meal={meal} />
            ))}
          </div>

          {canShowMore && (
            <div className="flex justify-center mb-10">
              <Button
                id="food-show-more"
                onClick={handleShowMore}
                className="px-6 text-base font-semibold"
                variant="default"
              >
                Show more
              </Button>
            </div>
          )}
        </>
      )}
    </section>
  );
};
