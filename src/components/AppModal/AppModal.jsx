import { Avatar, Card, Flex, Modal, Typography } from "antd";
import { ArrowRightOutlined, ExportOutlined } from "@ant-design/icons";
import AppButton from "../AppButton/AppButton";
import "./AppModal.scss";

const AppModal = ({ open, project, onClose }) => {
  const descriptionItems = Array.isArray(project?.description)
    ? project.description.filter(Boolean)
    : [project?.description].filter(Boolean);
  const developers = Array.isArray(project?.developers)
    ? project.developers.map((developer) => ({
        name: developer.projectDeveloperName || developer.name,
        designation:
          developer.projectDeveloperDesignation || developer.designation,
        image: developer.projectDeveloperImage || developer.image,
      }))
    : [];
  const projectUrl =
    project?.url && project.url !== "#" ? project.url : undefined;
  const projectImage = project?.image ? (
    <div
      role="img"
      aria-label={`${project.title} project preview`}
      className="project-modal__image"
      style={{ backgroundImage: `var(--${project.image}-img)` }}
    />
  ) : null;

  return (
    <Modal
      open={open}
      onCancel={onClose}
      title={project?.title || "Project details"}
      footer={null}
      width="80vw"
      style={{ maxWidth: "calc(100vw - 24px)" }}
      centered
      destroyOnHidden
      styles={{
        content: {
          height: "90vh",
          display: "flex",
          flexDirection: "column",
        },
        body: {
          flex: 1,
          minHeight: 0,
          maxHeight: "none",
          overflowY: "auto",
        },
      }}
    >
      <div className="project-modal">
        {projectImage && (
          <div className="project-modal__visual">
            {projectUrl ? (
              <a
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title}`}
                className="project-modal__image-link"
              >
                {projectImage}
              </a>
            ) : (
              projectImage
            )}
          </div>
        )}

        {descriptionItems.length > 0 && (
          <section className="project-modal__description">
            <Typography.Title level={5} style={{ margin: 0 }}>
              About this project
            </Typography.Title>
            <Flex vertical gap={10}>
              {descriptionItems.map((item, index) => (
                <Flex
                  key={`${project?.title || "project"}-detail-${index}`}
                  align="flex-start"
                  gap={10}
                >
                  <ArrowRightOutlined className="project-modal__bullet" />
                  <Typography.Text type="secondary">{item}</Typography.Text>
                </Flex>
              ))}
            </Flex>
          </section>
        )}

        {projectUrl ? (
          <AppButton
            title="Visit live project"
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            isPrimary
            isMedium
            icon={<ExportOutlined />}
            iconPlacement="end"
            className="project-modal__visit"
          />
        ) : (
          <Typography.Text
            type="secondary"
            className="project-modal__unavailable"
          >
            Live project link unavailable
          </Typography.Text>
        )}

        {developers.length > 0 && (
          <Card
            size="small"
            title="Project team"
            className="project-modal__team"
          >
            <div className="project-modal__developers">
              {developers.map((developer, index) => (
                <div
                  key={`${developer.name}-${index}`}
                  className="project-modal__developer"
                >
                  <Avatar
                    shape="square"
                    size={64}
                    className="project-modal__developer-image"
                    style={{
                      border: "1px solid var(--color-border)",
                      backgroundImage: `var(--${
                        developer.image && developer.image !== "#"
                          ? developer.image
                          : "man"
                      }-img)`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundRepeat: "no-repeat",
                      backgroundColor: "var(--color-surface-muted)",
                    }}
                  />
                  <div className="project-modal__developer-info">
                    <Typography.Text
                      strong
                      className="project-modal__developer-name"
                    >
                      {developer.name}
                    </Typography.Text>
                    {developer.designation && (
                      <Typography.Text
                        type="secondary"
                        className="project-modal__developer-designation"
                      >
                        {developer.designation}
                      </Typography.Text>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </Modal>
  );
};

export default AppModal;
