

  import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
  } from "recharts";
  
  import { type HabitEntry } from "../../types/HabitTypes";
  import { COLORS, CATEGORIES } from "../../utils/constants";
  import { getCategoryCounts } from "../../utils/helpers";
  
  import "../../assets/styles/card.css";
  
  interface Props {
    habits: HabitEntry[];
  }
  
  export default function AveragePieChart({
    habits,
  }: Props) {
  
    const data = getCategoryCounts(habits);
  
    const isEmpty =
      data.every(d => d.value === 0);
  
    return (
      <div className="pie-container">
  
        {/* Show Pie Chart only if data exists */}
        {!isEmpty && (
          <PieChart width={250} height={200}>
            <Pie
              data={data}
              dataKey="value"
              outerRadius={80}
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[entry.name]}
                />
              ))}
            </Pie>
  
            <Tooltip />
          </PieChart>
        )}
  
        {/* Horizontal legend ALWAYS visible */}
        <div className="legend-container">
  
          {CATEGORIES.map(cat => (
            <div
              key={cat}
              className="legend-item"
            >
  
              <span
                className="legend-box"
                style={{
                  backgroundColor: COLORS[cat],
                }}
              />
  
              <span>{cat}</span>
  
            </div>
          ))}
  
        </div>
  
      </div>
    );
  }
  