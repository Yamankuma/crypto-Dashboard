import "./Sidebar.css";
import { useNavigate } from "react-router-dom";


function Sidebar() {
    const navigate = useNavigate();

  return (
    <div className="sidebar">
      <h2 className="logo">CryptoDash</h2>

      <ul className="menu">
  <li onClick={() => navigate("/")}>Dashboard</li>
  <li onClick={() => navigate("/markets")}>Markets</li>
  <li onClick={() => navigate("/portfolio")}>Portfolio</li>
  <li onClick={() => navigate("/settings")}>Settings</li>

  {/* ⭐ WATCHLIST */}
  <li onClick={() => navigate("/watchlist")}>⭐ Watchlist</li>
</ul>
    </div>
  );
}

export default Sidebar;
