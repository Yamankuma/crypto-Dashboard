import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { getCoinChart } from "../Api";
import {
  LineChart,
  Line,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import "./CoinDetails.css";

function CoinDetails() {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [days, setDays] = useState(7); // default 7 days

  useEffect(() => {
    loadCoin();
    loadChart();
  }, [id, days]);

  async function loadCoin() {
    const res = await axios.get(`https://api.coingecko.com/api/v3/coins/${id}`);
    setCoin(res.data);
  }

  async function loadChart() {
    const data = await getCoinChart(id, days);

    const formatted = data.map((point) => ({
      time: new Date(point[0]).toLocaleDateString(),
      price: point[1],
    }));

    setChartData(formatted);
  }

  if (!coin) return <h2>Loading...</h2>;

  return (
    <div className="coin-page">
      {/* Header */}
      <div className="coin-header">
        <img src={coin.image.large} alt="" />
        <h1>{coin.name}</h1>
        <span>({coin.symbol.toUpperCase()})</span>
      </div>

      {/* Description */}
      <p className="coin-description" dangerouslySetInnerHTML={{
        __html: coin.description.en.split(". ")[0]
      }} />

      {/* Days Selector */}
      <div className="days-buttons">
        <button onClick={() => setDays(1)}>1D</button>
        <button onClick={() => setDays(7)}>7D</button>
        <button onClick={() => setDays(30)}>30D</button>
        <button onClick={() => setDays(365)}>1Y</button>
      </div>

      {/* Chart */}
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid stroke="#444" />
            <XAxis dataKey="time" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Line type="monotone" dataKey="price" stroke="#00bfff" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Stats Card */}
      <div className="coin-stats-card">
        <p><strong>Price:</strong> ${coin.market_data.current_price.usd}</p>
        <p><strong>Market Cap:</strong> ${coin.market_data.market_cap.usd.toLocaleString()}</p>
        <p><strong>24h High:</strong> ${coin.market_data.high_24h.usd}</p>
        <p><strong>24h Low:</strong> ${coin.market_data.low_24h.usd}</p>
        <p><strong>Rank:</strong> #{coin.market_cap_rank}</p>
      </div>
    </div>
  );
}

export default CoinDetails;

