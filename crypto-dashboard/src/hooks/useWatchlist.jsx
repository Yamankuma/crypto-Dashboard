import { useState, useEffect } from "react";
import toast from "react-hot-toast";


export default function useWatchlist() {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("watchlist")) || [];
    setWatchlist(saved);
  }, []);

 function addToWatchlist(id) {
  const updated = [...watchlist, id];
  setWatchlist(updated);
  localStorage.setItem("watchlist", JSON.stringify(updated));
  toast.success("Added to Watchlist!");
}

function removeFromWatchlist(id) {
  const updated = watchlist.filter((coin) => coin !== id);
  setWatchlist(updated);
  localStorage.setItem("watchlist", JSON.stringify(updated));
  toast.error("Removed from Watchlist!");
}


  function isFavorite(id) {
    return watchlist.includes(id);
  }

  return { watchlist, addToWatchlist, removeFromWatchlist, isFavorite };
}
