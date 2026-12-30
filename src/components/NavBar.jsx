import { Link } from "react-router";
import { ShoppingBagIcon, Moon, Sun } from "lucide-react";

function NavBar({ darkMode, onToggleTheme }) {
  return (
    <header className="NavContainer">
      <div className="logo">
        <ShoppingBagIcon />
        <h1>SlopStore</h1>
      </div>
      <nav className="RouteLinks">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/cart">Cart</Link>
        <button
          className="themeToggle"
          type="button"
          onClick={onToggleTheme}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
    </header>
  );
}

export default NavBar;
