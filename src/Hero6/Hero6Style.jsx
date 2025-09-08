import styled from "styled-components";

export const Hero6Container = styled.div`
  width: 100%;
  height: 110vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 40px;

  p{
    text-align: center;
    font-size: 18px;
    color: #8080808a;
  }

  .theText{
    p{
      text-align: center;
      font-size: 20px;
      font-family: "Great vibes", cursive;
      color: #c49b63;
    }

    h3{
      color: white;
      font-size: 30px;
      font-family: "Poppins", sans-serif;
      text-transform: uppercase;
    }
  }

  @media (max-width: 748px){
    height: 300vh;
    // min-height: max-content;
    p{
      color: white;
      font-size: 20px;
    }

    .theText{
      h3{
        display: none;
      }
    }
  }
`

export const Hero6Menu = styled.div`
  width: 80%;
  height: 60%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;

  .theimage{
    width: 35%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
    text-align: center;
    color: white;
    font-size: 20px;

    .image_container{
      width: 100%;
      height: 250px;

      img{
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .btnarea{
      .thebtn{
        width: 100px;
        height: 30px;
        color: #c49b63;
        border: 2px solid #c49b63;
        background-color: transparent;
        cursor: pointer;

        &:hover{
          color: white;
          background-color: #c49b63;
          border: none;
        }
      }
    }
  }

  @media (max-width: 748px){
    width: 90%;
    flex-direction: column;
    height: 80%;

    .theimage{
      width: 100%;
      height: 30%;
    }
  }
`