import { Hero10Content, Hero10Container, Hero10Image } from './Hero10Style'
import area1 from "../assets/bg_4.jpg"
import mage1 from "../assets/image_1.jpg"
import mage2 from "../assets/image_2.jpg"
import mage3 from "../assets/image_3.jpg"

const Hero10 = () => {
const imageToMap = [
  {
    date: "Sept 10, 2018 Admin  3",
    title: "The Delicious Pizza",
    textTitle: "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
    picture: mage1
  },
  {
    date: "Sept 10, 2018 Admin  3",
    title: "The Delicious Pizza",
    textTitle: "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
    picture: mage2
  },
  {
    date: "Sept 10, 2018 Admin  3",
    title: "The Delicious Pizza",
    textTitle: "A small river named Duden flows by their place and supplies it with the necessary regelialia.",
    picture: mage3
  },
]

  return <Hero10Content style={{
    backgroundImage: `url(${area1})`,
    backgroundSize: 'cover'
  }}>
    <h1>Recent from blog</h1>
    <p>Far far away, behind the word mountains, far from the countries Vokalia and <br/> Consonantia, there live the blind texts.</p>
    <Hero10Container>
      {
        imageToMap.map((item)=> (
          <Hero10Image key={item.index}>
            <div className="container">
              <img src={item.picture} alt="" />
            </div>
            <div className="twoText">
              {item.date}
            </div>
            <p>{item.title}</p>
            <div className="last">
              {item.textTitle}
            </div>
          </Hero10Image>
        ))
      }
    </Hero10Container>
  </Hero10Content>
}

export default Hero10