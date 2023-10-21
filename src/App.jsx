import React from "react";
import { DarkModeProvider } from "./context/DarkModeContext";
import AppLayout from "./ui/AppLayout";

function App() {
  return (
    <DarkModeProvider>
      <AppLayout>
        <h1>React practice</h1>
      </AppLayout>
    </DarkModeProvider>
  );
}

export default App;
