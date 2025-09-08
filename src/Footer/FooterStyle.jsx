import styled from "styled-components";

export const FooterContainer = styled.div`
  width: 100%;
  height: 95vh;
  background-color: #120F0F;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;

   p{
    font-size: 20px;
    color: gray;
  }

  @media (max-width: 748px){
    height: 150vh;

    p{
      text-align: center;
      font-size: 16px;
    }
}
`

export const FooterDetails = styled.div`
  width: 80%;
  height: 60%;
  display: flex;
  gap: 30px;
  align-items: center;

  .firstul{
    width: 20%;
    height: 80%;
    display: flex;
    flex-direction: column;
    gap: 30px;

    h3{
      color: white;
      font-size: 18px;
      font-weight: 500;
    }

    p{
      font-size: 20px;
      color: gray;
    }

    .icons{
      width: 100%;
      height: 28%;
      display: flex;
      align-items: flex-end;
      color: white;
      font-size: 30px;
      gap: 30px;
    }
  }

  .secondul{
    width: 30%;
    height: 80%;
    display: flex;
    flex-direction: column;
    gap: 40px;

    h3{
      color: white;
      font-size: 18px;
      font-weight: 500;
    }

    .theholder{
      display: flex;
      flex-direction: column;
      gap: 20px;

      .holder1{
        display: flex;
        gap: 15px;
        align-items: center;

        .theimm{
          width: 150px;
          height: 100px;

          img{
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        }

        .texttitle{
          display: flex;
          flex-direction: column;
          gap: 25px;

          h4{
            color: white;
            font-weight: 500;
          }

          p{
            font-size: 15px;
            color: gray;
          }
        }
      }
    }
  }

  .thirdul{
    width: 20%;
    height: 80%;
    display: flex;
    flex-direction: column;
    gap: 40px;
    align-items: center;

     h3{
      color: white;
      font-size: 18px;
      font-weight: 500;
    }

    ul{
      display: flex;
      list-style: none;
      flex-direction: column;
      gap: 20px;
      font-size: 18px;
      color: gray;
    }
  }

  .fourthul{
    width: 25%;
    height: 80%;
    display: flex;
    flex-direction: column;
    gap: 40px;

    h3{
      color: white;
      font-size: 18px;
      font-weight: 500;
      text-transform: uppercase;
    }

    .aboutInfo{
      display: flex;
      flex-direction: column;
      gap: 20px;

      .location{
        display: flex;
        gap: 15px;
        font-size: 18px;
        color: gray;
      }

      .tel{
        display: flex;
        gap: 15px;
        font-size: 18px;
        color: gray;
      }

      .email{
        display: flex;
        gap: 15px;
        font-size: 18px;
        color: gray;
      }
    }
  }

  @media (max-width: 748px){
    flex-direction: column;
    height: 85%;
    align-items: flex-start;

    .firstul{
      width: 100%;
      height: 25%;

      p{
      font-size: 20px;
      color: gray;
      text-align: start;
    }
    }

    .secondul{
      width: 100%;
      height: 25%;
    }

    .thirdul{
      width: 100%;
      height: 25%;
      align-items: flex-start;
      margin-top: 25px;
    }

    .fourthul{
      width: 100%;
      height: 25%;

      p{
      font-size: 20px;
      color: gray;
      text-align: start;
    }
    }
  }
`