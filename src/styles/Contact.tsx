import styled from "styled-components";

const ContactContainer = styled.div`
  width: calc(100% - 200px);
  height: auto;
  display: flex;
  justify-content: space-around;
  padding: 0 100px;
  color: #fff;
`;

const InfoContainer = styled.div`
  width: 600px;
  margin-bottom: 100px;
`;

const MapContainer = styled.div`
  width: 100%;
  height: 400px;
  margin-bottom: 50px;
  iframe {
    width: 100%;
    height: 100%;
    border: 0;
  }
`;

const SmallContainer = styled.div<{ isFooter?: boolean }>`
  display: flex;
  align-items: center;
  margin-top: ${({ isFooter }) => isFooter && "10px"};
`;

const IconContainer = styled.div<{ isFooter?: boolean }>`
  height: 40px;
  width: 40px;
  margin-right: 20px;
  // padding: 10px;
  border-radius: 50%;
  background-color: ${({ isFooter }) =>
    isFooter ? "rgb(0, 0, 0, 0.2)" : "rgb(255, 255, 255, 0.3)"};
  display: flex;
  justify-content: center;
  align-items: center;

  > img {
    height: 20px;
    filter: ${({ isFooter }) =>
      isFooter &&
      "invert(100%) sepia(99%) saturate(100%) hue-rotate(215deg) brightness(95%)"};
  }
`;

const MessageContainer = styled.div`
  > p {
    font-size: 20px;
    font-weight: bold;
    margin: 0 0 30px 0;
  }

  > form {
    display: flex;
    flex-direction: column;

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
  }
`;

const Input = styled.input`
  width: 300px;
  height: 35px;
  padding: 0 20px;
  margin-bottom: 20px;
  border-radius: 10px;
  border: none;
  background-color: rgb(255, 255, 255, 0.3);
  color: #fff;
  font-size: 15px;

  &::placeholder {
    color: white;
  }
`;

//Select

const SelectWrapper = styled.div`
  cursor: pointer;
  display: inline-block;
  position: relative;
  font-size: 15px;
  color: #fff;
  width: 340px;
  height: 40px;
  margin-bottom: 20px;
`;

const StyledSelect = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: rgb(255, 255, 255, 0.3);
  border-radius: 10px;
  padding: 10px 20px;
  &:after {
    content: "";
    width: 0;
    height: 0;
    border: 6px solid transparent;
    border-color: #fff transparent transparent transparent;
    position: absolute;
    top: 18px;
    right: 20px;
  }
  &.active {
    &:after {
      top: 10px;
      border-color: transparent transparent #fff transparent;
    }
  }
`;

const OptionsList = styled.ul<{ isVisible: boolean }>`
  display: ${({ isVisible }) => (isVisible ? "block" : "none")};
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  z-index: 999;
  margin: 0;
  padding: 0;
  list-style: none;
  background-color: rgb(255, 255, 255);
  color: #000;
  border-radius: 10px;
  li {
    margin: 0;
    padding: 10px 20px;
    transition: all 0.15s ease-in;
    border-radius: 10px;
    &:hover,
    &.is-selected {
      background-color: rgb(0, 0, 0, 0.1);
    }
    &[rel="hide"] {
      display: none;
    }
  }
`;

const HiddenSelect = styled.select`
  display: none;
  visibility: hidden;
  padding-right: 20px;
`;

const TextArea = styled.textarea`
  width: 300px;
  height: 100px;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 10px;
  border: none;
  background-color: rgb(255, 255, 255, 0.3);
  color: #fff;
  font-size: 15px;

  &::placeholder {
    color: white;
  }
`;

const JobInputContainer = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  flex-direction: column;

  > p {
    margin: 0 0 20px 0;
  }
  > Input:last-child {
    padding: 12px 20px 0px 20px;
  }
`;

export {
  ContactContainer,
  InfoContainer,
  MapContainer,
  SmallContainer,
  IconContainer,
  MessageContainer,
  Input,
  SelectWrapper,
  StyledSelect,
  OptionsList,
  HiddenSelect,
  TextArea,
  JobInputContainer,
};
