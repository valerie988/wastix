
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Sample data
const data = [
  { month: "Jan", price: 120 },
  { month: "Feb", price: 150 },
  { month: "Mar", price: 180 },
  { month: "Apr", price: 90 },
  { month: "May", price: 200 },
  { month: "Jun", price: 250 },
  { month: "Jul", price: 170 },
  { month: "Aug", price: 220 },
  { month: "Sep", price: 140 },
  { month: "Oct", price: 190 },
  { month: "Nov", price: 210 },
  { month: "Dec", price: 300 },
];

export default function MyGraph() {
  return (
    <div style={{ width: "100%", height: 450 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="2 2" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          {/* ✅ All bars will be green */}
          <Bar dataKey="price" fill="#9baf9bff" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
