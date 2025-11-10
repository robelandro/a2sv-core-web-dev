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
import { Delete } from "lucide-react";

export function DeleteMeal({ oldMeal }: { oldMeal: MealI }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          size="md"
          variant="flat"
          color="secondary"
          className="bg-linear-to-r from-[#FFBA26] to-[#FF9A0E] text-base font-semibold shadow-[0_0_30px_10px_rgba(255,174,0,0.6)]"
        >
          <Delete />
        </Button>
      </DialogTrigger>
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
