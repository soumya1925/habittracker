import {type HabitEntry } from "../../types/HabitTypes";
import AveragePieChart from "../charts/AveragePieChart";
import "../../assets/styles/card.css";

interface Props {
  habits: HabitEntry[];
}

export default function AverageCompletionCard({
  habits,
}: Props) {
  return (
    <div className="dashboard-card">

      <h3 className="dashboard-title">
        Average Completions
      </h3>

      <AveragePieChart habits={habits} />

    </div>
  );
}
