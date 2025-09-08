import { Hero8Content, Hero8Text, Hero8Holder, Hero8Btn, Hero8ImageContainer } from "./Hero8Style"
import area1 from "../assets/bg_4.jpg"
import Button from "../Components/Button"
import { MainDish, Drinks, Dessert } from "./Hero8"
import React from "react"

const Hero8 = () => {
  const [showCard, setShowCard] = React.useState('MAIN DISH')

  const info = [
    {
      name: "MAIN DISH",
      obj: MainDish
    },
    {
      name: "DRINKS",
      obj: Drinks
    },
    {
      name: "DESSERT",
      obj: Dessert
    }
  ]

  const items = info.find((rev)=> rev.name === showCard).obj

  return <Hero8Content style={{
    backgroundImage: `url(${area1})`,
    backgroundSize: 'cover'
  }}>
    <Hero8Text>
      <div className="thetext">
        <p>DISCOVER</p>
        <h3>OUR PRODUCT</h3>
      </div>
      <p>Far far away, behind the word mountains, far from the countries Vokalia and <br/> Consonantia, there live the blind texts.</p>
    </Hero8Text>
    <Hero8Holder>
      <Hero8Btn>
        <div className={
          showCard === "MAIN DISH"? "active" : "btn1"
        }
        onClick={()=> setShowCard("MAIN DISH")}
        >MAIN DISH</div>
        <div className={
          showCard === "DRINKS"? "active" : "btn2"
        }
        onClick={()=> setShowCard("DRINKS")}
        >DRINKS</div>
        <div className={
          showCard === "DESSERT"? "active" : "btn3"
        }
        onClick={()=> setShowCard("DESSERT")}
        >DESSERT</div>
      </Hero8Btn>
      <Hero8ImageContainer>
        {
          items.map((item) =>(
            <div className="holderwrapper" key={item.index}>
              <div className="holder_holder">
                <img src={item.images} alt="" />
              </div>
              <div className="naming">
                {item.names}
              </div>
              <div className="texting">
                {item.write}
              </div>
              <div className="pricing">
                {item.prices}
              </div>
              <div className="btnj">
                <Button text="Add To Cart" className="btnadd" />
              </div>
            </div>
          ))
        }
      </Hero8ImageContainer>
    </Hero8Holder>
  </Hero8Content>
}

export default Hero8