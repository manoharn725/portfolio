import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Avatar,
  Drawer,
  Flex,
  Grid,
  Menu,
  Space,
  Typography,
} from "antd";
import { ArrowRightOutlined, MenuOutlined } from "@ant-design/icons";
import AppButton from "../AppButton/AppButton";
import ThemeChanger from "../ThemeChanger/ThemeChanger";

const navigation = [
  { key: "home", label: "Home", path: "/" },
  { key: "design-system", label: "Design System", path: "/design-system" },
];

const Topbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const screens = Grid.useBreakpoint();
  const isMobile = !screens.xl;
  const selectedKey =
    navigation.find(({ path }) => path === location.pathname)?.key ?? "";
  const menuItems = navigation.map(({ key, label }) => ({ key, label }));

  const handleNavigation = ({ key }) => {
    const item = navigation.find((entry) => entry.key === key);
    if (item) navigate(item.path);
    setIsMenuOpen(false);
  };

  const contactButton = (
    <AppButton
      title="Let's talk"
      href="mailto:manoharmanu725@gmail.com"
      isPrimary
      icon={<ArrowRightOutlined />}
      iconPlacement="end"
    />
  );

  return (
    <>
      <Flex
        component="header"
        align="center"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          minHeight: 72,
          padding: "0 clamp(16px, 5vw, 72px)",
          borderBottom: "1px solid var(--color-border)",
          background: "var(--color-surface)",
          backdropFilter: "blur(14px)",
        }}
      >
        <Flex
          align="center"
          justify="space-between"
          gap={24}
          style={{ width: "100%", maxWidth: 1200, margin: "0 auto" }}
        >
          <Link
            to="/"
            aria-label="Manohar N, home"
            style={{ color: "inherit", textDecoration: "none" }}
          >
            <Flex align="center" gap={12}>
              <Avatar
                shape="square"
                size={42}
                style={{
                  background: "var(--color-primary)",
                  color: "var(--color-primary-contrast)",
                  fontWeight: 700,
                }}
              >
                MN
              </Avatar>
              <Flex vertical gap={1}>
                <Typography.Text strong style={{ lineHeight: 1.15 }}>
                  Manohar N
                </Typography.Text>
                <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                  Frontend Developer
                </Typography.Text>
              </Flex>
            </Flex>
          </Link>

          {!isMobile && (
            <Menu
              mode="horizontal"
              selectedKeys={selectedKey ? [selectedKey] : []}
              items={menuItems}
              onClick={handleNavigation}
              style={{
                flex: 1,
                minWidth: 0,
                justifyContent: "flex-end",
                borderBottom: 0,
                background: "transparent",
              }}
            />
          )}

          <Space size={12}>
            {!isMobile && contactButton}
            <ThemeChanger />
            {isMobile && (
              <AppButton
                ariaLabel="Open navigation menu"
                icon={<MenuOutlined />}
                isSmall
                onClick={() => setIsMenuOpen(true)}
              />
            )}
          </Space>
        </Flex>
      </Flex>

      <Drawer
        title="Navigation"
        placement="right"
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        size="default"
      >
        <Flex vertical gap={16}>
          <Menu
            mode="vertical"
            selectedKeys={selectedKey ? [selectedKey] : []}
            items={menuItems}
            onClick={handleNavigation}
          />
          {contactButton}
        </Flex>
      </Drawer>
    </>
  );
};

export default Topbar;
