import { ReactNode, Component } from "react";

import Navigation from "../components/Navigation";

import { LayoutContainer } from "../styles/main";

interface LayoutProps {
  children: ReactNode;
  backgroundImage: string;
}

class Layout extends Component<LayoutProps> {
  render() {
    return (
      <LayoutContainer backgroundImage={this.props.backgroundImage}>
        <Navigation />
        
        {this.props.children}
      </LayoutContainer>
    );
  }
}

export default Layout;
