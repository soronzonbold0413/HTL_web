import styled, { css, keyframes } from "styled-components";
import { NavLink as RouterNavLink } from "react-router-dom";
import { media } from "./utils";

// Layout

const LayoutContainer = styled.div`
  height: auto;
  width: 100%;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  background-image: linear-gradient(
    to right bottom,
    #000f42,
    #000f42,
    #29185a,
    #4e1f6f,
    #762381,
    #9f248f
  );
`;

// Navigation

const NavBigContainer = styled.div<{ showBackground?: boolean }>`
  height: ${({ showBackground }) => (showBackground ? "70px" : "85px")};
  width: calc(100% - 20px);
  margin: 10px;
  position: fixed;
  top: 0;
  left: 0;
  transition: height 0.4s ease, opacity 0.3s ease;
  z-index: 9999;

  ${media.phone`
    height: 60px;
  `}
`;

const NavBackground = styled.img`
  height: 100%;
  width: 100%;
  opacity: 0.25;
`;

const NavContent = styled.div<{ showBackground?: boolean }>`
  position: absolute;
  top: 0;
  width: 100%;
  height: 100%;
  display: flex;
  background: rgb(255, 255, 255, 0.4);
  transition: height 0.4s ease, opacity 0.3s ease;

  clip-path: url(#clipPath);
  backdrop-filter: blur(10px);

  ${media.tablet`
    clip-path: none;
    border-radius: 30px;
  `}

  ${media.phone`
    border-radius: 20px;
  `}
`;

const NavList = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  padding: 0 40px;
  justify-content: space-between;

  ${media.phone`
    padding: 0 20px;
  `}
`;

const NavLink = styled(RouterNavLink)`
  -webkit-tap-highlight-color: transparent;
`;

const StyledNavLink = styled(NavLink)<{ showBackground?: boolean }>`
  margin-right: 0px;
  color: white;
  text-decoration: none;
  height: 100%;
  display: flex;
  align-items: center;
  margin-bottom: ${({ showBackground }) => (showBackground ? "25px" : "30px")};
  padding: 5px 10px;
  border-radius: 15px;
  transition: box-shadow 0.3s ease;
  text-shadow: 2px 2px 2px rgba(0, 0, 0, 0.5);

  &.active {
    color: #00189f;
    background-color: #fff; /* Active item background color */
    box-shadow: inset -3px -5px 10px rgba(0, 0, 0, 0.25),
      inset 3px 5px 10px rgba(0, 0, 0, 0.25);
  }

  &:hover {
    color: #00189f;
    background-color: #fff; /* Active item background color */
    box-shadow: inset -3px -5px 10px rgba(0, 0, 0, 0.25),
      inset 3px 5px 10px rgba(0, 0, 0, 0.25);
  }
`;

const NavLogo = styled.img<{ showBackground?: boolean; noMargin?: boolean }>`
  left; 50%;
  transition: height 0.4s ease, opacity 0.3s ease;
  height: ${({ showBackground }) => (showBackground ? "45px" : "55px")};
  margin: ${({ noMargin }) => (noMargin ? 0 : "0 70px")};
  filter: drop-shadow(2px 2px 2px rgba(0, 0, 0, 0.5));
  flex: 0 1 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  
  ${media.phone`
    height: 40px;
  `}
`;

const NavLeft = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  justify-content: flex-center;
  display: flex;
  align-items: center;
  justify-content: space-around;

  ${media.tablet`
    display: none;
  `}
`;

const NavRight = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  justify-content: flex-end;
  display: flex;
  align-items: center;
  justify-content: space-around;

  ${media.tablet`
    display: none;
  `}
`;

const MobileMenuIcon = styled.img<{ showBackground?: boolean }>`
  height: ${({ showBackground }) => (showBackground ? "35px" : "45px")};
  width: auto;
  display: none;
  cursor: pointer;
  transition: height 0.4s ease, opacity 0.3s ease;
  filter: drop-shadow(2px 2px 2px rgba(0, 0, 0, 0.5));

  ${media.tablet`
    display: block;
  `}

  ${media.phone`
    height: 35px;
  `}
`;

const slideIn = keyframes`
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
`;

const slideOut = keyframes`
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(100%);
  }
`;

const MobileMenuContainer = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: -10px;
  right: -10px;
  height: 100vh;
  width: 30%;
  padding-top: 100px;
  background-color: #262262;
  box-shadow: -2px 0 5px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 20px;
  transform: ${({ isOpen }) => (isOpen ? "translateX(0)" : "translateX(100%)")};
  animation: ${({ isOpen }) => (isOpen ? slideIn : slideOut)} 0.3s forwards;
  z-index: 999;
  display: none;
clear
  ${media.tablet`
    display: block;
  `}

  ${media.phone`
    width: 40%;
  `}
`;

const MobileNavLink = styled(StyledNavLink)`
  height: auto;
  margin-bottom: 30px;
`;

// Language toggle switch

