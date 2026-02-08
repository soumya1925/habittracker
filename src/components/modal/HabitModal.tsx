import Modal from "react-modal";
import { useState, useEffect } from "react";
import { type HabitEntry } from "../../types/HabitTypes";
import "../../assets/styles/modal.css";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (habit: HabitEntry) => void;
  editingHabit: HabitEntry | null;
}

export default function HabitModal({
  isOpen,
  onClose,
  onSubmit,
  editingHabit,
}: Props) {

  const [date, setDate] = useState("");
  const [category, setCategory] = useState("reading");
  const [description, setDescription] = useState("");

  useEffect(() => {

    if (editingHabit) {
      setDate(editingHabit.date);
      setCategory(editingHabit.category.toLowerCase());
      setDescription(editingHabit.description || "");
    } else {
      setDate("");
      setCategory("reading");
      setDescription("");
    }

  }, [editingHabit]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!date) return;

    onSubmit({
      id: editingHabit?.id || Date.now().toString(),
      date,
      category:
        category.charAt(0).toUpperCase() +
        category.slice(1) as any,
      description,
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="modal"
    >

      <form onSubmit={submit}>

        <h3>
          {editingHabit ? "Edit Habit" : "Add Habit"}
        </h3>

        {/* DATE INPUT */}
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
        />

        {/* RADIO BUTTONS */}
        <div className="radio-group">

          <label>

            <input
              type="radio"
              name="reading"
              checked={category === "reading"}
              onChange={() => setCategory("reading")}
            />

            Reading

          </label>

          <label>

            <input
              type="radio"
              name="exercise"
              checked={category === "exercise"}
              onChange={() => setCategory("exercise")}
            />

            Exercise

          </label>

          <label>

            <input
              type="radio"
              name="meditation"
              checked={category === "meditation"}
              onChange={() => setCategory("meditation")}
            />

            Meditation

          </label>

        </div>

        {/* TEXT INPUT */}
        <input
          type="text"
          placeholder="Enter a short description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        {/* BUTTONS */}
        <div className="modal-buttons">

          <button type="submit">
            {editingHabit ? "Update" : "Submit"}
          </button>

          <button
            type="button"
            onClick={onClose}
          >
            Cancel
          </button>

        </div>

      </form>

    </Modal>
  );
}
