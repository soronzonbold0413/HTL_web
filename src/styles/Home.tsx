import styled from "styled-components";

const Intro = styled.div`
  width: 100%;
  height: calc(100vh - 100px);
  margin: 0;
  display: flex;
  justify-content: space-between;
  padding-left: 50px;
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

export { Intro, IntroContent, IntroShape, IntroText };
