import styled from "styled-components";

const ServiceContainer = styled.div`
  width: calc(100% - 200px);
  height: auto;
  padding: 0 100px;
  display: flex;
  justify-content: space-evenly;
  margin: 50px 0 100px 0;

  > a {
    text-decoration: none;
  }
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

// Cellular

const DescContainer = styled.div`
  width: calc(100% - 400px);
  height: auto;
  padding: 50px 200px 300px 200px;
  font-size: 32px;
`;

const TextContainer = styled.div`
  position: relative;
  width: 350px;
  height: fit-content;
  margin: 100px 0 0 -50px;
  z-index: 99;
`;

const CellularContainer = styled.div`
  width: calc(100% - 300px);
  height: auto;
  padding: 0 150px;
  margin-bottom: 200px;
  display: flex;
  justify-content: start;
  align-items: center;

  > img {
    height: 600px;
    filter: drop-shadow(-10px 5px 4px rgb(0, 0, 0, 0.3));
    border-radius: 20px;
  }

  &:nth-child(even) {
    flex-direction: row-reverse;
    justify-content: end;
    > img {
      filter: drop-shadow(10px 5px 4px rgb(0, 0, 0, 0.3));
    }

    > ${TextContainer} {
      margin: 100px -50px 0 0;
    }
  }
`;

const BlurOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 26, 165, 0.8);
  filter: blur(5px);
  border-radius: 10px;
  z-index: 0;
`;

const InnerContainer = styled.div`
  position: relative;
  z-index: 1; /* Place the content above the blur */
  width: calc(100% - 60px);
  height: 100%;
  padding: 30px;
  border-radius: 10px; /* Match the border-radius of the blur */
  filter: none;
`;

const AvatarContainer = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  justify-content: center;
  margin-bottom: 200px;

  > img {
    height: 300px;
    margin-right: 50px;
  }
`;

const AvatarTextContainer = styled.div`
  width: 450px;
  height: auto;
  text-align: justify;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const ButtonContainer = styled.div`
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: space-between;
  margin-top: 20px;

  > button {
    width: fit-content;
    padding: 10px 20px;
    border-radius: 20px;
    border: none;
    background-color: #ff7a00;
    color: #fff;
    box-shadow: inset -3px -5px 10px rgba(0, 0, 0, 0.25),
      inset 3px 5px 10px rgba(0, 0, 0, 0.25);
    transition: background-color 0.3s ease;
    transition: color 0.3s ease;
    text-shadow: 2px 2px 2px rgba(0, 0, 0, 0.5);

    &:hover {
      color: #00189f;
      background-color: #fff;
      cursor: pointer;
    }
  }
`;

export {
  ServiceContainer,
  Service,
  DescContainer,
  CellularContainer,
  TextContainer,
  BlurOverlay,
  InnerContainer,
  AvatarContainer,
  AvatarTextContainer,
  ButtonContainer,
};
