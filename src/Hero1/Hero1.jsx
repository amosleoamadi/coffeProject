import Header from "../Components/Header"
import {HeroContainer, HeroSubHeader, HeroWrapper, Hero1Booklist, Hero1BooklistRight} from './Hero1Style'
import Button from '../Components/Button'
import Input from '../Components/Input'
import { MdPhone, MdMyLocation } from "react-icons/md";
import { IoTimeOutline } from "react-icons/io5";
import bg2 from '../assets/bg_2.jpg'

const Hero1 = () => {
  const data = [
    {
      icon: <MdPhone />,
      details: "000 (123) 456 7890",
      info: "A small river named Duden flows by their place and supplies."
    },
    {
      icon: <MdMyLocation />,
      details: "198 West 21th Street",
      info: "203 Fake St. Mountain View, San Francisco, California, USA"
    },
    {
      icon: <IoTimeOutline />,
      details: "Open Monday-Friday",
      info: "8:00am - 9:00pm"
    }
  ]
  return <HeroWrapper>
      <HeroContainer style={{
        backgroundImage: `url(${bg2})`,
        backgroundSize: "cover"
      }}>
        <Header/>
        <HeroSubHeader>
          <span>Welcome</span>
          <h1>CREAMY HOT AND READY TO<br/>SERVE</h1>
          <p>A small river named Duden flows by their place and supplies it with the necessary<br/>regelialia.</p>
          <div className="btn_holder">
            <Button text="Order Now" className="order-now"/>
            <Button text="View Menu" className="view-menu"/>
          </div>
        </HeroSubHeader>
    </HeroContainer>
    <Hero1Booklist>
      <div className="header_left">
        {
          data.map((item) => (
            <div className="content" key={item.index}>
              <div className="content_icon">
                {item.icon}
              </div>
              <div className="content_text">
                <h4>{item.details}</h4>
                <p>{item.info}</p>
              </div>
            </div>
          ))
        }
      </div>
      <Hero1BooklistRight>
        <h3>BOOK A TABLE</h3>
        <form>
          <div className="form_nameinput">
            <Input type="text" placeholder="First Name" className="name_input"/>
            <Input type="text" placeholder="Last Name" className="name_input"/>
          </div>
          <div className="form_date-time">
            <Input type="date" placeholder="Date" className="date-input" />
            <Input type="time" placeholder="Time" className="date-input" />
            <Input type="tel" placeholder="Phone" className="date-input" />
          </div>
          <div className="textarea-btn">
            <textarea placeholder="Message" className="thetext"></textarea>
            <Button className="submit-btn" text="Appointment" />
          </div>
        </form>
      </Hero1BooklistRight>
    </Hero1Booklist>
  </HeroWrapper>
}

export default Hero1