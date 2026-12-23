import { DownloadOutlined } from "@ant-design/icons";
import { Button, Tooltip } from "antd";

const AppButton = ({
  id = "",
  title = "",
  tooltip,
  ariaLabel,
  icon,
  iconPlacement,
  type = "button",
  onClick,
  isPrimary = false,
  isDisabled = false,
  isLoading = false,
  isSpiner = false,
  isFillMode = false,
  isWarning = false,
  isSmall = false,
  isMedium = false,
  isOutline = false,
  isDownload = false,
  className = "",
  ...buttonProps
}) => {
  const button = (
    <Button
      {...buttonProps}
      id={id || undefined}
      htmlType={type}
      aria-label={
        ariaLabel || title || buttonProps["aria-label"] || undefined
      }
      disabled={isDisabled}
      loading={isLoading || isSpiner}
      block={isFillMode}
      danger={isWarning}
      size={isSmall ? "small" : isMedium ? "middle" : "large"}
      type={isPrimary || isWarning ? "primary" : "default"}
      variant={isOutline ? "outlined" : undefined}
      icon={isDownload ? <DownloadOutlined /> : icon}
      iconPlacement={isDownload ? "end" : iconPlacement}
      onClick={onClick}
      className={className}
    >
      {title}
    </Button>
  );

  return tooltip ? <Tooltip title={tooltip}>{button}</Tooltip> : button;
};
export default AppButton;
