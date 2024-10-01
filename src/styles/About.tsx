import styled, { css } from "styled-components";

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
  }
`;

const IntroContent = styled.div`
  width: 100%;
  height: 70%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const IntroImage = styled.img`
  height: auto;
  width: 45%;
  margin-right: 60px;
  -webkit-filter: drop-shadow(-30px 30px 1px rgba(0, 0, 0, 0.3));
  filter: drop-shadow(-30px 30px 1px rgba(0, 0, 0, 0.3));
`;

const IntroText = styled.div`
  width: 35%;
  display: flex;
  align-items: start;
  padding: 0px;
  font-size: 23px;
  position: relative;

  > pre {
    margin: 0;
    text-wrap: wrap;
    text-align: center;
    margin-bottom: 40px;
  }

  &:before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 1px;
    background: linear-gradient(to right, transparent, white, transparent);
  }
`;

const TimelineContainer = styled.div`
  height: auto;
  width: 100%;
  margin-top: 20px;
  padding: 0;
`;


export { Intro, IntroContent, IntroImage, IntroText, TimelineContainer };
