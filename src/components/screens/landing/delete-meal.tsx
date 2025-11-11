"use client";
import { Button } from "@/components/themed-ui/button";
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
import { MealI } from "@/interfaces/meal";
import { deleteMeal } from "@/services/meal.api";
import { DialogProps } from "@radix-ui/react-dialog";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

interface DeleteMealProps extends DialogProps {
  meal: MealI;
  hidden?: boolean;
}

export function DeleteMeal({
  meal,
  hidden = false,
  ...props
}: DeleteMealProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    try {
      setIsLoading(true);
      const res = await deleteMeal(meal.id);
      if (res.success) {
        toast.success("Meal deleted successfully");
        router.refresh();
      } else {
        toast.error("Error deleting meal");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Dialog {...props}>
      {hidden ? null : (
        <DialogTrigger asChild>
          <button className="px-2 md:px-5 font-semibold text-red-500">
            Delete
          </button>
        </DialogTrigger>
      )}

      <DialogContent className="p-8 text-center">
        <DialogHeader>
          <DialogTitle className="text-secondary text-lg font-bold">
            Delete Meal
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-600 mt-2">
            Are you sure you want to delete this meal? Actions cannot be
            reversed.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex justify-center gap-4 mt-6">
          <DialogClose asChild>
            <Button
              color="default"
              variant="bordered"
              className="px-6 text-base font-medium border-black text-black"
            >
              Cancel
            </Button>
          </DialogClose>
          <Button
            disabled={isLoading}
            isLoading={isLoading}
            onClick={handleDelete}
            type="submit"
            className="bg-linear-to-r from-[#FFBA26] to-[#FF9A0E] px-6 text-base font-semibold text-white shadow-[0_0_30px_10px_rgba(255,174,0,0.6)] hover:brightness-110"
          >
            Yes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
