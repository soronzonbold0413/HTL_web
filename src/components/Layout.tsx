import { ReactNode, Component } from "react";

import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

import { LayoutContainer } from "../styles/main";

interface LayoutProps {
  children: ReactNode;
}

class Layout extends Component<LayoutProps> {
  render() {
    return (
      <LayoutContainer>
        <Navigation />
        {this.props.children}
        <a href="/fuckitttttt">fking testttttt</a>
        <Footer />
      </LayoutContainer>
    );
  }
}

export default Layout;
