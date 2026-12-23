import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { Flex, Layout } from "antd";
import Topbar from "./components/Topbar/Topbar";
import Footer from "./components/Footer/Footer";
import CatLoader from "./components/CatLoader/CatLoader";
import BackToTop from "./components/BackToTop/BackToTop";
import PageNotFound from "./pages/PageNotFound/PageNotFound";

const Home = lazy(() => import("./pages/Home/Home"));
const DesignSystem = lazy(() => import("./pages/DesignSystem/DesignSystem"));
const PageLoader = () => (
  <Flex align="center" justify="center" style={{ minHeight: "60vh" }}>
    <CatLoader height="220px" />
  </Flex>
);

const App = () => {
  return (
    <Layout className="app" style={{ minHeight: "100vh" }}>
      <Topbar />
      <Layout.Content style={{ flex: "1 0 auto" }}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/design-system" element={<DesignSystem />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Suspense>
      </Layout.Content>
      <Footer />
      <BackToTop />
    </Layout>
  );
};
export default App;
