import styled from "styled-components";
import { media } from "./utils";

const BigContainer = styled.div`
  width: 100%;
  height: auto;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: #fff;

  > pre h1,
  h1 {
    max-width: 900px;
    margin: 50px;
    text-transform: uppercase;
    text-wrap: wrap;

    ${media.phone`
      margin: 30px;
    `}
  }
`;

const BackgroundContainer = styled.div<{ hasEvenSpace?: boolean }>`
  width: calc(100% - 160px);
  height: auto;
  margin: 80px;
  padding-top: 100px;
  background-color: rgb(47, 47, 138, 0.5);
  border-radius: 50px;
  display: flex;
  flex-wrap: wrap;
  justify-content: ${({ hasEvenSpace }) =>
    hasEvenSpace ? "space-evenly" : "center"};
  color: #00189f;

  ${media.tablet`
    width: calc(100% - 100px);
    margin: 0 50px 50px 50px;
    padding-top: 50px;
  `}

  ${media.phone`
    background-color: rgb(47, 47, 138, 0);
  `}
`;

const StepContainer = styled.div`
  position: relative;
  width: calc(33% - 60px);
  height: auto;
  margin: 0 30px 140px 30px;

  ${media.tablet`
    width: calc(50% - 60px);
    margin: 0 30px 100px 30px;
  `}

  ${media.phone`
    width: 100%;
    margin: 0 0 100px 0;
  `}
`;

const Step = styled.div`
  width: calc(100% - 40px);
  height: 100%;
  padding: 20px;
  background-color: #f8f8ff;
  clip-path: polygon(
    0 0,
    100% 0,
    100% calc(100% - 40px),
    calc(100% - 40px) 100%,
    0 100%
  );

  > p {
    text-align: justify;
    margin: 30px 0 0 0;
  }
`;

const Number = styled.div`
  height: 40px;
  width: 40px;
  border-radius: 50%;
  background-color: #4b37ca;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
  font-weight: bold;

  position: absolute;
  right: -20px;
  top: -20px;
  z-index: 2;
`;

const TitleContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;

  > img {
    height: 60px;

    ${media.phone`
      height: 50px;
    `}
  }
`;

const Title = styled.div`
  height: 60px;
  width: 100%;
  border-bottom: 1px #00189f solid;
  display: flex;
  align-items: center;
  margin-left: 10px;
  text-align: start;

  > p {
    margin: 0;
  }
`;

const Content = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  flex-direction: column;
  align-items: start;
  text-align: justify;
`;

const Job = styled.div`
  width: calc(40% - 80px);
  height: auto;
  padding: 20px 40px;
  margin-bottom: 100px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: #f8f8ff;
  clip-path: polygon(
    0 0,
    100% 0,
    100% calc(100% - 50px),
    calc(100% - 50px) 100%,
    0 100%
  );

  > ${Content} ul {
    padding-left: 15px;
  }

  > ${Content} p.with-border {
    border-bottom: 1px solid #00189f;
    margin: 10px 0;
    padding: 10px 0;
    text-align: left;
  }

  ${media.tablet`
    width: calc(100% - 180px);
    margin-bottom: 50px;
  `}

  ${media.phone`
    width: 100%;
    padding: 20px;
  `}
`;

const EmptyText = styled.p`
  color: #fff;
  margin: 0 0 100px 0;

  ${media.tablet`
    margin-bottom: 50px;
  `}
`;

export {
  BigContainer,
  BackgroundContainer,
  StepContainer,
  Step,
  Number,
  TitleContainer,
  Title,
  Job,
  Content,
  EmptyText,
};
