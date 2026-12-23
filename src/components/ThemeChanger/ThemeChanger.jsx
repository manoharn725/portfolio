import { MoonOutlined, SunOutlined } from "@ant-design/icons";
import AppButton from "../AppButton/AppButton";
import { useTheme } from "../../context/Theme/useThemeContext";

const ThemeChanger = () => {
  const { isDarkTheme, toggleTheme } = useTheme();

  return (
    <AppButton
      ariaLabel={`Switch to ${isDarkTheme ? "light" : "dark"} theme`}
      icon={isDarkTheme ? <SunOutlined /> : <MoonOutlined />}
      shape="circle"
      isMedium
      onClick={toggleTheme}
    />
  );
};

export default ThemeChanger;
