import { useEffect, useState } from "react";
import { getAnyCoinChart } from "../Api";
import {
  LineChart,
  Line,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import "./MultiCoinChart.css";

function MultiCoinChart() {
  const [coin, setCoin] = useState("bitcoin");
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    loadChart();
  }, [coin]);

  async function loadChart() {
    const data = await getAnyCoinChart(coin, 7);

    const formatted = data.map((p) => ({
      time: new Date(p[0]).toLocaleDateString(),
      price: p[1],
    }));

    setChartData(formatted);
  }

  return (
    <div className="multi-chart-box">
      <h2>Select Coin</h2>

      <select
        className="coin-dropdown"
        value={coin}
        onChange={(e) => setCoin(e.target.value)}
      >
        <option value="bitcoin">Bitcoin (BTC)</option>
        <option value="ethereum">Ethereum (ETH)</option>
        <option value="binancecoin">Binance Coin (BNB)</option>
        <option value="solana">Solana (SOL)</option>
      </select>

      <div className="multi-chart">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid stroke="#444" />
            <XAxis dataKey="time" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#00bfff"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default MultiCoinChart;
