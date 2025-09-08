import styled from "styled-components";

export const Hero3Container = styled.div`
  width: 100%;
  height: 60vh;
  background: #c49b63;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 35px;

  @media (max-width: 748px){
    height: 140vh;
    flex-direction: column;
  }
`

export const Hero3Holder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 35px;
  width: 22%;

  .icon_holder{
    width: 90px;
    height: 90px;
    border: 1px solid black;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 45px;
  }

  h4{
    font-size: 20px;
    text-transform: uppercase;
    font-family: "Poppins", sans-serif;
    font-weight: 500;
  }

  p{
    text-align: center;
    font-size: 18px;
  }

  @media (max-width: 748px){
    width: 90%;
    height: 30%;
  }
`