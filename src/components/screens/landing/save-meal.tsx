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
import { mealSchema, MealSchemaT } from "@/validations/meal";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export function SaveMeal({ oldMeal }: { oldMeal?: MealI }) {
  const form = useForm<MealSchemaT>({
    resolver: zodResolver(mealSchema),
    defaultValues: {
      name: oldMeal?.name || "",
      avatar: oldMeal?.avatar || "",
      rating: oldMeal?.rating.toString() || "",
      open: true,
      logo: oldMeal?.logo || "",
      createdAt: new Date().toISOString(),
    },
  });

  function onSubmit(data: MealSchemaT) {}

  return (
    <Dialog>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <DialogTrigger asChild>
          <Button
            size="md"
            variant="flat"
            color="secondary"
            className="bg-linear-to-r from-[#FFBA26] to-[#FF9A0E] px-10 text-base font-semibold shadow-[0_20_30px_10px_rgba(255,174,0,0.6)]"
          >
            {oldMeal ? "Edit Meal" : "Add Meal"}
          </Button>
        </DialogTrigger>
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
              <Label htmlFor="food-image">Food Image URL</Label>
              <Input
                id="food-image"
                placeholder="https://..."
                variant="flat"
                {...form.register("avatar")}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="restaurant-name">Restaurant Name</Label>
              <Input
                id="restaurant-name"
                placeholder="e.g. Burger Palace"
                variant="flat"
                {...form.register("logo")}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="restaurant-logo">Restaurant Logo URL</Label>
              <Input
                id="restaurant-logo"
                placeholder="https://..."
                variant="flat"
                {...form.register("logo")}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="restaurant-status">Restaurant Status</Label>
              <Select {...form.register("open")}>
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
