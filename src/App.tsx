import "./App.css";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./containers/Home";
import About from "./containers/About";
import HR from "./containers/HR";
import Services from "./containers/Service";
import Cellular from "./containers/services/Cellular";
import Automation from "./containers/services/Automation";
import Products from "./containers/Products";
import Kiosk from "./containers/products/Kiosk";
import Water from "./containers/products/Water";
import Wash from "./containers/products/Wash";
import Contact from "./containers/Contact";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />
      <Route
        path="/about"
        element={
          <Layout>
            <About />
          </Layout>
        }
      />
      <Route
        path="/hr"
        element={
          <Layout>
            <HR />
          </Layout>
        }
      />
      <Route
        path="/services"
        element={
          <Layout>
            <Services />
          </Layout>
        }
      />
      <Route
        path="/services/cellular"
        element={
          <Layout>
            <Cellular
              serviceName="cellular"
              fileUrlMon="/files/introduction-mon.pdf"
              fileUrlEng="/files/introduction-eng.pdf"
              background="/images/service/cellular/background.png"
            />
          </Layout>
        }
      />
      <Route
        path="/services/construction"
        element={
          <Layout>
            <Cellular
              serviceName="construction"
              fileUrlMon="/files/introduction-mon.pdf"
              fileUrlEng="/files/introduction-eng.pdf"
              background="/images/service/construction/background.png"
            />
          </Layout>
        }
      />
      <Route
        path="/services/energy"
        element={
          <Layout>
            <Cellular
              serviceName="energy"
              fileUrlMon="/files/introduction-mon.pdf"
              fileUrlEng="/files/introduction-eng.pdf"
              background="/images/service/energy/background.png"
            />
          </Layout>
        }
      />
      <Route
        path="/services/automation"
        element={
          <Layout>
            <Automation />
          </Layout>
        }
      />
      <Route
        path="/products"
        element={
          <Layout>
            <Products />
          </Layout>
        }
      />
      <Route
        path="/products/kiosk"
        element={
          <Layout>
            <Kiosk />
          </Layout>
        }
      />
      <Route
        path="/products/water"
        element={
          <Layout>
            <Water />
          </Layout>
        }
      />
      <Route
        path="/products/wash"
        element={
          <Layout>
            <Wash />
          </Layout>
        }
      />
      <Route
        path="/products/camera"
        element={
          <Layout>
            <Cellular
              serviceName="camera"
              fileUrlMon="/files/introduction-mon.pdf"
              fileUrlEng="/files/introduction-eng.pdf"
              background="/images/product/camera/background.png"
            />
          </Layout>
        }
      />
      <Route
        path="/contact"
        element={
          <Layout>
            <Contact />
          </Layout>
        }
      />
    </Routes>
  );
}

export default App;
