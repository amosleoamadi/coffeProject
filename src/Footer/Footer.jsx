import { FooterDetails, FooterContainer} from "./FooterStyle"
import { FaFacebook, FaSquareInstagram, FaTwitter, FaPhone } from "react-icons/fa6";
import { VscLocation } from "react-icons/vsc";
import { FaRegAddressCard, FaRegCalendarAlt } from "react-icons/fa";
import { LuMessageSquareText } from "react-icons/lu";
import mage1 from "../assets/image_1.jpg"
import mage2 from "../assets/image_2.jpg"

const Footer = () => {
  return <FooterContainer>
    <FooterDetails>
      <div className="firstul">
        <h3>ABOUT US</h3>
        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts</p>
        <div className="icons">
          <FaTwitter/>
          <FaFacebook/>
          <FaSquareInstagram/>
        </div>
      </div>
      <div className="secondul">
        <h3>RECENT BLOG</h3>
        <div className="theholder">
          <div className="holder1">
            <div className="theimm">
              <img src={mage1} alt="" />
            </div>
            <div className="texttitle">
              <h4>Even the all-powerful Pointing has no control about</h4>
              <p><FaRegCalendarAlt/>Sept 15, 2018  Admin  <LuMessageSquareText/>19</p>
            </div>
          </div>
          <div className="holder1">
            <div className="theimm">
              <img src={mage2} alt="" />
            </div>
            <div className="texttitle">
              <h4>Even the all-powerful Pointing has no control about</h4>
              <p><FaRegCalendarAlt/>Sept 15, 2018  Admin  <LuMessageSquareText/>19</p>
            </div>
          </div>
        </div>
      </div>
      <div className="thirdul">
        <h3>SERVICES</h3>
        <ul>
          <li>Cooked</li>
          <li>Deliver</li>
          <li>Quality Foods</li>
          <li>Mixed</li>
        </ul>
      </div>
      <div className="fourthul">
        <h3>Have a Questions?</h3>
        <div className="aboutInfo">
          <div className="location">
            <VscLocation style={{fontSize: `2rem`, color: 'white'}}/>
            <p>	203 Fake St. Mountain View, San Francisco, California, USA</p>
          </div>
          <div className="tel">
            <FaPhone style={{color: 'white'}}/>
            <p>	+2 392 3929 210</p>
          </div>
          <div className="email">
            <FaRegAddressCard style={{color: 'white'}}/>
            <p>info@yourdomain.com</p>
          </div>
        </div>
      </div>
    </FooterDetails>
    <p>Copyright ©2025 All rights reserved | This template is made with 🤍 by Colorlib</p>
  </FooterContainer>
}

export default Footer