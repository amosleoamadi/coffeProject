import styled from "styled-components";

export const HeroWrapper = styled.div`
  width: 100%;
  height: 115vh;
  display: flex;
  flex-direction: column;

  @media (max-width: 748px){
    width: 100%;
    height: 200vh;
    background-size: contain;
  }
`

export const HeroContainer = styled.div`
  width: 100%;
  height: 95vh;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const HeroSubHeader = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  backdrop-filter: blur(5px);


  span{
    font-family: "Great vibes", cursive;
    font-size: 40px;
    color: #c49b63;
  }

  h1{
    color: white;
    font-family: "Poppins", sans-serif;
    font-size: 40px;
    font-weight: 500;
    text-align: center;
  }

  p{
    color: white;
    font-size: 18px;
    font-family: "Poppins", sans-serif;
    text-align: center;
  }

  .btn_holder{
    display: flex;
    gap: 10px;

    .order-now{
      width: 120px;
      height: 50px;
      border: none;
      background-color: #c49b63;
      cursor: pointer;
      color: white;
    }

    .view-menu{
      width: 120px;
      height: 50px;
      cursor: pointer;
      border: 2px solid white;
      color: white;
      background-color: transparent;

      &:hover{
        background-color: #c49b63;
        border: none;
      }
    }
  }

  @media (max-width: 748px){
    width: 80%;
    height: 100vh;
    backdrop-filter: none;
    gap: 20px;

    span{
      font-size: 23px;
    }

    h1{
      font-size: 20px;
    }

    p{
      font-size: 16px;
    }
  }
`

export const Hero1Booklist = styled.div`
  width: 100%;
  height: 20vh;
  background: #000;
  display: flex;
  position: relative;


  .header_left{
    width: 70%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;

    .content{
      display: flex;
      align-items: center;
      gap: 20px;
      width: 25%;
      height: 90%;
      color: white;

      .content_icon{
        font-size: 20px;
        display: flex;
        height: 65%;
        color: #c49b63;
      }

      .content_text{
        display: flex;
        flex-direction: column;
        gap: 10px;
        justify-content: center;

        p{
          width: 75%;
          color: #999;
        }
      }
    }
  }

  @media (max-width: 748px){
    height: 120vh;
    min-height: max-content;
    flex-direction: column;

    .header_left{
      flex-direction: column;
      width: 100%;
      height: 30%;
      gap: 0;
      align-items: center;
      justify-content: center;

      .content{
        width: 100%;
        height: 28%;
        align-items: center;
      }
    }
  }
`

export const Hero1BooklistRight = styled.div`
  width: 30%;
  background-color: #c49b63;
  height: 280px;
  position: absolute;
  right: 0%;
  bottom: 0%;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  h3{
    font-size: 18px;
    font-weight: 500;
    color: white;
    font-family: "Poppins", sans-serif;
  }

  form{
    width: 100%;
    height: 90%;
    display: flex;
    flex-direction: column;
    gap: 20px;

    .form_nameinput{
      display: flex;
      gap: 20px;

      .name_input{
        width: 200px;
        height: 50px;
        background-color: transparent;
        border: none;
        outline: none;
        border-bottom: 1px solid white;
      }
    }

    .form_date-time{
      display: flex;
      gap: 20px;

      .date-input{
        width: 128px;
        height: 50px;
        background-color: transparent;
        border: none;
        outline: none;
        border-bottom: 1px solid white;
      }
    }

    .textarea-btn{
      display: flex;
      gap: 10px;

      .thetext{
        width: 210px;
        height: 50px;
        resize: none;
        background-color: white;
        background-color: transparent;
        border: none;
        border-bottom: 1px solid white;
      }

      .submit-btn{
        width: 210px;
        height: 50px;
        background-color: white;
        border: none;
        cursor: pointer;

        &:hover{
          background-color: #000;
          color: white;
        }
      }
    }
  }

  @media (max-width: 748px){
    width: 100%;
    height: 70%;
    min-height: max-content;
    
    form{
      .form_nameinput{
        flex-direction: column;

        .name_input{
          width: 100%;
        }
      }
      .form_date-time{
        flex-direction: column;

        .date-input{
          width: 100%;
        }
      }
      .textarea-btn{
        flex-direction: column;

        .thetext{
          width: 100%;
        }
        
        .submit-btn{
          width: 100%;
        }
      }
    }
}
`