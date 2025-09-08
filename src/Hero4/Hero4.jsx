import {Hero4Contents, Hero4LeftContainer, Hero4RightContainer} from "./Hero4Style"
import Button from "../Components/Button"
import image3 from "../assets/menu-1.jpg"
import image4 from "../assets/menu-2.jpg"
import image5 from "../assets/menu-3.jpg"
import image6 from "../assets/menu-4.jpg"
import bg4 from "../assets/bg_4.jpg"

const Hero4 = () => {
  const images = [image3, image4, image5, image6]
  return <Hero4Contents style={{
    backgroundImage: `url(${bg4})`,
    backgroundSize: 'cover'
  }}>
    <Hero4LeftContainer>
      <div className="text_sty">
        <span>DISCOVER</span>
        <h4>OUR MENU</h4>
      </div>
      <p>Far far away, behind the word mountains, far from the countries<br/>Vokalia and Consonantia, there live the blind texts. 
        Separated they<br/>live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.
      </p>
      <Button text="View Full Menu" className="view-btn" />
    </Hero4LeftContainer>
    <Hero4RightContainer>
      {
        images.map((item) => (
          <div className="image_wrapper" key={item.index}>
            <img src={item} alt="" />
          </div>
        ))
      }
    </Hero4RightContainer>
  </Hero4Contents>
}

export default Hero4