import React from "react";
import { useDarkMode } from "../context/DarkModeContext";

function DarkModeToggle() {
  const { isDarkMode, darkModeToggle } = useDarkMode();

  return (
    <button onClick={darkModeToggle}>
      {isDarkMode ? "Light mode" : "Dark mode"}
    </button>
  );
}

export default DarkModeToggle;
