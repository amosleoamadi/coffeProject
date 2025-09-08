import {Hero5Content} from './Hero5Style'
import bg from '../assets/bg_2.jpg'
import { GiCoffeeCup } from "react-icons/gi";

const Hero5 = () => {
  const coffeeData = [
    {
      pic: <GiCoffeeCup/>,
      num: "100",
      about: "Coffee Branches"
    },
    {
      pic: <GiCoffeeCup/>,
      num: "85",
      about: "Number of Awards"
    },
    {
      pic: <GiCoffeeCup/>,
      num: "10,956",
      about: "Happy Customer"
    },
    {
      pic: <GiCoffeeCup/>,
      num: "900",
      about: "Staff"
    }
  ]
  return <Hero5Content 
  style={{ 
    backgroundImage: `url(${bg})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: "cover",
  }}
  >
    {
      coffeeData.map((item) => (
        <div className="cofee_content" key={item.index}>
          <div className="holder-icon">
            {item.pic}
          </div>
          <div className="num_content">
            {item.num}
          </div>
          <div className="about_content">
            {item.about}
          </div>
        </div>
      ))
    }
  </Hero5Content>
}

export default Hero5