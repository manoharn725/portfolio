import { useTheme } from "../../context/Theme/useThemeContext";
import "./index.scss";

const ToggleButton = () => {
  const { isDarkTheme, toggleTheme } = useTheme();

  return (
    <button
      className="toggle-button"
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDarkTheme ? "light" : "dark"} theme`}
      aria-pressed={isDarkTheme}
    >
      <span
        className={`theme-${isDarkTheme ? "dark" : "light"}`}
        aria-hidden="true"
      />
      <span
        style={{
          backgroundImage: `var(--${
            isDarkTheme ? "dark-mode" : "light-mode"
          }-img)`,
          backgroundPosition: `${isDarkTheme ? "4px" : "34px"} center`,
        }}
        className="toggle-button__slider"
        aria-hidden="true"
      ></span>
    </button>
  );
};
export default ToggleButton;
