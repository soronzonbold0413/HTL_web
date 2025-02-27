import styled, { keyframes } from "styled-components";
import { media } from "./utils";

const Intro = styled.div`
  width: 100%;
  height: calc(100vh - 100px);
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #fff;

  > h1 {
    margin: 50px;
    text-transform: uppercase;

    ${media.phone`
      margin: 30px;
    `}
  }

  ${media.tablet`
    height: auto;
    margin-bottom: 50px;
  `}
`;

const IntroContent = styled.div`
  width: 100%;
  height: 70%;
  display: flex;
  align-items: center;
  justify-content: center;

  ${media.tablet`
    flex-direction: column;
  `}
`;

const IntroImage = styled.img`
  height: auto;
  width: 45%;
  margin-right: 60px;
  -webkit-filter: drop-shadow(-30px 30px 1px rgba(0, 0, 0, 0.3));
  filter: drop-shadow(-30px 30px 1px rgba(0, 0, 0, 0.3));

  ${media.tablet`
    margin: 0;
    width: 60%;
  `}

  ${media.phone`
    width: 80%;
  `}
`;

const IntroText = styled.div`
  width: 35%;
  display: flex;
  align-items: start;
  padding: 0px;
  font-size: clamp(16px, 2vw, 23px);
  position: relative;

  ${media.tablet`
    width: auto;
    padding: 20px 40px 0 40px;
  `}

  > pre {
    margin: 0;
    text-wrap: wrap;
    text-align: center;
    margin: 30px 0;
    text-align: justify;
    text-align-last: center;
  }

  &:before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: calc(100% - 100px);
    height: 1px;
    margin: 0 50px;
    background: linear-gradient(to right, transparent, white, transparent);
  }
`;

const Legend = styled.div`
  margin-bottom: 100px;
  padding-left: 50px;
  display: flex;
  align-items: center;
  border: 0.5px solid #fff;
  border-radius: 20px;

  ${media.phone`
    margin-bottom: 50px;
    width: calc(100% - 140px);
    flex-wrap: wrap;
    justify-content: space-evenly;
    padding: 10px 30px;
  `}
`;

const Start = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: #ef4839;
  z-index: 2;
`;

const End = styled(Start)`
  background-color: #57c9dc;
`;

const Continue = styled(Start)`
  border-radius: 0;
  background-color: #57c9dc;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
`;

const TimelineContainer = styled.div`
  height: auto;
  width: 100%;
  padding: 0;
`;

// Timeline List

const ListContainer = styled.div`
  width: calc(100% - 100px);
  height: auto;
  margin: 0 50px 50px 50px;

  ${media.phone`
    width: calc(100% - 40px);
    margin: 0 20px 50px 20px;
  `}
`;

const ListItem = styled.div`
  width: 100%;
  display: flex;
  align-items: center;

  ${media.phone`
    flex-direction: column;
    align-items: start;
  `}

  > p {
    margin: 10px 20px;
    color: #fff;
    text-align: justify;

    ${media.phone`
      margin-top: 0;
    `}
  }
`;

const ListYear = styled.div`
  display: flex;
  align-items: center;

  > h3 {
    margin: 20px 20px;
    color: #fff;
    text-align: justify;
  }

  > p {
    margin: 15px 50px 15px 20px;

    ${media.phone`
      margin: 5px 20px 5px 20px`}
  }
`;

const StatusShape = styled.div`
  display: flex;
  align-items: center;
`;

const Line = styled.div`
  height: 1px;
  width: 40px;
  background-color: #fff;
  flex: 1;
  margin: 0 -1px;
  z-index: 1;
`;

const StatisticsContainer = styled.div`
  background-color: rgba(234, 237, 255, 0.7);
  max-width: 100%;
  height: auto;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: 40px;
  color: #00189f;

  > p {
    font-size: clamp(20px, 2vw, 36px);
    text-align: center;
    margin-bottom: 0;

    > pre {
      text-wrap: wrap;
      margin: 20px;
    }
  }

  > img {
    height: 110px;
    position: absolute;
    left: 50px;
    top: -50px;

    ${media.phone`
      height: 70px;
      left: 30px;
      top: -30px;
    `}
  }
`;

const GenerationContainer = styled.div<{ center?: boolean }>`
  height: auto;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: ${({ center }) => (center ? "center" : "end")};
  font-size: clamp(16px, 2vw, 23px);
  margin-top: ${({ center }) => center && "50"}px;

  > pre {
    margin-left: 50px;
    text-wrap: wrap;
    text-align: justify;
    width: 50%;

    ${media.phone`
      margin-left: 20px;
    `}
  }
