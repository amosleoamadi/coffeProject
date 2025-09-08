import { Hero11Container, RightHero11, LeftHero11 } from "./Hero11Style"
import Button from "../Components/Button"
import Input from "../Components/Input"

const Hero11 = () => {
  return <Hero11Container>
    <LeftHero11></LeftHero11>
    <RightHero11>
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
    </RightHero11>
  </Hero11Container>
}

export default Hero11