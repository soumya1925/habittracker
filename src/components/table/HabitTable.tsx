import {type HabitEntry } from "../../types/HabitTypes";
import "../../assets/styles/table.css";
import {
  FaEdit,
  FaTrash,
} from "react-icons/fa";

interface Props {
  habits: HabitEntry[];
  onEdit: (habit: HabitEntry) => void;
  onDelete: (id: string) => void;
}

export default function HabitTable({
  habits,
  onEdit,
  onDelete,
}: Props) {

 

  return (
    <>
      <h2 className="table-heading">
        Recent Habit Completions
      </h2>

      {habits.length === 0 ? (
        <p>No Progress to show!</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {habits.map((habit) => (
              <tr key={habit.id}>
                <td>{habit.date}</td>
                <td>{habit.category}</td>
                <td>{habit.description || "-"}</td>
                <td>
                  <button
                    className="action-btn"
                    onClick={() => onEdit(habit)}
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="action-btn"
                    onClick={() => onDelete(habit.id)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
