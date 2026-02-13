import { FoodItem } from "../types";

export const fetchFoodItems = async (): Promise<FoodItem[]> => {
  try {
    const res = await fetch('https://api.jsonbin.io/v3/b/698184b543b1c97be96155bf');
    const data = await res.json();
    return data.record || [];
  } catch (error) {
    throw new Error("Failed to fetch food items");
  }
};
