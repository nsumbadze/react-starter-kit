import React from "react";
import { DarkModeProvider } from "./context/DarkModeContext";
import AppLayout from "./ui/AppLayout";
import Practice from "./pages/Practice";

function App() {
  return (
    <DarkModeProvider>
      <AppLayout>
        <Practice />
      </AppLayout>
    </DarkModeProvider>
  );
}

export default App;
