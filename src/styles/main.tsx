import styled from "styled-components";
import { NavLink as RouterNavLink } from "react-router-dom";

// Layout

const LayoutContainer = styled.div<{ backgroundImage?: string }>`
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
    #29185a,
    #4e1f6f,
    #762381,
    #9f248f
  );

  &:before {
    content: "";
    background-image: url(${({ backgroundImage }) => backgroundImage});
    background-size: contain;
    background-repeat: no-repeat;
    position: absolute;
    top: 0px;
    right: 0px;
    bottom: 0px;
    left: 0px;
    opacity: 0.15;
  }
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
  //   background-color: rgba(255, 255, 255, 0.4);
  z-index: 999;
`;

const NavBackground = styled.img`
  height: 100%;
  width: 100%;
  opacity: 0.25;
`;

const NavContent = styled.div<{ showBackground?: boolean }>`
  position: absolute;
  top: 0;
  // background-color: red;
  width: 100%;
  height: ${({ showBackground }) => (showBackground ? "45px" : "55px")};
  height: 100%;
  display: flex;

  transition: height 0.4s ease, opacity 0.3s ease;
`;

const NavList = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  padding: 0 40px;
`;

const StyledNavLink = styled(RouterNavLink)<{ showBackground?: boolean }>`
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
  // background-color: red;

  &.active {
    color: #00189f;
    background-color: #fff; /* Active item background color */
    box-shadow: 
    inset -3px -5px 10px rgba(0, 0, 0, 0.25), /* First inner shadow */
    inset 3px 5px 10px rgba(0, 0, 0, 0.25);
  }

  &:hover {
    color: #00189f;
    background-color: #fff; /* Active item background color */
    box-shadow: 
    inset -3px -5px 10px rgba(0, 0, 0, 0.25), /* First inner shadow */
    inset 3px 5px 10px rgba(0, 0, 0, 0.25);
  }
`;

const NavLogo = styled.img<{ showBackground?: boolean }>`
  left; 50%;
  transition: height 0.4s ease, opacity 0.3s ease;
  height: ${({ showBackground }) => (showBackground ? "45px" : "55px")};
  width: auto;
  margin: 0 30px;
  filter: drop-shadow(2px 2px 2px rgba(0, 0, 0, 0.5));
  flex: 0 1 auto;
  display: flex;
    justify-content: center;
    align-items: center;
`;

const NavLeft = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  justify-content: flex-start;
  display: flex;
  align-items: center;
  justify-content: space-around;
`;

const NavRight = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  justify-content: flex-end;
  display: flex;
  align-items: center;
  justify-content: space-around;
`;

export {
  LayoutContainer,
  NavBigContainer,
  NavBackground,
  NavContent,
  NavList,
  StyledNavLink,
  NavLogo,
  NavLeft,
  NavRight,
};
