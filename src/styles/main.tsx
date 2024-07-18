import styled from "styled-components";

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
  opacity: 0.4;
`;

const NavContent = styled.div<{ showBackground?: boolean }>`
  position: absolute;
  top: 0;
  background-color: red;
  width: 100%;
  height: ${({ showBackground }) => (showBackground ? "45px" : "55px")};
  
  transition: height 0.4s ease, opacity 0.3s ease;
`;

const NavLogo = styled.img<{ showBackground?: boolean }>`
  transition: height 0.4s ease, opacity 0.3s ease;
  height: ${({ showBackground }) => (showBackground ? "40px" : "50px")};
  widht: auto;
  filter: drop-shadow(2px 2px 2px rgba(0, 0, 0, 0.5));
`;

const NavList = styled.div`
  height: 100%;
  display: flex;
  align-items: center;

  > a {
    margin-right: 0px;
    color: white;
    text-decoration: none;
    height: 100%;
    display: flex;
    align-items: center;
    border-bottom: 1px solid transparent;
    padding: 0 20px;
    transition: box-shadow 0.3s ease;
    text-shadow: 2px 2px 2px rgba(0, 0, 0, 0.5);

    background-image: linear-gradient(
      rgba(255, 255, 255, 1),
      rgba(255, 255, 255, 0)
    );
    background-size: 0% 0.1em;
    background-position-y: 100%;
    background-position-x: 0%;
    background-repeat: no-repeat;
    transition: background-size 0.2s ease-in-out;

    &:hover {
      background-size: 100% 0.1em;
    }
  }
`;

export { LayoutContainer, NavBigContainer, NavBackground, NavContent, NavLogo, NavList };
