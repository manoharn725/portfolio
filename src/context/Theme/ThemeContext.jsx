import { createContext, useLayoutEffect, useState } from "react";
import { applyPalette, themePalettes } from "../../theme/appTheme";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  useLayoutEffect(() => {
    const palette = themePalettes[isDarkTheme ? "dark" : "light"];
    document.body.classList.toggle("dark-mode", isDarkTheme);
    applyPalette(isDarkTheme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", palette.background);
  }, [isDarkTheme]);

  const toggleTheme = () => {
    setIsDarkTheme((isDarkTheme) => !isDarkTheme);
  };
  return (
    <ThemeContext.Provider value={{ isDarkTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;