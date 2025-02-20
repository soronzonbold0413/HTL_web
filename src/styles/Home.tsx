import styled, { css } from "styled-components";
import { media } from "./utils";

const Intro = styled.div`
  width: 100%;
  height: calc(100vh - 100px);
  margin: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;

  ${media.tablet`
    height: auto;
    margin: 100px 0 100px 0;
  `}

  ${media.tablet`
    margin: 50px 0 50px 0;
  `}
`;

const IntroContent = styled.div`
  width: calc(60% - 50px);
  height: 350px;
  margin-left: 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;

  ${media.tablet`
    height: 250px;
  `}

  ${media.phone`
    margin-left: 20px;
    height: 200px;
  `}

  &:before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 1px;
    background: linear-gradient(to bottom, transparent, white, transparent);
  }
`;

const IntroShape = styled.img`
  height: auto;
  width: 40%;
  object-fit: contain;
`;

const IntroText = styled.div`
  height: 50%;
  color: #fff;
  display: flex;
  align-items: start;
  padding: 20px;
  font-size: clamp(16px, 2vw, 30px);
  max-width: 833px;

  > pre {
    margin: 0;
    letter-spacing: 0.1em;
  }

  &:first-child {
    align-items: end;
    font-size: clamp(23px, 5vw, 70px);
    position: relative;
    max-width: 100%;

    &:before {
      content: "";
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 1px;
      background: linear-gradient(to right, white, transparent);
    }
  }
`;

const Gallery = styled.div`
  height: 600px;
  width: 100%;
  margin: 100px 0;
  clip-path: polygon(
    0 15%,
    33% 0,
    66% 15%,
    100% 0,
    100% 85%,
    66% 100%,
    33% 85%,
    0 100%
  );
  overflow: hidden;
  position: relative;

  ${media.tablet`
    height: 500px;
  `}

  ${media.phone`
    height: 300px;
    margin: 50px 0;
  `}
`;

const ImageSlide = styled.div<{ visible: boolean }>`
  position: absolute;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-image: url(${(props) => props.theme.imageUrl});
  opacity: 0;
  transition: opacity 1s ease-in-out;

  ${({ visible }) =>
    visible &&
    css`
      opacity: 1;
    `}
`;

// Slideshow & Content
const ContentContainer = styled.div<{ background?: string }>`
  height: auto;
  width: calc(100% - 40px);
  background-color: #f8f8ff;
  margin: 200px 0;
  padding: 50px 20px;
  box-shadow: rgba(14, 30, 37, 0.4) 0px 0px 30px 10px;

  background-image: url(${({ background }) => background});
  background-repeat: no-repeat;
  background-position: calc(100% - 100px) center;
  background-size: auto 90%;

  ${media.tablet`
    margin: 100px 0;
    background-position: calc(100% - 50px) center;
  `}

  ${media.phone`
    padding: 30px 20px;
    background-position: center;
  `}
`;

const SlideContent = styled.div`
  height: auto;
  width: calc(100% - 200px);
  display: flex;
  padding: 30px 100px;

  ${media.tablet`
    width: calc(100% - 100px);
    padding: 0px 50px;
  `}

  ${media.phone`
    flex-direction: column;
    align-items: center;
  `}
`;

const SlideImage = styled.img`
  width: 380px;
  object-fit: cover;
  margin-right: 100px;
  border-radius: 20px;
  box-shadow: rgba(0, 0, 0, 0.16) 0px 5px 10px, rgba(0, 0, 0, 0.23) 0px 5px 10px;

  ${media.tablet`
    width: 300px;
    margin-right: 50px;
  `}

  ${media.phone`
    width: 200px;
    margin-right: 0;
    margin-bottom: 50px;
  `}
`;

const Image = styled(SlideImage)`
  width: 450px;

  ${media.tablet`
    width: 350px;
  `}

  ${media.phone`
    width: 90%;
    margin-bottom: 50px;
  `}
`;

const SlideText = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  flex-direction: column;

  > div pre {
    text-wrap: wrap;
    font-size: clamp(16px, 2vw, 23px);

    &:first-child {
      font-size: clamp(16px, 3vw, 30px);
      margin: 0;
      padding-bottom: 10px;
      border-bottom: 1px solid #000;
    }

    &:last-child {
      text-align: justify;
    }
  }
`;

const ProductText = styled.div`
  width: 100%;

  > pre {
    text-wrap: wrap;
    font-size: clamp(16px, 2vw, 23px);
    text-align: justify;

    &:first-child {
      font-size: clamp(16px, 3vw, 30px);
      margin: 0;
      padding-bottom: 10px;
    }
  }
`;

export {
  Intro,
  IntroContent,
  IntroShape,
  IntroText,
  Gallery,
  ImageSlide,
  ContentContainer,
  SlideContent,
  SlideImage,
  Image,
  SlideText,
  ProductText,
};
