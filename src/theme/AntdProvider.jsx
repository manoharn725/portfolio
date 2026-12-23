import { ConfigProvider } from "antd";
import { useMemo } from "react";
import { useTheme } from "../context/Theme/useThemeContext";
import { getAntdTheme } from "./appTheme";

const AntdProvider = ({ children }) => {
  const { isDarkTheme } = useTheme();
  const theme = useMemo(() => getAntdTheme(isDarkTheme), [isDarkTheme]);

  return <ConfigProvider theme={theme}>{children}</ConfigProvider>;
};

export default AntdProvider;
