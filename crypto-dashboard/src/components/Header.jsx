import { useContext } from "react";
import "./Header.css";
import { ThemeContext } from "../ThemeContext";
function Header() {
    const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div className="header">
      <h1>Crypto Dashboard</h1>

      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
      </button>
    </div>
  );
}

export default Header;
