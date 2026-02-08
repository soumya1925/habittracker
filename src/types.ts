export interface Habit {
    id: string;
    name: string;
    completed: boolean;
    date: string;
    description?: string;
  }
  
  export interface HabitCompletion {
    date: string;
    habits: {
      reading: boolean;
      exercise: boolean;
      meditation: boolean;
    };
    description: string;
  }
  
  export interface HabitFormData {
    date: string;
    habits: {
      reading: boolean;
      exercise: boolean;
      meditation: boolean;
    };
    description: string;
  }
  
  export interface TopHabit {
    name: string;
    percentage: number;
    values?: number[];
  }