const Label = styled.label<{ showBackground?: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  color: #fff;

  margin-bottom: ${({ showBackground }) => (showBackground ? "25px" : "30px")};

  -webkit-tap-highlight-color: transparent;
`;

const Switch = styled.div<{ checked?: boolean }>`
  position: relative;
  width: 40px;
  height: 20px;
  background: transparent;
  background-size: contain;
  border-radius: 20px;
  box-shadow: inset 1px 4px 6px 1px rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(0, 0, 0, 0.2);
  padding: 2px;
  transition: 300ms all;
  display: flex;
  align-items: center;
  justify-content: ${({ checked }) => (checked ? "start" : "end")};

  &:before {
    transition: 300ms all;
    content: "";
    position: absolute;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    box-shadow: 2px 2px 2px 0px rgba(0, 0, 0, 0.35);
    top: 50%;
    left: ${({ checked }) => (checked ? "23px" : "3px")};
    background: white;
    transform: translate(0, -50%);
  }

  span {
    font-size: x-small;
    padding: 0 2px;
    text-shadow: 2px 2px 2px rgba(0, 0, 0, 0.5);
  }
`;

const Input = styled.input`
  opacity: 0;
  position: absolute;
`;

// Footer

const FooterContainer = styled.div`
  height: auto;
  width; 100%;
  background-color: #f8f8ff;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 30px;
  border-radius: 40px 40px 0 0;
  z-index: 2;

  ${media.phone`
    flex-direction: column;
  `}
`;

const FooterSection = styled.div`
  width: auto;
  height: auto;
  color: #000;
  display: flex;
  flex-direction: column;

  > p {
    margin: 20px 0 0 0;

    &#location {
      margin: 0;
      border-bottom: 1px solid #000;

      > pre {
        text-wrap: wrap;
        max-width: 500px;

        ${media.phone`
          max-width: 100%;
        `}
      }
    }
  }

  > a {
    text-decoration: none;
    color: #000;
    margin-bottom: 5px;
    text-transform: uppercase;
    font-size: 12px;
    padding: 5px;

    &:hover {
      border-bottom: 1px solid #000;
      margin-bottom: 4px;
    }

    &:last-child {
      margin: 1px;

      &:hover {
        margin-bottom: 0px;
      }
    }
  }
`;

const RowContainer = styled.div`
  height: auto;
  width: auto;
  display: flex;
  align-items: center;
  flex-wrap: wrap;

  > a > img {
    margin: 20px 20px 10px 0;
    height: 35px;
  }
`;

const FooterLogo = styled.img`
  left; 50%;
  height: 65px;
  margin: 0;
  filter: drop-shadow(2px 2px 2px rgba(0, 0, 0, 0.5));
  flex: 0 1 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  
  ${media.phone`
    height: 60px;
  `}
`;

const Container = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
`;

// Page

const PageContainer = styled.div<{ backgroundImage?: string }>`
  width: 100%;
  min-height: 100vh;
  padding: 100px 0 0 0;
  margin: 0;
  z-index: 1;

  &:before {
    content: "";
    background-image: url(${({ backgroundImage }) => backgroundImage});
    background-size: cover;
    background-repeat: no-repeat;
    position: absolute;
    top: 0px;
    right: 0px;
    bottom: 0px;
    left: 0px;
    opacity: 0.15;
    z-index: -999;
  }
`;

const ContainerWithPadding = styled.div`\
  max-width: 100%;
  height: auto;
  padding: 50px 130px;

  ${media.tablet`
    padding: 50px;
  `}
`;

//Button

const Button = styled.button<{ margin?: string }>`
  width: fit-content;
  padding: 10px 20px;
  margin: ${({ margin }) => (margin ? margin : "0")};
  background-color: #ff7a00;
  border: none;
  border-radius: 20px;
  font-size: clamp(13px, 2vw, 16px);
  color: #fff;
  box-shadow: inset -3px -5px 10px rgba(0, 0, 0, 0.25),
    inset 3px 5px 10px rgba(0, 0, 0, 0.25);
  transition: background-color 0.3s ease;
  transition: color 0.3s ease;
  text-shadow: 2px 2px 2px rgba(0, 0, 0, 0.5);

  &:hover {
    color: #00189f;
    background-color: #fff;
    cursor: pointer;
  }
`;

// PopUp

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const Pop = styled.div`
  background-image: linear-gradient(
    to right bottom,
    #012087,
    #012087,
    #42288f,
    #6f2c9e,
    #9c2eab,
    #bf2eac
  );
  padding: 20px;
  border-radius: 8px;
  max-width: 500px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
`;

const CloseButton = styled.button`
  position: absolute;
  color: #fff;
  top: 10px;
  right: 10px;
  background: transparent;
  border: none;
  font-size: 16px;
  cursor: pointer;
`;

export {
  LayoutContainer,
  NavBigContainer,
  NavBackground,
  NavContent,
  NavList,
  NavLink,
  StyledNavLink,
  NavLogo,
  NavLeft,
  NavRight,
  MobileMenuIcon,
  MobileMenuContainer,
  MobileNavLink,
  Label,
  Switch,
  Input,
  FooterContainer,
  FooterSection,
  RowContainer,
  FooterLogo,
  Container,
  PageContainer,
  ContainerWithPadding,
  Button,
  Overlay,
  Pop,
  CloseButton,
};
