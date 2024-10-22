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

export { InfoContainer, MapContainer, Application };
