import styled, { keyframes } from "styled-components";

const ProcessContainer = styled.div`
  width: 100%;
  height: auto;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;

  > h1 {
    color: #fff;
    margin: 50px;
    text-transform: uppercase;
  }
`;

const Progress = styled.div`
  width: calc(100% - 160px);
  height: auto;
  margin: 80px;
  padding-top: 100px;
  background-color: rgb(47, 47, 138, 0.5);
  border-radius: 50px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  color: #00189f;
`;

const StepContainer = styled.div`
  position: relative;
  width: calc(30% - 40px);
  height: auto;
  margin: 0 30px 140px 30px;
`;

const Step = styled.div`
  width: calc(100% - 40px);
  height: 100%;
  padding: 20px;
  background-color: #eaedff;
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

  position: absolute;
  right: -20px;
  top: -20px;
  z-index: 2;
`;

const TitleContainer = styled.div`
  width: 100%;
  display: flex;

  > img {
    height: 60px;
  }
`;

const Title = styled.div`
  height: 60px;
  border-bottom: 1px #00189f solid;
  display: flex;
  align-items: center;
  margin-left: 10px;

  > p {
    margin: 0;
  }
`;

export {
  ProcessContainer,
  Progress,
  StepContainer,
  Step,
  Number,
  TitleContainer,
  Title,
};
