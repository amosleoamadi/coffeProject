import styled from "styled-components";

export const Hero4Contents = styled.div`
  width: 100%;
  height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 25px;

  @media (max-width: 748px){
    height: 150vh;
    flex-direction: column;
  }
`
export const Hero4LeftContainer = styled.div`
  width: 35%;
  height: 50%;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  gap: 30px;

  p{
    text-align: end;
    font-size: 18px;
    color: #6e6969e7;
  }

  .text_sty{
    display: flex;
   flex-direction: column;

    span{
      font-family: "Great vibes", cursive;
      font-size: 18px;
      color: #c49b63;
      text-align: right;
    }

    h4{
      font-size: 30px;
      font-family: "Poppins", sans-serif;
      color: white;
    }
  }

  .view-btn{
      width: 150px;
      height: 50px;
      background-color: transparent;
      border: 2px solid #c49b63;
      cursor: pointer;
      color: white;

      &:hover{
        color: white;
        background-color: #c49b63;
        border: none;
      }
    }

    @media (max-width: 748px){
      width: 90%;
      height: 30%;
      align-items: flex-start;

      p{
        text-align: start;
      }
    }
`
export const Hero4RightContainer = styled.div`
  width: 40%;
  height: 70%;
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  align-items: center;
  justify-content: center;

  .image_wrapper{
    width: 220px;
    height: 220px;

    img{
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  @media (max-width: 748px){
    width: 90%;
    height: 50%;

    .image_wrapper{
      width: 100%;
      height: 25%;
    }
  }
`