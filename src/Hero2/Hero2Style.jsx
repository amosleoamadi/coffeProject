import styled from "styled-components";

export const Hero2Container = styled.div`
  width: 100%;
  height: 80vh;
  display: flex;
  position: relative;

  @media (max-width: 748px){
    flex-direction: column;
    height: 100vh;
    width: 100%;
  }
`

export const Hero2Left = styled.div`
  width: 50%;
  height: 100%;

  img{
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

   @media (max-width: 748px){
    width: 100%;
  }
`
export const Hero2Right = styled.div`
  width: 50%;
  height: 100%;

  img{
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 748px){
    width: 100%;
  }
`
export const Hero2About = styled.div`
  width: 40%;
  height: 60%;
  background: #00000056;
  position: absolute;
  top: 20%;
  right: 16%;

  .text_info{
    display: flex;
    flex-direction: column;
    gap: 40px;
    padding: 30px;

    h4{
      font-size: 30px;
      color: white;

      span{
        color: #c49b63;
        font-family: "Great vibes", cursive;
        font-size: 20px;
      }
    }

    p{
      font-size: 18px;
      color: #686565d7;
    }
  }

  @media (max-width: 748px){
    bottom: 0;
    left: 0;
    top: 47%;
    width: 100%;
    height: 50%;
    background: transparent;
  }
`