/**
 * @jest-environment jsdom
 */
import React from "react";
import "@testing-library/jest-dom";
import {
  render,
  screen,
  waitFor,
  fireEvent,
  act,
} from "@testing-library/react";
import { ListMeals } from "./list-meals";
import { getMeals } from "@/services/meal.api";
import type { MealI } from "@/interfaces/meal";

// ---- Mock Services ----
jest.mock("@/services/meal.api", () => ({
  getMeals: jest.fn(),
}));

// ---- Mock next/navigation with typed ES module ----
import * as nextNavigation from "next/navigation";

jest.mock("next/navigation", () => ({
  useSearchParams: jest.fn(() => ({
    get: (_key: string) => null,
  })),
  useRouter: jest.fn(() => ({
    push: jest.fn(),
    refresh: jest.fn(),
    back: jest.fn(),
    replace: jest.fn(),
  })),
}));

// ---- Mock breakpoint hook ----
jest.mock("@/hooks/use-breakpoint", () => ({
  useBreakpoint: jest.fn(() => "lg"),
}));

// ---- Mock CardMeals component ----
jest.mock("./card-meals", () => ({
  CardMeals: ({ meal }: { meal: MealI }) => (
    <div data-testid={`meal-${meal.id}`}>{meal.name}</div>
  ),
}));

describe("ListMeals component", () => {
  const mockMeals: MealI[] = [
    {
      id: "1",
      name: "Pizza",
      createdAt: "2024-05-10",
      image: "/pizza.png",
      rating: 4.5,
      price: 10,
      restaurant: { name: "Italiano", logo: "/logo.png", isOpen: true },
    },
    {
      id: "2",
      name: "Burger",
      createdAt: "2024-05-11",
      image: "/burger.png",
      rating: 4.2,
      price: 8,
      restaurant: { name: "Burger King", logo: "/logo2.png", isOpen: false },
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    // Reset to default mock
    (nextNavigation.useSearchParams as jest.Mock).mockReturnValue({
      get: (_key: string) => null,
    });
  });

  it("renders meals from props correctly", async () => {
    await act(async () => {
      render(<ListMeals mealsData={mockMeals} />);
    });

    expect(screen.getByText(/Featured Meals/i)).toBeInTheDocument();
    expect(screen.getByTestId("meal-1")).toHaveTextContent("Pizza");
    expect(screen.getByTestId("meal-2")).toHaveTextContent("Burger");
  });

  it("fetches and updates meals when query exists", async () => {
    // Override useSearchParams mock for this test
    (nextNavigation.useSearchParams as jest.Mock).mockReturnValue({
      get: (_key: string) => "pizza",
    });

    const mockSearchResult = [
      {
        id: "3",
        name: "Pizza Special",
        createdAt: "2024-05-12",
        image: "/pizza-special.png",
        rating: 4.9,
        price: 12,
        restaurant: { name: "Italiano", logo: "/logo.png", isOpen: true },
      },
    ];

    (getMeals as jest.Mock).mockResolvedValueOnce({
      success: true,
      data: mockSearchResult,
    });

    await act(async () => {
      render(<ListMeals mealsData={mockMeals} />);
    });

    // Wait for the API call to complete and state to update
    await waitFor(() => {
      expect(screen.getByTestId("meal-3")).toHaveTextContent("Pizza Special");
    });

    // Verify the original meals are not shown
    expect(screen.queryByTestId("meal-1")).not.toBeInTheDocument();
    expect(screen.queryByTestId("meal-2")).not.toBeInTheDocument();
  });

  it("handles failed API fetch gracefully", async () => {
    (nextNavigation.useSearchParams as jest.Mock).mockReturnValue({
      get: (_key: string) => "pizza",
    });

    (getMeals as jest.Mock).mockRejectedValueOnce(new Error("API failed"));

    await act(async () => {
      render(<ListMeals mealsData={mockMeals} />);
    });

    // Wait for the error state
    await waitFor(() => {
      expect(screen.getByText(/No meals found/i)).toBeInTheDocument();
    });

    expect(screen.getByText(/pizza/i)).toBeInTheDocument();
  });

  it("handles API response without success property", async () => {
    (nextNavigation.useSearchParams as jest.Mock).mockReturnValue({
      get: (_key: string) => "pizza",
    });

    // Simulate API response that doesn't have the expected structure
    (getMeals as jest.Mock).mockResolvedValueOnce({
      // No 'success' property
      data: null,
    });

    await act(async () => {
      render(<ListMeals mealsData={mockMeals} />);
    });

    await waitFor(() => {
      expect(screen.getByText(/No meals found/i)).toBeInTheDocument();
    });
  });

  it("shows more meals when clicking 'Show more'", async () => {
    const manyMeals = Array(12)
      .fill(null)
      .map((_, i) => ({
        ...mockMeals[0],
        id: String(i + 1),
        name: `Meal ${i + 1}`,
      }));

    await act(async () => {
      render(<ListMeals mealsData={manyMeals} />);
    });

    // Use getAllByTestId which only matches meal elements, not text
    const initialMeals = screen.getAllByTestId(/^meal-/);
    expect(initialMeals).toHaveLength(8); // initial visible for lg breakpoint

    const button = screen.getByRole("button", { name: /Show more/i });

    await act(async () => {
      fireEvent.click(button);
    });

    // After clicking, should show 12 meals (8 + 4 step)
    await waitFor(() => {
      const updatedMeals = screen.getAllByTestId(/^meal-/);
      expect(updatedMeals).toHaveLength(12);
    });
  });

  it("does not show 'Show more' button when all meals are visible", async () => {
    const fewMeals = mockMeals.slice(0, 2); // Only 2 meals

    await act(async () => {
      render(<ListMeals mealsData={fewMeals} />);
    });

    expect(
      screen.queryByRole("button", { name: /Show more/i })
    ).not.toBeInTheDocument();
  });

  it("sorts meals by createdAt date (newest first)", async () => {
    const mealsWithDifferentDates = [
      {
        ...mockMeals[0],
        id: "old",
        name: "Old Meal",
        createdAt: "2024-01-01",
      },
      {
        ...mockMeals[0],
        id: "new",
        name: "New Meal",
        createdAt: "2024-12-01",
      },
      {
        ...mockMeals[0],
        id: "middle",
        name: "Middle Meal",
        createdAt: "2024-06-01",
      },
    ];

    await act(async () => {
      render(<ListMeals mealsData={mealsWithDifferentDates} />);
    });

    const mealElements = screen.getAllByTestId(/^meal-/);

    // The newest meal should be first
    expect(mealElements[0]).toHaveTextContent("New Meal");
    expect(mealElements[1]).toHaveTextContent("Middle Meal");
    expect(mealElements[2]).toHaveTextContent("Old Meal");
  });
});
