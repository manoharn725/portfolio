import { Col, Flex, Row, Space, Tag, Typography } from "antd";
import CatLoader from "../../components/CatLoader/CatLoader";
import AppButton from "../../components/AppButton/AppButton";
import AppCard from "../../components/AppCard/AppCard";
import { useTheme } from "../../context/Theme/useThemeContext";
import { paletteTokens, themePalettes } from "../../theme/appTheme";

const DesignSystem = () => {
  const { isDarkTheme } = useTheme();

  return (
    <Flex
      vertical
      gap={48}
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "48px clamp(16px, 5vw, 48px) 80px",
      }}
    >
      <section>
        <Flex vertical gap={8} style={{ marginBottom: 24 }}>
          <Typography.Text type="secondary">Design foundation</Typography.Text>
          <Typography.Title level={1} style={{ margin: 0 }}>
            Colors
          </Typography.Title>
          <Typography.Paragraph type="secondary">
            Shared color tokens used by the portfolio and Ant Design.
          </Typography.Paragraph>
        </Flex>

        <Flex vertical gap={24}>
          {Object.entries(themePalettes).map(([themeName, palette]) => {
            const isActive = themeName === (isDarkTheme ? "dark" : "light");

            return (
              <div key={themeName}>
                <Flex align="center" gap={8} style={{ marginBottom: 12 }}>
                  <Typography.Title level={4} style={{ margin: 0 }}>
                    {themeName === "dark" ? "Dark theme" : "Light theme"}
                  </Typography.Title>
                  {isActive && (
                    <Tag
                      variant="filled"
                      style={{
                        margin: 0,
                        color: "var(--color-text-secondary)",
                        background: "var(--color-surface-muted)",
                        fontSize: 11,
                      }}
                    >
                      Active
                    </Tag>
                  )}
                </Flex>
                <Row gutter={[8, 8]}>
                  {paletteTokens.map(({ name, token, darkToken, text }) => {
                    const swatchToken =
                      themeName === "dark" && darkToken ? darkToken : token;
                    const color = palette[swatchToken];

                    return (
                      <Col xs={12} sm={8} md={6} lg={4} key={name}>
                        <AppCard
                          size="small"
                          styles={{
                            body: {
                              minHeight: 76,
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "space-between",
                              gap: 8,
                            },
                          }}
                          style={{
                            background: color,
                            color: palette[text],
                            borderColor: "var(--color-border)",
                          }}
                        >
                          <Typography.Text
                            strong
                            style={{ color: "inherit", fontSize: 12 }}
                          >
                            {name}
                          </Typography.Text>
                          <Typography.Text
                            code
                            style={{
                              padding: 0,
                              background: "transparent",
                              color: "inherit",
                              fontSize: 11,
                            }}
                          >
                            {color}
                          </Typography.Text>
                        </AppCard>
                      </Col>
                    );
                  })}
                </Row>
              </div>
            );
          })}
        </Flex>
      </section>

      <section>
        <Typography.Title level={2}>Typography</Typography.Title>
        <AppCard>
          <Flex vertical gap={12}>
            {[1, 2, 3, 4].map((level) => (
              <Typography.Title
                key={level}
                level={level}
                style={{ margin: 0 }}
              >
                Heading {level}
              </Typography.Title>
            ))}
            <Typography.Paragraph style={{ margin: 0 }}>
              Body text and typography use the shared Ant Design theme.
            </Typography.Paragraph>
            <Space>
              <Typography.Text strong>Strong</Typography.Text>
              <Typography.Text type="secondary">Secondary</Typography.Text>
              <Typography.Text type="danger">Error</Typography.Text>
            </Space>
          </Flex>
        </AppCard>
      </section>

      <section>
        <Typography.Title level={2}>Components</Typography.Title>
        <Flex vertical gap={32}>
          <AppCard title="Buttons">
            <Flex wrap gap={12}>
              <AppButton title="Primary" isPrimary />
              <AppButton title="Secondary" />
              <AppButton title="Outlined" isOutline />
              <AppButton title="Warning" isWarning />
              <AppButton title="Disabled" isPrimary isDisabled />
            </Flex>
          </AppCard>

          <AppCard title="Cat loader">
            <Space align="center">
              <CatLoader height="180px" />
            </Space>
          </AppCard>

          <AppCard title="Project cards">
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12} lg={8}>
                <AppCard
                  title="Portfolio"
                  description="A responsive portfolio built with React and Ant Design."
                  url="#"
                  isProject
                />
              </Col>
            </Row>
          </AppCard>
        </Flex>
      </section>
    </Flex>
  );
};

export default DesignSystem;
