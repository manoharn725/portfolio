import { useTypewriter } from "react-simple-typewriter";
import {
  Avatar,
  Col,
  Divider,
  Flex,
  Row,
  Space,
  Tag,
  Timeline,
  Tooltip,
  Typography,
} from "antd";
import {
  GithubOutlined,
  InstagramOutlined,
  LinkedinOutlined,
  MailOutlined,
} from "@ant-design/icons";
import AppButton from "../../components/AppButton/AppButton";
import AppCard from "../../components/AppCard/AppCard";
import resume from "../../assets/manohar-resume.pdf";
import { useTheme } from "../../context/Theme/useThemeContext";
import { education } from "../../utils/educationInfo";
import {
  experience,
  getDesignationDuration,
  getExperienceTotal,
} from "../../utils/experienceInfo";
import { miniProjects } from "../../utils/miniProjectsInfo";
import { projects } from "../../utils/projectsInfo";
import { skills } from "../../utils/skillsInfo";
import { socialIcons } from "../../utils/socialIconsInfo";
import "./Home.scss";

const socialIconMap = {
  github: GithubOutlined,
  linkedin: LinkedinOutlined,
  gmail: MailOutlined,
  instagram: InstagramOutlined,
};

const profileDescription =
  "Full-Stack Developer with 3 years of experience specializing in frontend development using React.js, JavaScript, TypeScript, and modern web technologies. Skilled in building high-performance, responsive, and scalable user interfaces, Micro Frontend architecture, reusable components, state management using Redux Toolkit and Context API, and frontend performance optimization. Experienced in backend development using Node.js, Express.js, and RESTful APIs, along with PostgreSQL database management, including role-based access control and user permission management. Adept at developing production-ready applications with maintainable architecture and seamless API integration.";

const SectionHeading = ({ id, eyebrow, children }) => (
  <Flex vertical gap={6} style={{ marginBottom: 24 }}>
    {eyebrow && (
      <Typography.Text
        type="secondary"
        style={{
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          fontSize: 12,
        }}
      >
        {eyebrow}
      </Typography.Text>
    )}
    <Typography.Title id={id} level={2} style={{ margin: 0 }}>
      {children}
    </Typography.Title>
  </Flex>
);

