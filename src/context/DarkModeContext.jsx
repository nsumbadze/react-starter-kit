import React, { createContext, useContext, useEffect, useState } from "react";

const DarkModeContext = createContext();

function getInitialMode() {
  try {
    return localStorage.getItem("color-scheme") !== "light";
  } catch {
    return true;
  }
}

function DarkModeProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useState(getInitialMode);

  useEffect(() => {
    const mode = isDarkMode ? "dark" : "light";
    document.documentElement.dataset.theme = mode;
    try {
      localStorage.setItem("color-scheme", mode);
    } catch {
      // Storage can be disabled in the browser.
    }
  }, [isDarkMode]);

  function darkModeToggle() {
    setIsDarkMode((dark) => !dark);
  }

  return (
    <DarkModeContext.Provider value={{ isDarkMode, darkModeToggle }}>
      {children}
    </DarkModeContext.Provider>
  );
}

function useDarkMode() {
  const context = useContext(DarkModeContext);
  if (!context) throw new Error("useDarkMode needs a DarkModeProvider");
  return context;
}

export { DarkModeProvider, useDarkMode };
