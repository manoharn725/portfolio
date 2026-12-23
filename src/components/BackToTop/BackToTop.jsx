import { useEffect, useState } from "react";
import { UpOutlined } from "@ant-design/icons";
import AppButton from "../AppButton/AppButton";

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [bottomOffset, setBottomOffset] = useState(24);

  useEffect(() => {
    const updatePosition = () => {
      setIsVisible(window.scrollY > 320);

      const footer = document.querySelector("footer");
      if (!footer) {
        setBottomOffset(24);
        return;
      }

      const footerTop = footer.getBoundingClientRect().top;
      setBottomOffset(
        Math.max(24, Math.round(window.innerHeight - footerTop + 24))
      );
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);

    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: "fixed",
        right: "clamp(16px, 5vw, 72px)",
        bottom: bottomOffset,
        zIndex: 1100,
      }}
    >
      <AppButton
        ariaLabel="Back to top"
        icon={<UpOutlined />}
        shape="circle"
        isPrimary
        isMedium
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      />
    </div>
  );
};

export default BackToTop;
