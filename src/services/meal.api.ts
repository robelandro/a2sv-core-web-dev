"use server";
import { API_URL } from "@/constants/env";
import { ActionResponse } from "@/interfaces/app";
import { defaultErrorHandler, handleResponse } from "./utils";
import { MealI } from "@/interfaces/meal";
import { MealSchemaT } from "@/validations/meal";

export const saveMeal = async (
  data: MealSchemaT
): Promise<ActionResponse<MealI>> => {
  try {
    const res = await fetch(`${API_URL}/Food`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await handleResponse(res);
  } catch (error) {
    return defaultErrorHandler(error);
  }
};

export const updateMeal = async (
  id: number | string,
  data: MealSchemaT
): Promise<ActionResponse<MealI>> => {
  try {
    const res = await fetch(`${API_URL}/Food/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await handleResponse(res);
  } catch (error) {
    return defaultErrorHandler(error);
  }
};

export const getMeals = async (
  name?: string
): Promise<ActionResponse<MealI[]>> => {
  try {
    const res = await fetch(`${API_URL}/Food${name ? `?name=${name}` : ""}`, {
      method: "GET",
      next: { revalidate: 0 },
    });
    return await handleResponse(res);
  } catch (error) {
    return defaultErrorHandler(error);
  }
};

export const deleteMeal = async (id: number | string) => {
  try {
    const res = await fetch(`${API_URL}/Food/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      return { success: true };
    } else {
      return { success: false, message: "Failed to delete meal" };
    }
  } catch (error) {
    return defaultErrorHandler(error);
  }
};
