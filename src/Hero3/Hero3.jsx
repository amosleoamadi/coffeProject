import {Hero3Container, Hero3Holder} from './Hero3style'
import { BiFoodMenu } from "react-icons/bi";
import { TbTruckDelivery } from "react-icons/tb";
import { GiCoffeeBeans } from "react-icons/gi";

const Hero3 = () => {
  const info = [
    {
      icons: <BiFoodMenu/>,
      text: "Easy to Order",
      subtext: "Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic." 
    },
    {
      icons: <TbTruckDelivery/>,
      text: "Fastest Delivery",
      subtext: "Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic." 
    },
    {
      icons: <GiCoffeeBeans/>,
      text: "Quality Coffee",
      subtext: "Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic." 
    }
  ]
  return <Hero3Container>
        {
          info.map((item) => (
            <Hero3Holder key={item.index}>
              <div className="icon_holder">
                {item.icons}
              </div>
              <h4>{item.text}</h4>
              <p>{item.subtext}</p>
            </Hero3Holder>
          ))
        }
  </Hero3Container>
}

export default Hero3