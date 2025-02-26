import styled from "styled-components";
import { media } from "./utils";

const ServiceContainer = styled.div`
  width: calc(100% - 200px);
  height: auto;
  padding: 0 100px;
  display: flex;
  justify-content: space-evenly;
  margin: 50px 0 100px 0;
  flex-wrap: wrap;

  > a {
    text-decoration: none;
  }

  ${media.phone`
    width: calc(100% - 40px);
    padding: 0 20px;
    margin: 0;
  `}
`;

const Service = styled.div`
  width: 200px;
  height: auto;
  padding-top: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #fff;
  border-radius: 20px;
  border: 1px solid rgb(255, 255, 255, 0);
  transition: all 0.5s ease;
  margin: 0 10px;

  ${media.phone`
    width: 160px;
  `}

  > img {
    width: 150px;
    height: auto;
    margin-bottom: 20px;

    ${media.phone`
      width: 80px;
    `}
  }

  > p {
    width: calc(100% - 20px);
    text-align: center;
    position: relative;
    padding: 20px 0px;
    margin: 0;

    &:before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 1px;
      background: linear-gradient(to right, white, transparent);
      transition: width 0.5s ease;
    }
  }

  &:hover {
    background-color: rgb(0, 24, 159, 0.3);
    border: 1px solid #fff;

    > p:before {
      width: 0;
    }
  }
`;

// Cellular

const DescContainer = styled.div`
  width: calc(100% - 400px);
  height: auto;
  padding: 50px 200px 300px 200px;
  font-size: clamp(16px, 2vw, 23px);

  ${media.tablet`
    width: calc(100% - 100px);
    padding: 0 50px 50px 50px;
  `}
`;

const TextContainer = styled.div`
  position: relative;
  width: 350px;
  height: fit-content;
  margin: 100px 0 0 -50px;
  z-index: 99;

  ${media.phone`
    margin: 50px 0 0 -30px;
  `}
`;

const CellularContainer = styled.div`
  width: calc(100% - 300px);
  height: auto;
  padding: 0 150px;
  margin-bottom: 200px;
  display: flex;
  justify-content: start;
  align-items: center;

  ${media.tablet`
    width: calc(100% - 200px);
    margin-bottom: 100px;
    padding: 0 100px;
  `}

  ${media.phone`
    width: calc(100% - 100px);
    margin-bottom: 50px;
    padding: 0 50px;
  `}

  > img {
    height: 600px;
    width: 500px;
    object-fit: cover;
    object-position: center;
    display: block;
    filter: drop-shadow(-10px 5px 4px rgb(0, 0, 0, 0.3));
    border-radius: 20px;

    ${media.tablet`
      height: 400px;
      width: 300px;
    `}

    ${media.phone`
      height: 200px;
      width: 150px;
    `}
  }

  &:nth-child(even) {
    flex-direction: row-reverse;
    justify-content: end;
    > img {
      filter: drop-shadow(10px 5px 4px rgb(0, 0, 0, 0.3));
    }

    > ${TextContainer} {
      margin: 100px -50px 0 0;
    }
  }
`;

const BlurOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 26, 165, 0.8);
  filter: blur(5px);
  border-radius: 10px;
  z-index: 0;
`;

const InnerContainer = styled.div`
  position: relative;
  z-index: 1;
  width: calc(100% - 60px);
  height: 100%;
  padding: 30px;
  border-radius: 10px;
  filter: none;

  ${media.phone`
    width: calc(100% - 30px);
    padding: 15px;
  `}
`;

const AvatarContainer = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  justify-content: center;
  margin-bottom: 200px;
  flex-wrap: wrap;

  ${media.tablet`
    margin-bottom: 100px;
    width: calc(100% - 100px);
    padding: 0 50px;
  `}

  ${media.phone`
    margin-bottom: 50px;
  `}

  > img {
    height: 300px;
    margin-right: 50px;

    ${media.tablet`
      height: 200px;
    `}

    ${media.phone`
      height: 150px;
      margin: 0 20px 20px 20px;
    `}
  }
`;

