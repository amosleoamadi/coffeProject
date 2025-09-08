import styled from "styled-components";

export const Her9Container = styled.div`
  width: 100%;
  height: 90vh;

  @media (max-width: 748px){
    height: 185vh;
  }
`
export const Hero9ContentUp = styled.div`
  width: 100%;
  height: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 30px;

  .textGroup{
    p{
      text-align: center;
      font-size: 20px;
      color: #c49b63;
      font-family: "Great vibes", cursive;
      text-transform: uppercase;
    }

    h3{
      font-size: 30px;
      font-weight: 500;
      color: white;
      text-transform: uppercase;
    }
  }

  p{
    text-align: center;
    font-size: 18px;
    color: #8a8989b0;
  }

  @media (max-width: 748px){
    height: 25%;
  }
`
export const Hero9ContentDown = styled.div`
  width: 100%;
  height: 50%;
  display: flex;
  align-items: flex-end;

  .boxes{
    width: 20%;
    height: 75%;
    background-color: #c49b63;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 25px;

    p{
      font-size: 20px;
      color: white;
    }

    .image_name{
      display: flex;
      gap: 20px;
      align-items: center;

      .imageholder{
        width: 60px;
        height: 60px;
        border-radius: 50px;
        background: #000;

        img{
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 50%;
        }
      }

      .ilustrate{
        display: flex;
        flex-direction: column;
        gap: 10px;

        h4{
          font-size: 18px;
          color: white;
        }

        p{
          font-size: 15px;
          color: #616060b4;
        }
      }
    }
  }
  .boxes2{
    width: 20%;
    height: 100%;
    background-color: #B08B58;
     padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 25px;

    p{
      font-size: 20px;
      color: white;
    }

    .image_name{
      display: flex;
      gap: 20px;
      align-items: center;

      .imageholder{
        width: 60px;
        height: 60px;
        border-radius: 50px;
        background: #000;

        img{
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 50%;
        }
      }

      .ilustrate{
        display: flex;
        flex-direction: column;
        gap: 10px;

        h4{
          font-size: 18px;
          color: white;
        }

        p{
          font-size: 15px;
          color: #616060b4;
        }
      }
    }
  }
  .boxes3{
    width: 20%;
    height: 85%;
    background-color: #c49b63;
     padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 25px;

    p{
      font-size: 20px;
      color: white;
    }

    .image_name{
      display: flex;
      gap: 20px;
      align-items: center;

      .imageholder{
        width: 60px;
        height: 60px;
        border-radius: 50px;
        background: #000;

        img{
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 50%;
        }
      }

      .ilustrate{
        display: flex;
        flex-direction: column;
        gap: 10px;

        h4{
          font-size: 18px;
          color: white;
        }

        p{
          font-size: 15px;
          color: #616060b4;
        }
      }
    }
  }
  .boxes4{
    width: 20%;
    height: 75%;
    background-color: #B08B58;
     padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 25px;

    p{
      font-size: 20px;
      color: white;
    }

    .image_name{
      display: flex;
      gap: 20px;
      align-items: center;

      .imageholder{
        width: 60px;
        height: 60px;
        border-radius: 50px;
        background: #000;

        img{
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 50%;
        }
      }

      .ilustrate{
        display: flex;
        flex-direction: column;
        gap: 10px;

        h4{
          font-size: 18px;
          color: white;
        }

        p{
          font-size: 15px;
          color: #616060b4;
        }
      }
    }
  }
  .boxes5{
    width: 20%;
    height: 85%;
    background-color: #c49b63;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 25px;

    p{
      font-size: 20px;
      color: white;
    }

    .image_name{
      display: flex;
      gap: 20px;
      align-items: center;

      .imageholder{
        width: 60px;
        height: 60px;
        border-radius: 50px;
        background: #000;

        img{
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 50%;
        }
      }

      .ilustrate{
        display: flex;
        flex-direction: column;
        gap: 10px;

        h4{
          font-size: 18px;
          color: white;
        }

        p{
          font-size: 15px;
          color: #616060b4;
        }
      }
    }
  }

  @media (max-width: 748px){
    height: 75%;
    flex-direction: column;
    align-items: flex-start;

    .boxes, .boxes2, .boxes3, .boxes4, .boxes5{
      height: 25%;
      width: 100%;
    }
  }
`