"use client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MealI } from "@/interfaces/meal";
import {
  ChevronRightIcon,
  MoreVerticalIcon,
  StarIcon,
  TagIcon,
} from "lucide-react";
import Image from "next/image";

export const ListMeals = ({ mealsData }: { mealsData: MealI[] }) => {
  return <section className="flex flex-col"></section>;
};
