import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Cell,
    Tooltip,
  } from "recharts";
  
  import {type HabitEntry } from "../../types/HabitTypes";
  import { COLORS } from "../../utils/constants";
  import { getCategoryCounts } from "../../utils/helpers";
  
  interface Props {
    habits: HabitEntry[];
  }
  
  export default function WeeklyBarChart({
    habits,
  }: Props) {
  
    const data = getCategoryCounts(habits);
  
    return (
      <BarChart
        width={300}
        height={200}
        data={data}
        layout="vertical"
      >
  
        <XAxis type="number" />
  
        <YAxis
          type="category"
          dataKey="name"
        />
  
        <Tooltip />
  
        <Bar dataKey="value">
  
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={COLORS[entry.name]}
            />
          ))}
  
        </Bar>
  
      </BarChart>
    );
  }
  