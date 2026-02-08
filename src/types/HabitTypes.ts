export type HabitCategory =
  | "Reading"
  | "Exercise"
  | "Meditation";

export interface HabitEntry {
  id: string;
  date: string;
  category: HabitCategory;
  description?: string;
}
