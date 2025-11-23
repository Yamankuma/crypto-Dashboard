import { useEffect, useState } from "react";
import { getTopCoins } from "../Api";
import useWatchlist from "../hooks/useWatchlist";   // <-- Add this
import "./CryptoTable.css";

function CryptoTable() {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortType, setSortType] = useState(null);


  const { watchlist, addToWatchlist, removeFromWatchlist, isFavorite } =
    useWatchlist(); // <-- use hook

  const coinsPerPage = 10;

  useEffect(() => {
    loadCoins();
  }, []);

  async function loadCoins() {
    const data = await getTopCoins();
    setCoins(data);
  }

  // Search filter
  const filteredCoins = coins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(search.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination logic
  const lastIndex = currentPage * coinsPerPage;
  const firstIndex = lastIndex - coinsPerPage;
  const currentCoins = filteredCoins.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(filteredCoins.length / coinsPerPage);
  function sortCoins(type) {
  let sorted = [...coins];

  if (type === "price-asc") {
    sorted.sort((a, b) => a.current_price - b.current_price);
  } 
  else if (type === "price-desc") {
    sorted.sort((a, b) => b.current_price - a.current_price);
  } 
  else if (type === "marketcap-asc") {
    sorted.sort((a, b) => a.market_cap - b.market_cap);
  } 
  else if (type === "marketcap-desc") {
    sorted.sort((a, b) => b.market_cap - a.market_cap);
  }
  else if (type === "change-asc") {
    sorted.sort(
      (a, b) =>
        a.price_change_percentage_24h - b.price_change_percentage_24h
    );
  }
  else if (type === "change-desc") {
    sorted.sort(
      (a, b) =>
        b.price_change_percentage_24h - a.price_change_percentage_24h
    );
  }

  setCoins(sorted);
  setSortType(type);
}


  return (
   
   
    <div className="table-card">
        <div className="sort-buttons">
  <button onClick={() => sortCoins("price-asc")}>Price ↑</button>
  <button onClick={() => sortCoins("price-desc")}>Price ↓</button>

  <button onClick={() => sortCoins("marketcap-asc")}>M.Cap ↑</button>
  <button onClick={() => sortCoins("marketcap-desc")}>M.Cap ↓</button>
  
  <button onClick={() => sortCoins("change-asc")}>24h ↑</button>
  <button onClick={() => sortCoins("change-desc")}>24h ↓</button>
</div>

      <h2 className="table-title">Market Overview</h2>

      <input
        type="text"
        placeholder="Search coin..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />

      <table className="crypto-table">
        <thead>
          <tr>
            <th>Fav</th>
            <th>#</th>
            <th>Coin</th>
            <th>Price</th>
            <th>24h Change</th>
            <th>Market Cap</th>
          </tr>
        </thead>

        <tbody>
          {currentCoins.map((coin, index) => (
            <tr key={coin.id} className={isFavorite(coin.id) ? "favorite-row" : ""}>
              {/* ❤️ Favorite Button */}
              <td
                className="fav-btn"
                onClick={() =>
                  isFavorite(coin.id)
                    ? removeFromWatchlist(coin.id)
                    : addToWatchlist(coin.id)
                }
              >
                {isFavorite(coin.id) ? "❤️" : "🤍"}
              </td>

              <td>{firstIndex + index + 1}</td>

              <td className="coin-info">
                <img src={coin.image} />
                <span>{coin.name}</span>
                <small>{coin.symbol.toUpperCase()}</small>
              </td>

              <td>${coin.current_price.toLocaleString()}</td>

              <td
                style={{
                  color:
                    coin.price_change_percentage_24h > 0 ? "lightgreen" : "red",
                  fontWeight: "bold",
                }}
              >
                {coin.price_change_percentage_24h.toFixed(2)}%
              </td>

              <td>${coin.market_cap.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Prev
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? "active-page" : ""}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
 
  );
}

export default CryptoTable;
