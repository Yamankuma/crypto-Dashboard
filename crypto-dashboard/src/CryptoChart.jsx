import { useEffect, useState } from "react";
import { LineChart, Line, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { getBTCChart } from "./api";

function CryptoChart() {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    loadChart();
  }, []);

  async function loadChart() {
    const data = await getBTCChart();
    if (!data || data.length === 0) return;
    const formatted = data.map((item) => ({
      time: new Date(item[0]).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      price: item[1],
    }));

    setChartData(formatted);
  }

  return (
    <div className="chart-container">
      <h2 className="chart-title">Bitcoin Price - Last 7 Days</h2>

      <LineChart width={800} height={300} data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="price" stroke="blue" strokeWidth={2} />
      </LineChart>
    </div>
  );
}

export default CryptoChart;
