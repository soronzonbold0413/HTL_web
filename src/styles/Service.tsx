import styled from "styled-components";

const ServiceContainer = styled.div`
  width: calc(100% - 200px);
  height: auto;
  padding: 0 100px;
  display: flex;
  justify-content: space-evenly;
  margin: 50px 0 100px 0;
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

  > img {
    width: 150px;
    height: auto;
    margin-bottom: 20px;
  }

  > p {
    width: calc(100% - 20px);
    text-align: center;
    position: relative;
    padding: 20px 10px;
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

export { ServiceContainer, Service };
