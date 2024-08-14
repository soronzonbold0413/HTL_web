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
  font-size: 30px;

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
  background-color: red;
  margin: 50px 0;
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

const Slide = styled.div<{ visible: boolean }>`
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

export { Intro, IntroContent, IntroShape, IntroText, Gallery, Slide };
