import styled from "styled-components"
import { MdOutlineShoppingCart } from "react-icons/md";
import { useState, useEffect } from "react";
import { CgMenu } from "react-icons/cg";

const Header = () => {
  const [scroll, setScroll] = useState(false)
  useEffect(()=>{
    const handleScroll=()=>{
      setScroll(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)

    return ()=>{
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return <HeaderContainer scroll={scroll}>
    <HeaderWrapper>
      <HeaderIcon>
        <h3>COFEE</h3>
        <p>BLEND</p>
      </HeaderIcon>
      <HeaderList>
        <ul>
          <li>HOME</li>
          <li>MENU</li>
          <li>SERVICES</li>
          <li>BLOG</li>
          <li>ABOUT</li>
          <li>SHOP</li>
          <li>CONTACT</li>
        </ul>
        <MdOutlineShoppingCart style={{fontSize: 20, color: "white", cursor: "pointer"}} className="icons"/>
        <div className='theMenu'>
          <div className="menu">
            <CgMenu/>
          </div>
          <h3>MENU</h3>
        </div>
      </HeaderList>
    </HeaderWrapper>
  </HeaderContainer>
}

export default Header

const HeaderContainer = styled.div`
  width: 100%;
  height: 80px;
  background: ${
    ({scroll}) => (scroll? "#120F0F" : "transparent")
  };
  border-bottom: 1.5px solid #120F0F;
  transition: 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  top: 0;
  z-index: 1000;
`
const HeaderWrapper = styled.article`
  width: 75%;
  height: 80%;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 748px){
    width: 95%;
  }
`
const HeaderIcon = styled.div`
  width: 150px;
  height: 100%;
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  h3{
    font-size: 25px;
  }

  p{
    font-size: 15px;
    font-weight: 500;
  }
`
const HeaderList = styled.div`
  display: flex;
  align-items: center;
  gap: 40px;

  ul{
    display: flex;
    align-items: center;
    list-style: none;
    gap: 40px;
    font-family: "Poppins", sans-serif;
    color: white;
    font-size: 15px;

    li{
      cursor: pointer;

      &:hover{
        color: #c49b63;
      }
    }
  }

  .theMenu{
    display: flex;
    align-items: center;
    gap: 15px;
    color: #ffffffc2;
    display: none;

    .menu{
      width: 30px;
      height: 30px;
      border: 1px solid gray;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
    }
  }

  @media (max-width: 748px){
    ul{
      display: none;
    }

    .icons{
      display: none;
    }

    .theMenu{
      display: flex;
    }
  }
`