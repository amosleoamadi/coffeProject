import styled from "styled-components";

export const Hero8Content = styled.div`
  width: 100%;
  height: 130vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 30px;

  @media (max-width: 748px){
    height: 180vh;
  }
`
export const Hero8Text = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 25px;

  .thetext{
    display: flex;
    flex-direction: column;

    p{
      text-align: center;
      font-size: 20px;
      color: #c49b63;
      font-family: "Great vibes", cursive;
    }

    h3{
      font-size: 30px;
      color: white;
      font-family: "Poppins", sans-serif;
    }
  }

  p{
    text-align: center;
    font-size: 18px;
    color: #8786869d;
  }

  @media (max-width: 748px){
    height: 20%;
    .thetext{
      h3{
        display: none;
      }
    }
    p{
      color: white;
    }
  }
`
export const Hero8Holder = styled.div`
  width: 80%;
  height: 70%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 50px;

  @media (max-width: 748px){
    width: 100%;
    height: 80%;
  }
`
export const Hero8Btn = styled.div`
  display: flex;
  gap: 10px;

  .active{
    background-color: #c49b63;
    color: black;
    width: 100px;
    height: 45px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .btn1{
    width: 100px;
    height: 45px;
    border-bottom: 2px solid #c49b63;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #c49b63;

    &:hover{
      background-color: #c49b63;
      border: none;
      color: black;
    }
  }
  .btn2{
    width: 100px;
    height: 45px;
    border-bottom: 2px solid #c49b63;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #c49b63;

    &:hover{
      background-color: #c49b63;
      border: none;
      color: black;
    }
  }
  .btn3{
    width: 100px;
    height: 45px;
    border-bottom: 2px solid #c49b63;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #c49b63;

    &:hover{
      background-color: #c49b63;
      border: none;
      color: black;
    }
  }

  @media (max-width: 748px){
    width: 100%;
    height: 15%;
    flex-direction: column;

    .btn1, .btn2, .btn3, .active{
      width: 100%;
      justify-content: flex-start;
    }
  }
`
export const Hero8ImageContainer = styled.div`
  width: 90%;
  height: 70%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;

  .holderwrapper{
    width: 35%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;

    .holder_holder{
      width: 100%;
      height: 250px;

      img{
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .texting{
      text-align: center;
      color: #615a5a6d;
      font-size: 18px;
    }

    .naming{
      font-size: 20px;
      color: white;
      font-family: "Poppins", sans-serif;
    }

    .pricing{
      color: white;
      font-size: 18px;
    }

    .btnj{
      .btnadd{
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
    flex-direction: column;
    height: 85%;
    width: 90%;
    justify-content: flex-start;

    .holderwrapper{
      width: 100%;
      height: 30%;

      .holder_holder{
        width: 80%;
        height: 50%;
      }

      .naming{
        display: none;
      }

      .texting{
        font-size: 16px;
        color: white;
      }

      .pricing{
        display: none;
      }
    }
  }
`