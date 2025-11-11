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
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface DeleteMealProps {
  meal: MealI;
  hidden?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function DeleteMeal({
  meal,
  hidden = false,
  open,
  onOpenChange,
}: DeleteMealProps) {
  const [openModal, setOpenModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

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

  const handleDelete = async () => {
    try {
      setIsLoading(true);
      const res = await deleteMeal(meal.id);
      if (res.success) {
        handleOpenChange(false);
        toast.success("Meal deleted successfully");
        router.refresh();
      } else {
        toast.error("Error deleting meal");
      }
    } catch (error) {
      console.error(error);
      toast.error("Unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={openModal} onOpenChange={handleOpenChange}>
      {!hidden && (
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
        <DialogFooter className="grid grid-cols-2 gap-4 mt-6">
          <Button
            disabled={isLoading}
            isLoading={isLoading}
            onClick={handleDelete}
            type="submit"
            className="bg-linear-to-r from-[#FFBA26] to-[#FF9A0E] text-base font-semibold text-white py-3 shadow-[0_0_30px_10px_rgba(255,174,0,0.6)] hover:brightness-110"
          >
            Yes
          </Button>
          <DialogClose asChild>
            <Button
              color="default"
              variant="bordered"
              className="text-base font-medium border-black text-black py-3"
            >
              Cancel
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
