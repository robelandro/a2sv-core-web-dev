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
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

interface SaveMealProps {
  oldMeal?: MealI;
  hidden?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function SaveMeal({
  oldMeal,
  hidden = false,
  open,
  onOpenChange,
}: SaveMealProps) {
  const [openModal, setOpenModal] = useState(false);

  const router = useRouter();
  const form = useForm<MealSchemaT>({
    resolver: zodResolver(mealSchema),
    defaultValues: {
      name: oldMeal?.name || "",
      rating: oldMeal?.rating || 1,
      price: oldMeal?.price || 1,
      image: oldMeal?.image || "",
      restaurant: oldMeal?.restaurant
        ? {
            isOpen: oldMeal?.restaurant.isOpen || true,
            logo: oldMeal?.restaurant.logo,
            name: oldMeal?.restaurant.name,
          }
        : {
            name: "",
            logo: "",
            isOpen: true,
          },
    },
  });

  // Sync internal state with external `open` prop
  useEffect(() => {
    if (open !== undefined) {
      setOpenModal(open);
    }
  }, [open]);

  // Notify parent when modal state changes
  const handleOpenChange = (newOpen: boolean) => {
    setOpenModal(newOpen);
    onOpenChange?.(newOpen);
  };

  async function onSubmit(data: MealSchemaT) {
    try {
      console.log("data", data);
      let res = null;
      if (oldMeal) {
        res = await updateMeal(oldMeal.id, data);
      } else {
        res = await saveMeal(data);
      }
      console.log("first", res);
      if (res?.success) {
        handleOpenChange(false);
        toast.success(`Meal ${oldMeal ? "updated" : "added"} successfully!`);
        form.reset();
        router.refresh();
      } else {
        toast.error(
          res?.data.message || "An error occurred. Please try again."
        );
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred. Please try again.");
    }
  }

  return (
    <Dialog open={openModal} onOpenChange={handleOpenChange}>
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

        <DialogContent className="p-5 md:p-8 max-h-[90vh] overflow-y-auto rounded-xl">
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
                errorMessage={form.formState.errors.name?.message}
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
                {...form.register("rating", { valueAsNumber: true })}
                errorMessage={form.formState.errors.rating?.message}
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
                {...form.register("price", { valueAsNumber: true })}
                errorMessage={form.formState.errors.price?.message}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="food-image">Food Image URL</Label>
              <Input
                id="food-image"
                placeholder="https://..."
                variant="flat"
                {...form.register("image")}
                errorMessage={form.formState.errors.image?.message}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="restaurant-name">Restaurant Name</Label>
              <Input
                id="restaurant-name"
                placeholder="e.g. Burger Palace"
                variant="flat"
                {...form.register("restaurant.name")}
                errorMessage={form.formState.errors.restaurant?.name?.message}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="restaurant-logo">Restaurant Logo URL</Label>
              <Input
                id="restaurant-logo"
                placeholder="https://..."
                variant="flat"
                {...form.register("restaurant.logo")}
                errorMessage={form.formState.errors.restaurant?.logo?.message}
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
              {form.formState.errors.restaurant?.isOpen && (
                <p className="text-destructive text-sm mt-1">
                  {form.formState.errors.restaurant?.isOpen?.message}
                </p>
              )}
            </div>
          </div>

          <DialogFooter className="grid grid-cols-2 gap-4 mt-6">
            <Button
              onClick={() => {
                form.handleSubmit(onSubmit)();
              }}
              disabled={form.formState.isSubmitting}
              isLoading={form.formState.isSubmitting}
              type="submit"
              className="bg-linear-to-r from-[#FFBA26] to-[#FF9A0E] px-10 text-base font-semibold shadow-[0_20_30px_10px_rgba(255,174,0,0.6)]"
            >
              {oldMeal ? "Save" : "Add"}
            </Button>
            <DialogClose asChild>
              <Button color="default" variant="bordered">
                Cancel
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
