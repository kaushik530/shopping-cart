import { Toaster } from "react-hot-toast";

import { useState } from "react";
import { Outlet } from "react-router";
import NavBar from "./components/NavBar";
import { CartProductProvider } from "./context/CartProductProvider";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <CartProductProvider>
      <div className={darkMode ? "app dark" : "app"}>
        <NavBar
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((current) => !current)}
        />
        <Outlet />
        <Toaster position="top-center" />
      </div>
    </CartProductProvider>
  );
}

export default App;
