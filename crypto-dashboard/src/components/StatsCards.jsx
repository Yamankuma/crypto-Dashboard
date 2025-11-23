import { useEffect, useState } from "react";
import { getGlobalStats } from "../Api";
import "./StatsCards.css";

function StatsCards() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    const data = await getGlobalStats();
    setStats(data);
  }

  if (!stats) return <h3>Loading stats...</h3>;

  return (
    <div className="stats-container">

      <div className="stat-card">
        <h3>Total Market Cap</h3>
        <p>${stats.total_market_cap.usd.toLocaleString()}</p>
      </div>

      <div className="stat-card">
        <h3>24h Volume</h3>
        <p>${stats.total_volume.usd.toLocaleString()}</p>
      </div>

      <div className="stat-card">
        <h3>BTC Dominance</h3>
        <p>{stats.market_cap_percentage.btc.toFixed(2)}%</p>
      </div>

      <div className="stat-card">
        <h3>Active Cryptocurrencies</h3>
        <p>{stats.active_cryptocurrencies}</p>
      </div>

      <div className="stat-card">
        <h3>Market Cap Change (24h)</h3>
        <p
          style={{
            color: stats.market_cap_change_percentage_24h_usd > 0 ? "lightgreen" : "red",
            fontWeight: "bold",
          }}
        >
          {stats.market_cap_change_percentage_24h_usd.toFixed(2)}%
        </p>
      </div>

    </div>
  );
}

export default StatsCards;
