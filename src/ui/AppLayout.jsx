import React from "react";
import DarkModeToggle from "./DarkModeToggle";

function AppLayout({ children }) {
  return (
    <>
      <header>
        <strong>nsumbadze / react</strong>
        <DarkModeToggle />
      </header>
      <main>{children}</main>
    </>
  );
}

export default AppLayout;
