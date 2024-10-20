import "./App.css";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./containers/Home";
import About from "./containers/About";
import HR from "./containers/HR";
import Services from "./containers/Service";
import Contact from "./containers/Contact";

// import Home from "./containers/Home";
// import About from "./containers/About";
// import HR from "./containers/HR";
// import Contact from "./containers/Contact";
// // import Blog from "./containers/Blog";
// import AdminPage from "./containers/Admin";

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
        path="/service"
        element={
          <Layout>
            <Services />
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
