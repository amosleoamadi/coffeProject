import styled from "styled-components";

export const Hero10Content = styled.div`
  width: 100%;
  height: 120vh;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 30px;

  h1{
    text-transform: uppercase;
    color: white;
    font-size: 40px;
    font-weight: 600;
  }

  p{
    font-size: 18px;
    text-align: center;
    color: #80808095;
  }

  @media (max-width: 748px){
    height: 200vh;
    
    h1{
      display: none;
    }
  }
`
export const Hero10Container = styled.div`
  width: 80%;
  height: 60%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;

  @media (max-width: 748px){
    height: 75%;
    flex-direction: column;
  }
`
export const Hero10Image = styled.div`
  width: 32%;
  height: 90%;
  display: flex;
  flex-direction: column;
  gap: 20px;
  color: white;
  font-size: 20px;

  p{
    font-size: 23px;
    color: white;
    text-align: start;
  }

  .container{
    width: 100%;
    height: 300px;

    img{
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .twoText{
    display: flex;
    gap: 20px;
    font-size: 15px;
    color: gray;
  }

  .last{
    color: gray;
    font-size: 16px;
  }

  @media (max-width: 748px){
    height: 32%;
    width: 95%;
    gap: 20px;

    p{
      display: none;
    }
  }
`