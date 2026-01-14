import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#ffb6c1", contrastText: "#3b1f2b" },
    secondary: { main: "#cdb4db", contrastText: "#3b1f2b" },
    background: { default: "#fff6fb", paper: "#fff0f6" },
    text: { primary: "#3b1f2b" },
  },
  typography: {
    fontFamily: 'Poppins, "Segoe UI", sans-serif',
    h6: { fontWeight: 700 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      defaultProps: { variant: "contained" },
      styleOverrides: {
        root: {
          borderRadius: 999,
          textTransform: "none",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0 6px 18px rgba(205, 180, 220, 0.35)",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        colorPrimary: {
          background: "linear-gradient(90deg,#ffdde1,#fce4ec)",
          boxShadow: "none",
        },
      },
    },
  },
});

export default theme;
