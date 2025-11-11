"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MealI } from "@/interfaces/meal";
import { EllipsisVertical } from "lucide-react";
import { SaveMeal } from "./save-meal";
import { DeleteMeal } from "./delete-meal";
import { useState } from "react";

export default function MealDropdownMenu({ meal }: { meal: MealI }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);

  return (
    <div>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <EllipsisVertical />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-40" align="end">
          <DropdownMenuItem onSelect={() => setShowSaveDialog(true)}>
            <button className="px-2 md:px-5 font-semibold">Edit</button>
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setShowDeleteDialog(true)}>
            <button className="px-2 md:px-5 font-semibold text-red-500">
              Delete
            </button>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DeleteMeal
        hidden
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        meal={meal}
      />
      <SaveMeal
        hidden
        open={showSaveDialog}
        onOpenChange={setShowSaveDialog}
        oldMeal={meal}
      />
    </div>
  );
}
