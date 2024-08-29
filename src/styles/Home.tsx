import styled, { css } from "styled-components";

const Intro = styled.div`
  width: 100%;
  height: calc(100vh - 100px);
  margin: 0;
  display: flex;
  justify-content: space-between;
  // padding-left: 50px;
  align-items: center;
`;

const IntroContent = styled.div`
  width: auto;
  height: 350px;
  margin-left: 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;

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
  max-width: 40%;
`;

const IntroText = styled.div`
  height: 50%;
  color: #fff;
  display: flex;
  align-items: start;
  padding: 20px;
  font-size: 27px;

  > pre {
    margin: 0;
  }

  &:first-child {
    align-items: end;
    font-size: 70px;
    line-height: 70px;
    position: relative;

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

  /* Show the slide when it's the visible one */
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
  background-color: #fff;
  margin: 200px 0;
  padding: 80px 20px;

  background-image: url(${({ background }) => background});
  background-size: calc(100% - 790px) auto; /* Fit image height to container */
  background-repeat: no-repeat; /* Only show the image once */
  background-position: calc(100% - 100px) center;
`;

const SlideContent = styled.div`
  height: auto;
  width: calc(100% - 200px);
  display: flex;
  padding: 20px 100px;
`;

const Image = styled.img<{ isSlide?: boolean }>`
  width: ${({ isSlide }) => (isSlide ? "380" : "550")}px;
  margin-right: 100px;
`;

const SlideText = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  > div pre {
    text-wrap: wrap;
    font-size: 17px;

    &:first-child {
      font-size: 27px;
      margin: 0;
      padding-bottom: 10px;
      border-bottom: 1px solid #000;
    }
  }

  > button {
    width: 160px;
    padding: 10px 0;
    background-color: #fffcea;
    border: none;
    border-radius: 20px;
    box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
    font-size: 17px;
  }
`;

const ProductText = styled.div`
  width: 100%;

  > pre {
    text-wrap: wrap;
    font-size: 17px;
    text-align: justify;

    &:first-child {
      font-size: 27px;
      margin: 0;
      padding-bottom: 10px;
    }
  }
`

export {
  Intro,
  IntroContent,
  IntroShape,
  IntroText,
  Gallery,
  ImageSlide,
  ContentContainer,
  SlideContent,
  Image,
  SlideText,
  ProductText,
};
