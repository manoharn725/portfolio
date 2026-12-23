import {
  Avatar,
  Col,
  Divider,
  Flex,
  Layout,
  Row,
  Space,
  Typography,
} from "antd";
import {
  ArrowRightOutlined,
  GithubOutlined,
  InstagramOutlined,
  LinkedinOutlined,
  MailOutlined,
} from "@ant-design/icons";
import { socialIcons } from "../../utils/socialIconsInfo";
import AppButton from "../AppButton/AppButton";

const socialIconMap = {
  github: GithubOutlined,
  linkedin: LinkedinOutlined,
  gmail: MailOutlined,
  instagram: InstagramOutlined,
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Layout.Footer
      style={{
        padding: "44px clamp(16px, 5vw, 72px) 20px",
        borderTop: "1px solid var(--color-border)",
        background: "var(--color-surface-muted)",
      }}
    >
      <Flex
        vertical
        gap={22}
        style={{ maxWidth: 1200, margin: "0 auto", width: "100%" }}
      >
        <Row align="middle" justify="space-between" gutter={[24, 24]}>
          <Col xs={24} md={12}>
            <Flex align="center" gap={14}>
              <Avatar
                shape="square"
                size={44}
                style={{
                  background: "var(--color-primary)",
                  color: "var(--color-primary-contrast)",
                  fontWeight: 700,
                  borderRadius: 12,
                }}
              >
                MN
              </Avatar>
              <Flex vertical gap={2}>
                <Typography.Text
                  strong
                  style={{ fontSize: 18, lineHeight: 1.2 }}
                >
                  Manohar N
                </Typography.Text>
                <Typography.Text type="secondary">
                  Frontend Developer
                </Typography.Text>
              </Flex>
            </Flex>
          </Col>
          <Col xs={24} md={12}>
            <Flex align="center" justify="flex-end" gap={20} wrap>
              <Flex vertical gap={2} style={{ textAlign: "right" }}>
                <Typography.Text strong>Let&apos;s work together</Typography.Text>
                <Typography.Text type="secondary">
                  Have a project or opportunity?
                </Typography.Text>
              </Flex>
              <AppButton
                title="Get in touch"
                isPrimary
                href="mailto:manoharmanu725@gmail.com"
                icon={<ArrowRightOutlined />}
                iconPlacement="end"
              />
            </Flex>
          </Col>
        </Row>

        <Divider style={{ margin: 0, borderColor: "var(--color-border)" }} />

        <Row align="middle" justify="space-between" gutter={[16, 16]}>
          <Col xs={24} md={8}>
            <Typography.Text type="secondary">
              © {currentYear} Manohar N. All rights reserved.
            </Typography.Text>
          </Col>
          <Col xs={24} md={8}>
            <Flex justify="center">
              <Typography.Text type="secondary">
                Designed and built with React and Ant Design
              </Typography.Text>
            </Flex>
          </Col>
          <Col xs={24} md={8}>
            <Flex justify="flex-end">
              <Space size={8} aria-label="Social profiles">
                {socialIcons.map(({ icon, label, url }) => {
                  const SocialIcon = socialIconMap[icon];
                  if (!SocialIcon) return null;

                  return (
                    <AppButton
                      key={icon}
                      shape="circle"
                      icon={<SocialIcon />}
                      isOutline
                      isSmall
                      href={url}
                      target={url.startsWith("http") ? "_blank" : undefined}
                      rel={
                        url.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      ariaLabel={
                        label === "Email"
                          ? "Email Manohar"
                          : `Manohar on ${label}`
                      }
                    />
                  );
                })}
              </Space>
            </Flex>
          </Col>
        </Row>
      </Flex>
    </Layout.Footer>
  );
};

export default Footer;
