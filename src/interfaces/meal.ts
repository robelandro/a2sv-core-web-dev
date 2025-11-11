export interface MealI {
  id: string;
  createdAt: string;
  name: string;
  image: string;
  rating: number;
  price: number;
  restaurant?: RestaurantI;
}

export interface RestaurantI {
  name: string;
  logo: string;
  isOpen: boolean;
}