const AvatarTextContainer = styled.div`
  width: 450px;
  height: auto;
  text-align: justify;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const ButtonContainer = styled.div`
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: space-between;
  margin-top: 20px;

  > button {
    &:first-child {
      margin-right: 10px;
    }
  }
`;

// Automation

const DescWithImage = styled.div`
  position: relative;
  width: 100%;
  height: 130px;
  display: flex;
  align-items: center;
  margin: 50px 0;

  ${media.phone`
    height: 150px;
    margin: 20px;
  `}

  > img {
    position: absolute;
    top: 0;
    left: 0;
    height: 130px;
    width: 80%;
    z-index: 0;

    ${media.phone`
      width: 90%;
      height: 150px;
    `}
  }

  &:nth-child(3) {
    justify-content: end;
    margin: 50px 0 150px 0;

    ${media.phone`
      margin: 30px 0;
    `}

    > img {
      transform: scaleX(-1);
      right: 0;
      left: unset;
    }
  }
`;

const DescTextContainer = styled.div`
  width: 80%;
  height: auto;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;

  > p {
    width: 70%;
    margin: 0 350px 0 50px;

    ${media.tablet`
      margin: 0 250px 0 50px;
    `}

    ${media.phone`
      margin: 0 60px 0 0px;
    `}
  }
`;

const RightDescTextContainer = styled(DescTextContainer)`
  > p {
    margin: 0 50px 0 350px;

    ${media.tablet`
      margin: 0 50px 0 250px;
    `}
    ${media.phone`
      margin: 0 0px 0 60px;
    `}
  }
`;

const AdvantageContainer = styled.div<{ background?: string }>`
  width: 100%;
  height: 650px;
  margin: 50px 0 200px 0;
  background-image: url(${({ background }) => background});
  background-repeat: no-repeat;
  background-size: cover;
  display: flex;
  align-items: end;

  ${media.tablet`
    flex-direction: column;
    height: auto;
    margin: 50px 0 100px 0;
  `}
`;

const Text = styled.div`
  width: 100%;
  height: 200px;
  clip-path: polygon(0 35%, 100% 0, 100% 100%, 0 100%);
  background: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #000;

  ${media.tablet`
    height: 150px;
    clip-path: polygon(0 0, 100% 0, 100% 100%, 35% 100%);
  `}

  > pre {
    margin-top: 50px;
    text-wrap: wrap;
    width: 70%;
    font-size: clamp(16px, 2vw, 20px);

    ${media.tablet`
      margin: 0 50px 0 100px;
    `}
  }
`;

const Advantage = styled.div`
  width: 20%;
  height: 100%;
  border-right: 1px solid #000;
  display: flex;
  align-items: end;

  ${media.tablet`
    width: 350px;
    height: 20%;
    border-right: none;
  `}

  ${media.phone`
    width: 250px;
  `}

  &:last-child {
    border: none;
  }

  &:nth-child(even) {
    > ${Text} {
      clip-path: polygon(0 0, 100% 35%, 100% 100%, 0 100%);

      ${media.tablet`
        clip-path: polygon(35% 0, 100% 0, 100% 100%, 0 100%);
      `}
    }
  }
`;

const Border = styled.div`
  width: 100%;
  height: auto;
  border-bottom: 1px solid #000;
  display: flex;
  justify-content: end;

  &:last-child {
    border: none;
  }

  &:nth-child(even) {
    > ${Advantage} ${Text} {
      clip-path: polygon(0 0, 100% 35%, 100% 100%, 0 100%);

      ${media.tablet`
        clip-path: polygon(35% 0, 100% 0, 100% 100%, 0 100%);
      `}
    }
  }
`;

export {
  ServiceContainer,
  Service,
  DescContainer,
  CellularContainer,
  TextContainer,
  BlurOverlay,
  InnerContainer,
  AvatarContainer,
  AvatarTextContainer,
  ButtonContainer,
  DescWithImage,
  DescTextContainer,
  RightDescTextContainer,
  AdvantageContainer,
  Text,
  Advantage,
  Border,
};
