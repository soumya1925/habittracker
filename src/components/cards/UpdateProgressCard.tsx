import "../../assets/styles/card.css";

interface Props {
  onAdd: () => void;
}

export default function UpdateProgressCard({ onAdd }: Props) {
  return (
    <div className="dashboard-card">
      <div className="update-card">

        <h3>Update Today's Progress</h3>

        <button
          className="add-btn"
          onClick={onAdd}
        >
          + Add data
        </button>

      </div>
    </div>
  );
}
