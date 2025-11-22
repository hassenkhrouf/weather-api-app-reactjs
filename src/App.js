import "./App.css";
import { createTheme } from "@mui/material/styles";
import { ThemeProvider } from "@mui/material";
import Weather from "./Weather";

function App() {
  const theme = createTheme({
    typography: {
      fontFamily: ["Kufi"],
    },
  });

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Weather />
      </ThemeProvider>
    </div>
  );
}

export default App;
