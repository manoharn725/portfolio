import Lottie from "lottie-react";
import catLoaderAnimation from "../../assets/cat-loader.json";

const CatLoader = ({ height = "322px" }) => (
  <div
    style={{
      height,
      width: height,
      filter: "drop-shadow(0px 50px 20px rgba(0, 0, 0, 0.2))",
    }}
  >
    <Lottie animationData={catLoaderAnimation} loop />
  </div>
);

export default CatLoader;
