import { Hero6Container, Hero6Menu } from './Hero6Style'
import back4 from '../assets/bg_4.jpg'
import menu1 from "../assets/menu-1.jpg"
import menu2 from "../assets/menu-2.jpg"
import menu3 from "../assets/menu-3.jpg"
import menu4 from "../assets/menu-4.jpg"
import Button from '../Components/Button'

const Hero6 = () => {
  const infomartion = [
    {
      name: "COFFEE CAPUCCINO",
      writeup: "A small river named Duden flows by their place and supplies",
      price: "$5.90",
      image: menu1
    },
    {
      name: "COFFEE CAPUCCINO",
      writeup: "A small river named Duden flows by their place and supplies",
      price: "$5.90",
      image: menu2
    },
    {
      name: "COFFEE CAPUCCINO",
      writeup: "A small river named Duden flows by their place and supplies",
      price: "$5.90",
      image: menu3
    },
    {
      name: "COFFEE CAPUCCINO",
      writeup: "A small river named Duden flows by their place and supplies",
      price: "$5.90",
      image: menu4
    },
  ]
  return <Hero6Container style={{
    backgroundImage: `url(${back4})`,
    backgroundSize: "cover"
  }}>
    <div className="theText">
      <p>DISCOVER</p>
      <h3>Best Coffee Sellers</h3>
    </div>
    <p>Far far away, behind the word mountains, far from the countries Vokalia and <br/> Consonantia, there live the blind texts.</p>
    <Hero6Menu>
        {
          infomartion.map((item) => (
            <div className="theimage" key={item.index}>
              <div className="image_container">
                <img src={item.image} alt="" />
              </div>
              {item.name}
              <div className="para">
                <p>{item.writeup}</p>
              </div>
              <div className="price">
                {item.price}
              </div>
              <div className="btnarea">
                <Button className="thebtn" text="Add To Cart" />
              </div>
            </div>
          ))
        }
    </Hero6Menu>
  </Hero6Container>
}

export default Hero6