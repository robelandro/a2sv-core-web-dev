/**
 * @file HeroSection.test.tsx
 */
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import HeroSection from "@/components/screens/landing/hero-section";
import { useRouter } from "next/navigation";

// Mock Next.js useRouter
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

describe("HeroSection Component", () => {
  const pushMock = jest.fn();

  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({ push: pushMock });
    pushMock.mockClear();
  });

  it("renders correctly with title and placeholder", () => {
    render(<HeroSection />);

    expect(screen.getByText(/Are you starving/i)).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/What do you like to eat today\?/i)
    ).toBeInTheDocument();

    const button = screen.getByRole("button", { name: /Find Meal/i });
    expect(button).toBeInTheDocument();
  });

  it("updates search input and triggers router.push on button click", () => {
    render(<HeroSection />);

    const input = screen.getByPlaceholderText(
      /What do you like to eat today\?/i
    );
    const button = screen.getByRole("button", { name: /Find Meal/i });

    fireEvent.change(input, { target: { value: "pizza" } });
    fireEvent.click(button);

    expect(pushMock).toHaveBeenCalledWith("?query=pizza#list-meals");
  });

  it("triggers router.push on Enter key press", () => {
    render(<HeroSection />);

    const input = screen.getByPlaceholderText(
      /What do you like to eat today\?/i
    );

    fireEvent.change(input, { target: { value: "burger" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(pushMock).toHaveBeenCalledWith("?query=burger#list-meals");
  });
});
