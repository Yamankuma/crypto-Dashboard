import useWatchlist from "../hooks/useWatchlist";
import { Link } from "react-router-dom";
import "./Watchlist.css";

function Watchlist() {
  const { watchlist } = useWatchlist();

  return (
    <div className="watchlist-page">
      <h1>Your Watchlist ⭐</h1>

      {watchlist.length === 0 ? (
        <p className="empty-msg">No favorite coins added yet ❤️</p>
      ) : (
        <ul className="watchlist-list">
          {watchlist.map((id) => (
            <li key={id}>
              <Link to={`/coin/${id}`}>{id}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Watchlist;
