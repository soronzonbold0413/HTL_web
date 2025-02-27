import styled from "styled-components";
import { media } from "./utils";

const InfoContainer = styled.div`
  width: calc(100% - 200px);
  height: 400px;
  background: #f3fffe;
  clip-path: polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%);
  margin-bottom: 200px;
  padding: 0 100px 80px 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000;
  font-size: clamp(16px, 2vw, 23px);

  ${media.tablet`
    height: 300px;
    width: calc(100% - 100px);
    padding: 0 50px 50px 50px;
    margin-bottom: 100px;
  `}

  ${media.phone`
    margin-bottom: 50px;
  `}

  @media (max-width: 500px) {
    flex-direction: column;
    height: auto;
    width: calc(100% - 60px);
    padding: 20px 30px 50px 30px;
  }

  > img {
    height: 250px;
    margin-right: 100px;
    border-radius: 10px;

    ${media.tablet`
      height: 200px;
      margin-right: 50px;
    `}

    ${media.phone`
      height: 100px;
    `}
  }

  > p {
    max-width: 530px;
    height: fit-content;
    text-align: justify;
  }
`;

const MapContainer = styled.div`
  width: calc(100% - 100px);
  height: auto;
  background: rgb(0, 26, 165, 0.4);
  border-radius: 30px;
  margin-bottom: 200px;

  ${media.tablet`
    margin-bottom: 100px;
  `}

  ${media.phone`
    width: calc(100% - 50px);
    margin-bottom: 50px;
  `}

  > img {
    width: calc(100% - 100px);
    margin: 50px;

    ${media.phone`
      width: calc(100% - 40px);
      margin: 20px;
    `}
  }
`;

const Application = styled.img`
  width: 100%;
  heightL auto;
  margin-bottom: 200px;

  ${media.tablet`
    margin-bottom: 100px;
  `}

  ${media.phone`
    margin-bottom: 50px;
  `}
`;

// Water

const WaterDesc = styled.div`
  position: relative;
  width: calc(100% - 200px);
  margin-bottom: 200px;
  display: flex;

  ${media.tablet`
    margin-bottom: 100px;
  `}

  > p {
    font-size: 25px;
    text-align: justify;
    margin-top: 50px;
  }

  > img {
    width: 50%;
    height: auto;
    object-fit: contain;
    margin-right: -100px;
  }
`;

const AdvantageContainer = styled.div`
  width: 100%;
  height auto;
  margin-bottom: 200px;

  ${media.tablet`
    margin-bottom: 100px;
  `}
`;

const Text = styled.div`
  width: 500px;
  height: 100%;
  margin; 0;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 35% 100%);
  background: rgb(0, 26, 165, 0.7);
  display: flex;
  align-items: center;

  > pre {
    text-wrap: wrap;
    font-size: 18px;
    margin-left: 160px;
    width: 290px;
  }
`;

const Advantage = styled.div<{ background?: string }>`
  width: 100%;
  height: 400px;
  background-image: url(${({ background }) => background});
  background-repeat: no-repeat;
  background-size: cover;

  display: flex;
  justify-content: end;

  ${media.tablet`
    height: 300px;
  `}

  &:nth-child(even) {
    > ${Text} {
      clip-path: polygon(35% 0, 100% 0, 100% 100%, 0 100%);
    }
  }
`;

// Wash

const WashInfo = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 200px;

  ${media.tablet`
    margin-bottom: 100px;
  `}
`;

const Info = styled.div`
  width: calc(26% - 20px);
  height: auto;
  background: #daf8ff;
  border-radius: 20px 0 0 20px;
  z-index: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #00189f;
  padding: 30px 10px;

  ${media.tablet`
    padding-top: 10px;
  `}

  > p {
    padding: 0 30px 30px 30px;

    ${media.tablet`
      padding: 0 10px 10px 10px;
    `}
  }

  &:nth-child(2) {
    background: #f3fffe;
    height: auto;
    border-radius: 20px;
    box-shadow: 0px 10px 10px 5px rgba(0, 0, 0, 0.4);
    z-index: 1;

    ${media.tablet`
      padding-top: 30px;
    `}

    > p {
      padding: 30px 20px;

      ${media.tablet`
        padding: 10px;
      `}
    }
  }

  &:last-child {
    border-radius: 0 20px 20px 0;
  }
`;

const Logo = styled.img`
  height: 70px;
  width: fit-content;

  ${media.tablet`
    height: 50px;
  `}
`;

const InfoImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;

  ${media.tablet`
    height: 150px;
  `}
`;

const SlideContainer = styled.div`
  height: auto;
  width: calc(100% - 80px);
  background-color: #fff;
  margin: 100px 0;
  padding: 30px 40px 80px 40px;

  ${media.tablet`
    padding: 30px 40px 50px 40px;
  `}
`;

const DesignContainer = styled.div`
  width: calc(100% - 200px);
  height: fit-content;
  display: flex;
  flex-direction: column;
  justify-content: start;
  padding: 0 100px;
  font-size: 22px;
  color: #00189f;

  ${media.tablet`
    width: calc(100% - 100px);
    padding: 0 50px;
  `}

  > img {
    height: 400px;
    object-fit: cover;
    margin-top: 30px;
    border-radius: 20px;

    ${media.tablet`
      height: 300px;
    `}
  }
`;

const LayoutHeader = styled.div`
  > h1 {
    margin-bottom: 0;
  }

  > p {
    font-size: 25px;
  }
`;

const LayoutContainer = styled.div`
  width: calc(100% - 200px);
  height: auto;
  padding: 20px 100px;
  display: flex;
  justify-content: start;

  ${media.tablet`
    flex-direction: column;
  `}

  > img {
    width: calc(60% - 50px);
    height: auto;
    margin-right: 50px;
    object-fit: contain;

    ${media.tablet`
      width: 100%;
      margin: 0;
    `}
  }
`;

const List = styled.div`
  width: 40%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  ${media.tablet`
    width: 100%;
    margin-top: 50px;
  `}

  > p {
    width: calc(100% - 20px);
    text-align: start;
    padding: 3px 10px;
    background: rgb(255, 255, 255, 0.3);
    margin: 5px 0;
  }
`;

const LayoutDesc = styled.p`
  max-width: 800px;
  margin: 0 100px 200px 100px;

  ${media.tablet`
    margin: 0 100px 100px 100px;
  `}
`;

export {
  InfoContainer,
  MapContainer,
  Application,
  WaterDesc,
  AdvantageContainer,
  Advantage,
  Text,
  WashInfo,
  Info,
  Logo,
  InfoImage,
  SlideContainer,
  DesignContainer,
  LayoutHeader,
  LayoutContainer,
  List,
  LayoutDesc,
};
