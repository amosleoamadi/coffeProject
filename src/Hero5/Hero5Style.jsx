import styled from "styled-components";

export const Hero5Content = styled.div`
  width: 100%;
  height: 50vh;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 100px;

  .cofee_content{
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
    cursor: pointer;

    .holder-icon{
      width: 80px;
      height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid #c49b63;
      color: #c49b63;
      font-size: 30px;
    }

    .num_content{
      font-size: 25px;
      color: #c49b63;
    }

    .about_content{
      font-size: 20px;
      color: white;
    }

    &:hover .holder-icon{
      background: #c49b63;
      border: none;
      transform: rotate(50deg);
      transition: ease 0.2s;
      color: black;
    }
  }

  @media (max-width: 748px){
    width: 100%;
    height: 120vh;
    flex-direction: column;
    gap: 30px;
  }
`