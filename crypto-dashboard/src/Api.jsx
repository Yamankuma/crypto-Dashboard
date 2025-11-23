import axios from "axios";

// 1. BTC chart data
export async function getBTCChart() {
  const res = await axios.get(
    "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart",
    {
      params: {
        vs_currency: "usd",
        days: 7,
      },
    }
  );
  return res.data.prices;
}

// 2. Top 50 coins table data
export async function getTopCoins() {
  const res = await axios.get(
    "https://api.coingecko.com/api/v3/coins/markets",
    {
      params: {
        vs_currency: "usd",
        order: "market_cap_desc",
        per_page: 50,
        page: 1,
        sparkline: false,
      },
    }
  );

  return res.data;
}

export async function getCoinChart(id, days) {
  const res = await axios.get(
    `https://api.coingecko.com/api/v3/coins/${id}/market_chart`,
    {
      params: {
        vs_currency: "usd",
        days: days,
      },
    }
  );
  return res.data.prices; // array of [timestamp, price]
}

export async function getGlobalStats() {
  const res = await axios.get(
    "https://api.coingecko.com/api/v3/global"
  );
  return res.data.data;
}
export async function getAnyCoinChart(id, days = 7) {
  const res = await axios.get(
    `https://api.coingecko.com/api/v3/coins/${id}/market_chart`,
    {
      params: {
        vs_currency: "usd",
        days: days,
      },
    }
  );
  return res.data.prices;
}
