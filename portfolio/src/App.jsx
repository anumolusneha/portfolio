import React, { useState, useMemo } from "react";
import { ThemeProvider, CssBaseline, IconButton } from "@mui/material";
import { Routes, Route } from "react-router-dom";
import { LightMode, DarkMode } from "@mui/icons-material";
import getTheme from "./theme";

import Header from "./components/Header";
import Home from "./pages/Home";
import ContactPage from "./pages/ContactPage";

function App() {
  const [mode, setMode] = useState("dark");
  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header
        toggleTheme={() => setMode(mode === "light" ? "dark" : "light")}
        mode={mode}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <IconButton
        onClick={() => setMode(mode === "light" ? "dark" : "light")}
        sx={{
          position: "fixed",
          bottom: 20,
          right: 20,
          bgcolor: "primary.main",
          color: "#fff",
          "&:hover": { bgcolor: "primary.dark" },
        }}
      >
        {mode === "light" ? <DarkMode /> : <LightMode />}
      </IconButton>
    </ThemeProvider>
  );
}

export default App;
