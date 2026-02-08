import {type HabitEntry } from "../../types/HabitTypes";
import WeeklyBarChart from "../charts/WeeklyBarChart";

interface Props {
  habits: HabitEntry[];
}

export default function TopWeeklyHabitsCard({
  habits,
}: Props) {
  return (
    <div className="dashboard-card">

      <h3 className="dashboard-title">
        Top Habits (Last Week)
      </h3>

      <WeeklyBarChart habits={habits} />

    </div>
  );
}
