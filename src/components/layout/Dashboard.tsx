import { useState, useEffect } from "react";
import "../../assets/styles/dashboard.css";

import {type HabitEntry } from "../../types/HabitTypes";
import { loadHabits, saveHabits } from "../../utils/storage";

import UpdateProgressCard from "../cards/UpdateProgressCard";
import AverageCompletionCard from "../cards/AverageCompletionCard";
import TopWeeklyHabitsCard from "../cards/TopWeeklyHabitsCard";
import HabitModal from "../modal/HabitModal";
import HabitTable from "../table/HabitTable";

export default function Dashboard() {

  const [habits, setHabits] = useState<HabitEntry[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] =
    useState<HabitEntry | null>(null);

  useEffect(() => {
    setHabits(loadHabits());
  }, []);

  useEffect(() => {
    saveHabits(habits);
  }, [habits]);

  const openAdd = () => {
    setEditingHabit(null);
    setModalOpen(true);
  };

  const openEdit = (habit: HabitEntry) => {
    setEditingHabit(habit);
    setModalOpen(true);
  };

  const deleteHabit = (id: string) => {
    setHabits(habits.filter(h => h.id !== id));
  };

  const submitHabit = (habit: HabitEntry) => {

    if (editingHabit) {
      setHabits(
        habits.map(h =>
          h.id === habit.id ? habit : h
        )
      );
    } else {
      setHabits([...habits, habit]);
    }

    setModalOpen(false);
  };

  return (
    <div className="dashboard-container">

      <h1>Habit Tracker</h1>

      <div className="dashboard-row">

        <UpdateProgressCard onAdd={openAdd} />

        <AverageCompletionCard habits={habits} />

        <TopWeeklyHabitsCard habits={habits} />

      </div>

      <HabitTable
        habits={habits}
        onEdit={openEdit}
        onDelete={deleteHabit}
      />

      <HabitModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={submitHabit}
        editingHabit={editingHabit}
      />

    </div>
  );
}
