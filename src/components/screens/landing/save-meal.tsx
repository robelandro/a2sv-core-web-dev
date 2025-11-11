"use client";
import { Button } from "@/components/themed-ui/button";
import { Input } from "@/components/themed-ui/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MealI } from "@/interfaces/meal";
import { saveMeal, updateMeal } from "@/services/meal.api";
import { mealSchema, MealSchemaT } from "@/validations/meal";
import { zodResolver } from "@hookform/resolvers/zod";
import { DialogProps } from "@radix-ui/react-dialog";
import { Controller, useForm } from "react-hook-form";

interface SaveMealProps extends DialogProps {
  oldMeal?: MealI;
  hidden?: boolean;
}

export function SaveMeal({ oldMeal, hidden = false, ...props }: SaveMealProps) {
  const form = useForm<MealSchemaT>({
    resolver: zodResolver(mealSchema),
    defaultValues: {
      name: oldMeal?.name || "",
      rating: oldMeal?.rating || 1,
      price: oldMeal?.price || "",
      image: oldMeal?.image || "",
      restaurant: oldMeal?.restaurant || {
        name: "",
        logo: "",
        isOpen: true,
      },
    },
  });

  async function onSubmit(data: MealSchemaT) {
    try {
      if (oldMeal) {
        await updateMeal(oldMeal.id, data);
      } else {
        await saveMeal(data);
      }
    } finally {
      form.reset();
    }
  }

  return (
    <Dialog {...props}>
      <form>
        {hidden ? null : (
          <DialogTrigger asChild>
            {oldMeal ? (
              <button className="px-2 md:px-5 font-semibold">Edit</button>
            ) : (
              <Button
                size="md"
                variant="flat"
                color="secondary"
                className="bg-linear-to-r from-[#FFBA26] to-[#FF9A0E] px-2 md:px-5 text-base font-semibold shadow-[0_20_30px_10px_rgba(255,174,0,0.6)]"
              >
                Add Meal
              </Button>
            )}
          </DialogTrigger>
        )}

        <DialogContent className="p-10">
          <DialogHeader>
            <DialogTitle className="text-secondary text-center text-lg font-bold">
              Add Meal
            </DialogTitle>
            <DialogDescription>
              Fill in the details below to add a new meal.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="food-name">Food Name</Label>
              <Input
                id="food-name"
                placeholder="e.g. Cheeseburger"
                required
                variant="flat"
                {...form.register("name")}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="food-rating">Food Rating</Label>
              <Input
                id="food-rating"
                type="number"
                min="1"
                max="5"
                placeholder="1-5"
                variant="flat"
                {...form.register("rating")}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="food-pricing">Food Pricing</Label>
              <Input
                startContent="$"
                id="food-pricing"
                type="number"
                min="1"
                placeholder="e.g. 1000"
                variant="flat"
                {...form.register("price")}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="food-image">Food Image URL</Label>
              <Input
                id="food-image"
                placeholder="https://..."
                variant="flat"
                {...form.register("image")}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="restaurant-name">Restaurant Name</Label>
              <Input
                id="restaurant-name"
                placeholder="e.g. Burger Palace"
                variant="flat"
                {...form.register("restaurant.name")}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="restaurant-logo">Restaurant Logo URL</Label>
              <Input
                id="restaurant-logo"
                placeholder="https://..."
                variant="flat"
                {...form.register("restaurant.logo")}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="restaurant-status">Restaurant Status</Label>
              <Controller
                control={form.control}
                name="restaurant.isOpen"
                render={({ field }) => (
                  <Select
                    value={field.value ? "open" : "closed"}
                    onValueChange={(value) => field.onChange(value === "open")}
                    defaultValue={field.value ? "open" : "closed"}
                    name={field.name}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Status</SelectLabel>
                        <SelectItem value="open">Open</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button
                disabled={form.formState.isSubmitting}
                isLoading={form.formState.isSubmitting}
                color="default"
                variant="bordered"
              >
                Cancel
              </Button>
            </DialogClose>
            <Button
              onClick={() => {
                form.handleSubmit(onSubmit)();
              }}
              disabled={form.formState.isSubmitting}
              isLoading={form.formState.isSubmitting}
              type="submit"
              className="bg-linear-to-r from-[#FFBA26] to-[#FF9A0E] px-10 text-base font-semibold shadow-[0_20_30px_10px_rgba(255,174,0,0.6)]"
            >
              Add
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
