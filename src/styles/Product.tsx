import styled from "styled-components";

const InfoContainer = styled.div`
  width: calc(100% - 300px);
  height: 400px;
  background: #f3fffe;
  clip-path: polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%);
  margin-bottom: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 150px;
  color: #000;
  font-size: 22px;

  > img {
    height: 250px;
    margin: 0 100px 80px 0;
    border-radius: 10px;
  }

  > p {
    width: 530px;
    height: fit-content;
    text-align: justify;
    margin-bottom: 80px;
  }
`;

const MapContainer = styled.div`
  width: calc(100% - 100px);
  height: auto;
  background: rgb(0, 26, 165, 0.4);
  border-radius: 30px;
  margin-bottom: 200px;

  > img {
    width: calc(100% - 100px);
    margin: 50px;
  }
`;

const Application = styled.img`
  width: 100%;
  heightL auto;
  margin-bottom: 200px;
`;

// Water

const WaterDesc = styled.div`
  position: relative;
  width: calc(100% - 400px);
  height: 500px;
  margin: 0 200px 200px 200px;
  display: flex;
  justify-content: end;

  > p {
    width: 700px;
    font-size: 25px;
    text-align: justify;
    margin-top: 50px;
  }

  > img {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
  }
`;

const AdvantageContainer = styled.div`
  width: 100%;
  height auto;
  margin-bottom: 200px;
`;

const Text = styled.div`
  width: 500px;
  height: 100%;
  margin; 0;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 35% 100%);
  background: rgb(0, 26, 165, 0.7);
  display: flex;
  align-items: center;

  > pre {
    text-wrap: wrap;
    font-size: 18px;
    margin-left: 160px;
    width: 290px;
  }
`;

const Advantage = styled.div<{ background?: string }>`
  width: 100%;
  height: 400px;
  background-image: url(${({ background }) => background});
  background-repeat: no-repeat;
  background-size: 100%;
  display: flex;
  justify-content: end;

  &:nth-child(even) {
    > ${Text} {
      clip-path: polygon(35% 0, 100% 0, 100% 100%, 0 100%);
    }
  }
`;

export {
  InfoContainer,
  MapContainer,
  Application,
  WaterDesc,
  AdvantageContainer,
  Advantage,
  Text,
};
