import { Flex, Typography } from "antd";
import Lottie from "lottie-react";
import { useNavigate } from "react-router-dom";
import pageNotFoundAnimation from "../../assets/404cat.json";
import AppButton from "../../components/AppButton/AppButton";

const PageNotFound = () => {
  const navigate = useNavigate();

  return (
    <Flex
      className="container container__center"
      vertical
      align="center"
      justify="center"
      gap={12}
      style={{ minHeight: "calc(100vh - var(--topbar-height))" }}
    >
      <Typography.Title level={2} style={{ margin: 0 }}>
        Oops! are you lost!
      </Typography.Title>
      <Typography.Title level={2} style={{ margin: 0 }}>
        404
      </Typography.Title>
      <Typography.Text>Page Not Found</Typography.Text>
      <AppButton
        title="Go Back Home"
        isPrimary
        onClick={() => navigate("/")}
      />

      <div
        role="img"
        aria-label="Cat illustration"
        style={{
          width: 322,
          height: 322,
          transform: "rotate(90deg)",
          position: "fixed",
          left: 0,
          top: 0,
        }}
      >
        <Lottie
          animationData={pageNotFoundAnimation}
          loop={false}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
    </Flex>
  );
};

export default PageNotFound;