const Home = () => {
  const { isDarkTheme } = useTheme();
  const [text] = useTypewriter({
    words: [
      "Frontend Developer",
      "React & TypeScript",
      "Backend: Node.js & PostgreSQL",
      "Full-Stack Developer",
    ],
    loop: 0,
    typeSpeed: 85,
    deleteSpeed: 40,
    delaySpeed: 1400,
  });
  const experienceItems = [...experience].reverse();

  return (
    <Flex
      vertical
      gap={72}
      style={{
        width: "100%",
        maxWidth: 1200,
        margin: "0 auto",
        padding: "56px clamp(16px, 5vw, 48px) 80px",
      }}
    >
      <section
        className="home-hero"
        aria-labelledby="intro-title"
        style={{
          minHeight: "calc(100svh - 200px)",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Row align="middle" gutter={[48, 36]}>
          <Col xs={24} md={13} className="home-hero__copy">
            <Flex vertical gap={22}>
              <Tag className="home-hero__availability">
                <span aria-hidden="true" className="home-hero__availability-dot" />
                Available for opportunities
              </Tag>
              <div className="home-hero__identity">
                <Typography.Text className="home-hero__greeting">
                  Hello, I&apos;m
                </Typography.Text>
                <Typography.Title
                  id="intro-title"
                  level={1}
                  className="home-hero__name"
                >
                  Manohar N
                </Typography.Title>
              </div>
              <Typography.Title
                level={2}
                className="home-hero__role"
                aria-live="off"
              >
                {text}
                <span aria-hidden="true" className="home-hero__cursor">
                  |
                </span>
              </Typography.Title>
              <Typography.Paragraph
                type="secondary"
                className="home-hero__summary"
              >
                I build thoughtful, responsive web experiences with React and
                TypeScript, backed by full-stack experience with Node.js and
                PostgreSQL.
              </Typography.Paragraph>

              <Space wrap size={12} className="home-hero__actions">
                <AppButton
                  title="Download résumé"
                  isPrimary
                  isMedium
                  isDownload
                  href={resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Manohar-N-Resume.pdf"
                />
                <AppButton
                  title="View projects"
                  isOutline
                  isMedium
                  href="#projects-title"
                />
              </Space>

              <div className="home-hero__socials">
                <Typography.Text type="secondary">
                  Connect with me
                </Typography.Text>
                <Space wrap size={10}>
                  {socialIcons.map(({ icon, label, url }) => {
                    const SocialIcon = socialIconMap[icon];
                    if (!SocialIcon) return null;

                    return (
                      <Tooltip
                        key={icon}
                        title={label}
                        color="#ffffff"
                        styles={{
                          container: {
                            color: "#000000",
                            backgroundColor: "#ffffff",
                          },
                        }}
                      >
                        <span>
                          <AppButton
                            shape="circle"
                            icon={<SocialIcon />}
                            isSmall
                            href={url}
                            target={
                              url.startsWith("http") ? "_blank" : undefined
                            }
                            rel={
                              url.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            aria-label={`Visit ${label}`}
                          />
                        </span>
                      </Tooltip>
                    );
                  })}
                </Space>
              </div>
            </Flex>
          </Col>
          <Col xs={24} md={11}>
            <div
              className="home-hero__visual"
              role="img"
              aria-label="Manohar's profile illustration"
              style={{
                backgroundImage: `var(--${
                  isDarkTheme ? "dark" : "light"
                }-theme-avatar-img)`,
              }}
            />
          </Col>
        </Row>
      </section>

      <section id="about" aria-labelledby="about-title">
        <SectionHeading id="about-title" eyebrow="A little about me">
          About
        </SectionHeading>
        <AppCard>
          <Typography.Paragraph
            style={{ margin: 0, fontSize: 16, lineHeight: 1.9 }}
          >
            {profileDescription}
          </Typography.Paragraph>
        </AppCard>
      </section>

      <section aria-labelledby="experience-title">
        <SectionHeading id="experience-title" eyebrow="Where I&apos;ve worked">
          Experience
        </SectionHeading>
        <AppCard hoverable={false}>
          <Flex vertical>
            {experienceItems.map(
              (
                { companyUrl, companyLogo, companyName, designation },
                companyIndex
              ) => (
                <div key={companyName}>
                  {companyIndex > 0 && (
                    <Divider
                      style={{
                        margin: "16px 0",
                        borderColor: "var(--color-border)",
                      }}
                    />
                  )}
                  <Flex align="flex-start" gap={16}>
                    <a
                      href={companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${companyName} website`}
                      style={{ flexShrink: 0, lineHeight: 0 }}
                    >
                      <Avatar
                        role="img"
                        aria-label={`${companyName} logo`}
                        shape="square"
                        size={48}
                        style={{
                          backgroundImage: `var(--${companyLogo}-img)`,
                          backgroundSize: "contain",
                          backgroundPosition: "center",
                          backgroundRepeat: "no-repeat",
                          backgroundColor: "var(--color-surface)",
                          borderRadius: 8,
                        }}
                      />
                    </a>
                    <Flex vertical gap={12} style={{ flex: 1, minWidth: 0 }}>
                      <Flex
                        align="center"
                        justify="space-between"
                        gap={12}
                        wrap
                      >
                        <Typography.Text
                          style={{ fontSize: 16, fontWeight: 500 }}
                        >
                          {companyName}
                        </Typography.Text>
                        <Tag color="default" style={{ margin: 0 }}>
                          {getExperienceTotal({ designation })}
                        </Tag>
                      </Flex>
                      <Timeline
                        items={designation.map(
                          (
                            {
                              designationTitle,
                              designationDurationFromDate,
                              designationDurationEndDate,
                              officeLocation,
                              officeWorkSystem,
                            },
                            index
                          ) => ({
                            key: `${companyName}-${designationTitle}-${index}`,
                            dot: (
                              <span
                                aria-hidden="true"
                                style={{
                                  display: "block",
                                  width: 6,
                                  height: 6,
                                  borderRadius: "50%",
                                  backgroundColor: "var(--color-text-secondary)",
                                }}
                              />
                            ),
                            content: (
                              <Flex vertical gap={4}>
                                <Typography.Text strong>
                                  {designationTitle}
                                </Typography.Text>
                                <Typography.Text type="secondary">
                                  {designationDurationFromDate} -{" "}
                                  {designationDurationEndDate} ·{" "}
                                  {getDesignationDuration({
                                    designationDurationFromDate,
                                    designationDurationEndDate,
                                  })}
                                </Typography.Text>
                                <Typography.Text type="secondary">
                                  {officeLocation} · {officeWorkSystem}
                                </Typography.Text>
                              </Flex>
                            ),
                          })
                        )}
                      />
                    </Flex>
                  </Flex>
                </div>
              )
            )}
          </Flex>
        </AppCard>
      </section>

      <section aria-labelledby="projects-title">
        <SectionHeading id="projects-title" eyebrow="Selected work">
          Projects
        </SectionHeading>
        <Row gutter={[20, 20]}>
          {[...projects].reverse().map(
            (
              {
                projectIcon,
                projectImage,
                peojectUrl,
                projectTitle,
                projectDescription,
                projectDevelopers,
              },
              index
            ) => (
              <Col xs={24} sm={12} lg={8} key={`${projectTitle}-${index}`}>
                <AppCard
                  icon={projectIcon}
                  image={projectImage}
                  url={peojectUrl}
                  title={projectTitle}
                  description={projectDescription}
                  developers={projectDevelopers}
                  isProject
                />
              </Col>
            )
          )}
        </Row>
      </section>

      <section aria-labelledby="mini-projects-title">
        <SectionHeading id="mini-projects-title" eyebrow="Experiments and side projects">
          Mini Projects
        </SectionHeading>
        <Row gutter={[20, 20]}>
          {[...miniProjects].reverse().map(
            (
              {
                projectIcon,
                projectImage,
                peojectUrl,
                projectTitle,
                projectDescription,
              },
              index
            ) => (
              <Col xs={24} sm={12} lg={8} key={`${projectTitle}-${index}`}>
                <AppCard
                  icon={projectIcon}
                  image={projectImage}
                  url={peojectUrl}
                  title={projectTitle}
                  description={projectDescription}
                  isProject
                />
              </Col>
            )
          )}
        </Row>
      </section>

      <section aria-labelledby="skills-title">
        <SectionHeading id="skills-title" eyebrow="Tools and technologies">
          Tools I Use
        </SectionHeading>
        <Row gutter={[12, 12]}>
          {skills.map(({ skill, skillUrl }) => (
            <Col xs={12} sm={8} md={6} lg={4} key={skill}>
              <Tooltip title={`Learn about ${skill}`}>
                <a
                  href={skillUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  <AppCard
                    hoverable
                    size="small"
                    style={{ height: "100%", textAlign: "center" }}
                  >
                    <Flex vertical align="center" gap={12}>
                      <Avatar
                        shape="square"
                        size={44}
                        style={{
                          backgroundImage: `var(--${skill}-img)`,
                          backgroundSize: "contain",
                          backgroundPosition: "center",
                          backgroundRepeat: "no-repeat",
                          backgroundColor: "transparent",
                        }}
                      />
                      <Typography.Text strong>{skill}</Typography.Text>
                    </Flex>
                  </AppCard>
                </a>
              </Tooltip>
            </Col>
          ))}
        </Row>
      </section>

      <section aria-labelledby="education-title">
        <SectionHeading id="education-title" eyebrow="Learning and growth">
          Education
        </SectionHeading>
        <Row gutter={[20, 20]}>
          {[...education].reverse().map(
            ({ schoolIcon, schoolImage, schoolName, course, schoolUrl }, index) => (
              <Col xs={24} sm={12} lg={8} key={`${schoolName}-${index}`}>
                <AppCard
                  icon={schoolIcon}
                  image={schoolImage}
                  url={schoolUrl}
                  title={schoolName}
                  description={course}
                  isEducation
                />
              </Col>
            )
          )}
        </Row>
      </section>
    </Flex>
  );
};

export default Home;
