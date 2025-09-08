import styled from "styled-components";

export const Hero11Container = styled.div`
  width: 100%;
  height: 60vh;
  background-color: black;
  display: flex;

  @media (max-width: 748px){
    height: 100vh;
    flex-direction: column;
  }
`
export const RightHero11 = styled.div`
  width: 40%;
  height: 80%;
  padding: 50px;

  h3{
    font-size: 18px;
    font-weight: 500;
    color: white;
    font-family: "Poppins", sans-serif;
  }

  form{
    width: 100%;
    height: 100%;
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

        &::placeholder{
          color: white;
        }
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
        color: white;
        
        &::placeholder{
          color: white;
        }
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

        &::placeholder{
          color: white;
        }
      }

      .submit-btn{
        width: 210px;
        height: 50px;
        background-color: #c49b63;
        border: none;
        cursor: pointer;

        &:hover{
          background-color: #000;
          color: white;
          border: 2px solid #c49b63;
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
export const LeftHero11 = styled.div`
  width: 50%;
  height: 80%;
  background-color: white;

  @media (max-width: 748px){
    width: 100%;
    height: 40%;
  }
`