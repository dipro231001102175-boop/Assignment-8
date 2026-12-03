import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line
} from "recharts";

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#8884d8",
  "#e91e63",
  "#795548",
  "#607d8b"
];

function Charts({ transactions }) {
  const expenses = transactions.filter(
    (item) => item.type === "expense"
  );

  const categoryData = Object.values(
    expenses.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = {
          name: item.category,
          value: 0
        };
      }

      acc[item.category].value += item.amount;
      return acc;
    }, {})
  );

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expense = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const barData = [
    { name: "Income", amount: income },
    { name: "Expense", amount: expense }
  ];

  const dailyData = Object.values(
    expenses.reduce((acc, item) => {
      if (!acc[item.date]) {
        acc[item.date] = {
          date: item.date,
          amount: 0
        };
      }

      acc[item.date].amount += item.amount;
      return acc;
    }, {})
  ).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="charts-section">
      <h2>Expense Analysis</h2>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Expense by Category</h3>

          {categoryData.length === 0 ? (
            <p>No expense data available.</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="chart-card">
          <h3>Income vs Expense</h3>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="amount" fill="#0088FE" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card full-chart">
          <h3>Daily Expense Trend</h3>

          {dailyData.length === 0 ? (
            <p>No daily expense data available.</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="amount"
                  name="Daily Expense"
                  stroke="#FF8042"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

export default Charts;