import {type HabitEntry } from "../types/HabitTypes";
import { CATEGORIES } from "./constants";

export const getCategoryCounts = (habits: HabitEntry[]) => {
  return CATEGORIES.map(cat => ({
    name: cat,
    value: habits.filter(h => h.category === cat).length
  }));
};
