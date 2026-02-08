import {type HabitEntry } from "../types/HabitTypes";

const KEY = "habits";

export const loadHabits = (): HabitEntry[] => {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
};

export const saveHabits = (habits: HabitEntry[]) => {
  localStorage.setItem(KEY, JSON.stringify(habits));
};
