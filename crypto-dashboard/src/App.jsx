import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import CryptoChart from "./CryptoChart";
import CryptoTable from "./components/CryptoTable";
import CoinDetails from "./components/CoinDetails";
import StatsCards from "./components/StatsCards";
import MultiCoinChart from "./components/MultiCoinChart";
import Watchlist from "./components/Watchlist";



function App() {
  return (
    <Layout>
      <StatsCards />
      <MultiCoinChart />
      <Routes>
        <Route path="/" element={<><CryptoChart /><CryptoTable /></>} />
        <Route path="/coin/:id" element={<CoinDetails />} />
        <Route path="/watchlist" element={<Watchlist />} />
      </Routes>
    </Layout>
  );
}

export default App;


