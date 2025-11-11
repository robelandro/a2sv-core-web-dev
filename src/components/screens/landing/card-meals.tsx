import { Badge } from "@/components/ui/badge";
import { MealI } from "@/interfaces/meal";
import Image from "next/image";
import MealDropdownMenu from "./meal-dropdown";
import { cn } from "@/lib/utils";
import { Star, Tag } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export const CardMeals = ({ meal }: { meal: MealI }) => {
  const isClosed = !meal.restaurant?.isOpen;
  return (
    <div className="flex flex-col gap-2">
      <div className="relative w-full">
        {/* Price Tags */}
        {meal.price && (
          <div className="absolute top-3 left-3">
            <Badge className="flex gap-2 bg-secondary text-white text-lg rounded-lg">
              <Tag className="mr-1 fill-current w-5 h-5" />
              <p className="font-semibold">${meal.price}</p>
            </Badge>
          </div>
        )}

        <Image
          src={meal.image || "/placeholder-meal.webp"}
          alt={meal.name || "Meal Image"}
          width={400}
          height={300}
          className="w-full h-[200px] object-cover rounded-lg"
        />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between gap-2">
          <div className="flex gap-2">
            <div className="w-10 h-10 overflow-hidden">
              {meal.restaurant?.name ? (
                <Tooltip>
                  <TooltipTrigger>
                    <Image
                      src={meal.restaurant?.logo || "/logo.svg"}
                      alt={meal.restaurant?.name || "Restaurant Logo"}
                      width={400}
                      height={300}
                      className="object-cover rounded-lg transition duration-300 hover:scale-110"
                    />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{meal.restaurant?.name}</p>
                  </TooltipContent>
                </Tooltip>
              ) : (
                <Image
                  src={meal.restaurant?.logo || "/logo.svg"}
                  alt={meal.restaurant?.name || "Restaurant Logo"}
                  width={400}
                  height={300}
                  className="object-cover rounded-lg transition duration-300 hover:scale-110"
                />
              )}
            </div>

            <div className="flex flex-col">
              <div className="font-semibold text-sm">{meal.name}</div>
              <div className="flex items-center gap-1 text-primary">
                <Star
                  className="w-4 h-4 fill-current"
                  style={{
                    color: meal.rating > 1 ? "currentColor" : "transparent",
                  }}
                />
                {meal.rating}
              </div>
            </div>
          </div>

          <MealDropdownMenu meal={meal} />
        </div>

        <Badge
          className={cn(
            "w-fit px-3 py-1 rounded-full",
            !isClosed
              ? "bg-green-100 text-green-600"
              : "bg-secondary/10 text-secondary"
          )}
        >
          <p className="font-semibold">{isClosed ? "Closed" : "Open"}</p>
        </Badge>
      </div>
    </div>
  );
};
