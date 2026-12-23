import { useState } from "react";
import { Avatar, Card, Flex, Tooltip, Typography } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import AppButton from "../AppButton/AppButton";
import AppModal from "../AppModal/AppModal";
import DeveloperModal from "../DeveloperModal/DeveloperModal";
import "./AppCard.scss";

const AppCard = ({
  children,
  title = "",
  image = "",
  icon = "man",
  description = [],
  url = "",
  developers = [],
  isProject = false,
  isEducation = false,
  cover,
  hoverable,
  className,
  style,
  ...cardProps
}) => {
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [selectedDeveloper, setSelectedDeveloper] = useState(null);

  if (children !== undefined) {
    return (
      <Card
        {...cardProps}
        title={title || undefined}
        cover={cover}
        hoverable={hoverable}
        className={className}
        style={style}
      >
        {children}
      </Card>
    );
  }

  const descriptionItems = Array.isArray(description)
    ? description.filter(Boolean)
    : [description].filter(Boolean);

  const projectUrl = url && url !== "#" ? url : undefined;
  const projectDevelopers = Array.isArray(developers) ? developers : [];

  if (isProject) {
    const projectCover = image ? (
      <button
        type="button"
        aria-label={`View ${title} project details`}
        onClick={() => setIsProjectModalOpen(true)}
        style={{
          display: "block",
          width: "100%",
          padding: 0,
          border: 0,
          background: "transparent",
          cursor: "pointer",
          lineHeight: 0,
        }}
      >
        <div
          aria-hidden="true"
          style={{
            minHeight: 180,
            aspectRatio: "16 / 9",
            backgroundImage: `var(--${image}-img)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundColor: "var(--color-surface-muted)",
          }}
        />
      </button>
    ) : null;

    return (
      <>
        <Card
          {...cardProps}
          className={["project-card", className].filter(Boolean).join(" ")}
          hoverable={hoverable ?? true}
          style={{ height: "100%", ...style }}
          cover={projectCover}
        >
          <Flex
            vertical
            gap={16}
            style={{
              height: "100%",
              minHeight: projectDevelopers.length > 0 ? 190 : 120,
            }}
          >
            <div className="project-card__summary">
              <Avatar
                shape="circle"
                size={30}
                className="project-card__icon"
                style={{
                  backgroundImage: `var(--${icon}-img)`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  backgroundColor: "var(--color-surface-muted)",
                }}
              />
              <Typography.Text strong className="project-card__title">
                {title}
              </Typography.Text>
              <Typography.Text
                type="secondary"
                className="project-card__description"
              >
                {descriptionItems[0] ? descriptionItems[0].slice(0, 100) : ""}
                <button
                  type="button"
                  aria-label={`More about ${title}`}
                  onClick={() => setIsProjectModalOpen(true)}
                  style={{
                    marginLeft: 4,
                    padding: 0,
                    border: 0,
                    background: "transparent",
                    color: "var(--color-secondary)",
                    font: "inherit",
                    fontWeight: 600,
                    cursor: "pointer",
                    textDecoration: "underline",
                    textUnderlineOffset: 3,
                    whiteSpace: "nowrap",
                  }}
                >
                  More...
                </button>
              </Typography.Text>
            </div>

            <Flex vertical gap={12} style={{ marginTop: "auto" }}>
              {projectDevelopers.length > 0 && (
                <Flex vertical gap={8}>
                  <Typography.Text strong style={{ fontSize: 12 }}>
                    Developers
                  </Typography.Text>
                  <Flex
                    align="center"
                    gap={6}
                    role="group"
                    aria-label={`${title} project team`}
                  >
                    {projectDevelopers.map((developer, index) => {
                      const name =
                        developer.projectDeveloperName || developer.name;
                      const developerImage =
                        developer.projectDeveloperImage || developer.image;

                      return (
                        <Tooltip
                          key={`${name || "developer"}-${index}`}
                          title={name}
                          color="#ffffff"
                          styles={{
                            container: {
                              color: "#000000",
                              backgroundColor: "#ffffff",
                            },
                          }}
                        >
                          <button
                            type="button"
                            aria-label={`View ${name || "developer"} details`}
                            onClick={() => setSelectedDeveloper(developer)}
                            className="project-card__developer-avatar"
                            style={{
                              display: "inline-flex",
                              padding: 0,
                              border: 0,
                              borderRadius: "50%",
                              background: "transparent",
                              cursor: "pointer",
                            }}
                          >
                            <Avatar
                              size={36}
                              style={{
                                border: "1px solid var(--color-border)",
                                backgroundImage: `var(--${
                                  developerImage && developerImage !== "#"
                                    ? developerImage
                                    : "man"
                                }-img)`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                backgroundColor: "var(--color-surface-muted)",
                              }}
                            />
                          </button>
                        </Tooltip>
                      );
                    })}
                  </Flex>
                </Flex>
              )}
              <AppButton
                title="Visit"
                isPrimary
                isSmall
                isFillMode
                isDisabled={!projectUrl}
                href={projectUrl}
                target={projectUrl ? "_blank" : undefined}
                rel={projectUrl ? "noopener noreferrer" : undefined}
              />
            </Flex>
          </Flex>
        </Card>

        {isProjectModalOpen && (
          <AppModal
            open
            project={{
              title,
              image,
              description: descriptionItems,
              developers,
              url,
            }}
            onClose={() => setIsProjectModalOpen(false)}
          />
        )}

        {selectedDeveloper && (
          <DeveloperModal
            open
            developer={selectedDeveloper}
            onClose={() => setSelectedDeveloper(null)}
          />
        )}
      </>
    );
  }

  if (isEducation) {
    return (
      <Card
        {...cardProps}
        className={["project-card", "education-card", className]
          .filter(Boolean)
          .join(" ")}
        hoverable={hoverable ?? true}
        style={{ height: "100%", ...style }}
        cover={
          image ? (
            <div
              role="img"
              aria-label={`${title} campus preview`}
              style={{
                minHeight: 180,
                aspectRatio: "16 / 9",
                backgroundImage: `var(--${image}-img)`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundColor: "var(--color-surface-muted)",
              }}
            />
          ) : null
        }
      >
        <Flex
          vertical
          justify="space-between"
          gap={20}
          style={{ height: "100%" }}
        >
          <div className="project-card__summary">
            <Avatar
              shape="circle"
              size={30}
              className="project-card__icon"
              style={{
                backgroundImage: `var(--${icon}-img)`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundColor: "var(--color-surface-muted)",
              }}
            />
            <Typography.Text strong className="project-card__title">
              {title}
            </Typography.Text>
            <Typography.Text
              type="secondary"
              className="project-card__description"
            >
              {descriptionItems.join(" ")}
            </Typography.Text>
          </div>

          <AppButton
            title="Visit"
            href={projectUrl}
            target={projectUrl ? "_blank" : undefined}
            rel={projectUrl ? "noopener noreferrer" : undefined}
            isPrimary
            isSmall
            isFillMode
            isDisabled={!projectUrl}
          />
        </Flex>
      </Card>
    );
  }

  return (
    <Card
      {...cardProps}
      className={className}
      hoverable={hoverable ?? true}
      style={{ height: "100%", ...style }}
      cover={
        image ? (
          <div
            role="img"
            aria-label={`${title} project preview`}
            style={{
              minHeight: 180,
              aspectRatio: "16 / 9",
              backgroundImage: `var(--${image}-img)`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundColor: "var(--color-surface-muted)",
            }}
          />
        ) : null
      }
    >
      <Flex
        vertical
        justify="space-between"
        gap={20}
        style={{ height: "100%" }}
      >
        <div>
          <Flex align="center" gap={12} style={{ marginBottom: 12 }}>
            <Avatar
              size={38}
              style={{
                backgroundImage: `var(--${icon}-img)`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundColor: "var(--color-surface-muted)",
              }}
            />
            <Typography.Title level={4} style={{ margin: 0 }}>
              {title}
            </Typography.Title>
          </Flex>

          <Flex vertical gap={4}>
            {descriptionItems.map((item, index) => (
              <Flex
                key={`${title}-description-${index}`}
                gap={8}
                align="flex-start"
                style={{ padding: "4px 0" }}
              >
                <ArrowRightOutlined
                  style={{
                    marginTop: 4,
                    color: "var(--color-secondary)",
                  }}
                />
                <Typography.Text type="secondary">{item}</Typography.Text>
              </Flex>
            ))}
          </Flex>
        </div>

        <AppButton
          title="Visit"
          href={projectUrl}
          target={projectUrl ? "_blank" : undefined}
          rel={projectUrl ? "noopener noreferrer" : undefined}
          isPrimary
          isFillMode
          isDisabled={!projectUrl}
        />
      </Flex>
    </Card>
  );
};

export default AppCard;