`;

const ImageContainer = styled.div<{
  isCentered?: boolean;
  noMargin?: boolean;
  backgroundImage?: string;
}>`
  position: relative;
  height: 200px;
  width: 200px;
  margin: ${({ noMargin }) => (noMargin ? 0 : "0 50")}px;
  display: flex;
  justify-content: ${({ isCentered }) => (isCentered ? "center" : "end")};
  align-items: ${({ isCentered }) => (isCentered ? "center" : "end")};

  ${media.phone`
    height: 100px;
    width: 100px;
  `}

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url(${({ backgroundImage }) => backgroundImage});
    background-repeat: no-repeat;
    background-size: 100%;
    opacity: 0.1;
    z-index: 1;
  }

  > img {
    height: 130px;
    z-index: 2;
    opacity: 1;

    ${media.phone`
      height: 50px;
    `}
  }
`;

const Generation = styled.div`
  height: fit-content;
  width: calc(100% - 350px);

  ${media.tablet`
    width: calc(100% - 300px);
  `}

  ${media.phone`
    width: calc(100%);
  `}

  > p {
    background-color: rgb(0, 24, 159, 0.2);
    font-size: clamp(16px, 2vw, 23px);
    padding: 10px 20px;

    &:first-child {
      background-color: rgb(0, 24, 159, 0.1);
    }

    &:last-child {
      background-color: rgb(0, 24, 159, 0.3);
    }
  }
`;

const GenderContainer = styled.div<{ backgroundImage?: string }>`
  width: 100%;
  height: fit-content;
  position: relative;
  margin-top: 50px;
  display: flex;
  justify-content: space-evenly;
  align-items: center;

  &::before {
    content: "";
    position: absolute;
    z-index: 1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url(${({ backgroundImage }) => backgroundImage});
    background-size: 100% 100%;
    background-position: center;
    background-repeat: no-repeat;
    opacity: 0.7;
    z-index: 1;
  }
`;

const GenderText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  z-index: 2;
  font-size: clamp(20px, 4vw, 40px);

  > p {
    font-size: clamp(16px, 2vw, 23px);
    margin-top: 0;
  }
`;

const BonusContainer = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  margin: 50px 0 30px 0;
  justify-content: space-evenly;
  flex-wrap: wrap;
`;

const Bonus = styled.div`
  width: 40%;
  display: flex;
  justify-content: center;
  align-items: center;

  ${media.phone`
    width: auto;
    flex-direction: column;
    padding: 0 20px 20px 20px;
  `}

  > img {
    height: 100px;
    margin-right: 30px;

    ${media.phone`
      height: 50px;
      margin: 0;
    `}
  }

  > p {
    font-size: clamp(16px, 2vw, 23px);
    text-align: justify;
    text-align-last: center;

    ${media.phone`
      width: 100%;
    `}
  }
`;

const PartnerContainer = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: white;
`;

const scrollAnimation = keyframes`
  0% {
    transform: translateX(0);  /* Start at the beginning */
  }
  100% {
    transform: translateX(-50%);  /* Scroll by 50%, which is one full set of images */
  }
`;

const Scroll = styled.div`
  width: 100%;
  overflow: hidden;
  margin: 50px 0 100px 0;
  background-color: rgba(255, 255, 255, 0.4);
  -webkit-mask: linear-gradient(
    90deg,
    transparent,
    white 10%,
    white 90%,
    transparent
  );
  mask: linear-gradient(90deg, transparent, white 10%, white 90%, transparent);

  ${media.phone`
    margin: 50px 0;
  `}
`;

const ScrollInner = styled.ul`
  padding-block: 1rem;
  display: flex;
  gap: 2rem;
  width: fit-content;
  flex-wrap: nowrap;
  animation: ${scrollAnimation} 20s linear infinite;

  margin: 0;
  padding-inline: 0;
  list-style: none;
`;

const PartnerImage = styled.img`
  height: 100px;
  max-width: 150px;
  object-fit: contain;
  margin: 20px 100px;

  ${media.tablet`
    height: 70px;
    max-width: 100px;
    margin: 20px 50px;
  `}

  ${media.phone`
    height: 50px;
    margin: 20px;
  `}
`;

export {
  Intro,
  IntroContent,
  IntroImage,
  IntroText,
  Legend,
  Start,
  End,
  Continue,
  TimelineContainer,
  ListContainer,
  ListItem,
  ListYear,
  StatusShape,
  Line,
  StatisticsContainer,
  GenerationContainer,
  ImageContainer,
  Generation,
  GenderContainer,
  GenderText,
  BonusContainer,
  Bonus,
  PartnerContainer,
  Scroll,
  ScrollInner,
  PartnerImage,
};
