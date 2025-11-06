import { createTheme } from "@mui/material/styles";

const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      ...(mode === "light"
        ? {
            background: { default: "#fafafa", paper: "#fff" },
            text: { primary: "#000" },
          }
        : {
            background: { default: "#121212", paper: "#1e1e1e" },
            text: { primary: "#fff" },
          }),
    },
    typography: {
      fontFamily: "Inter, Roboto, sans-serif",
    },
    shape: { borderRadius: 12 },
  });

export default getTheme;
