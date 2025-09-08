import styled from "styled-components";

export const Hero7Content = styled.div`
  width: 100%;
  height: 40vh;
  background-color: aqua;
  display: flex;

  .imagewrapper{
    width: 25%;
    height: 100%;
    background: black;

    img{
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  @media (max-width: 748px){
    height: 130vh;
    flex-direction: column;

    .imagewrapper{
      width: 100%;
      height: 25%;
    }
  }
`