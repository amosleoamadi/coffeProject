import { Her9Container, Hero9ContentUp, Hero9ContentDown } from './Hero9style'
import background from "../assets/bg_1.jpg"
import person1 from "../assets/person_2.jpg"
import person2 from "../assets/person_3.jpg"

const Hero9 = () => {
  return <Her9Container style={{
    backgroundImage: `url(${background})`,
    backgroundSize: "cover"
  }}>
    <Hero9ContentUp>
      <div className="textGroup">
        <p>Testimony</p>
        <h3>Customers Says</h3>
      </div>
      <p>Far far away, behind the word mountains, far from the countries Vokalia and <br/> Consonantia, there live the blind texts.</p>
    </Hero9ContentUp>
    <Hero9ContentDown>
      <div className='boxes'>
        <p>“Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small.”</p>
        <div className="image_name">
          <div className="imageholder">
            <img src={person2} alt="" />
          </div>
          <div className="ilustrate">
            <h4>Loise Kelly</h4>
            <p>Illustrator Designer</p>
          </div>
        </div>
      </div>
      <div className='boxes2'>
        <p>“Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar.”</p>
        <div className="image_name">
          <div className="imageholder">
            <img src={person1} alt="" />
          </div>
          <div className="ilustrate">
            <h4>Loise Kelly</h4>
            <p>Illustrator Designer</p>
          </div>
        </div>
      </div>
      <div className='boxes3'>
        <p>“Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small.”</p>
        <div className="image_name">
          <div className="imageholder">
            <img src={person2} alt="" />
          </div>
          <div className="ilustrate">
            <h4>Loise Kelly</h4>
            <p>Illustrator Designer</p>
          </div>
        </div>
      </div>
      <div className='boxes4'>
        <p>“Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small.”</p>
        <div className="image_name">
          <div className="imageholder">
            <img src={person1} alt="" />
          </div>
          <div className="ilustrate">
            <h4>Loise Kelly</h4>
            <p>Illustrator Designer</p>
          </div>
        </div>
      </div>
      <div className='boxes5'>
        <p>“Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small.”</p>
        <div className="image_name">
          <div className="imageholder">
            <img src={person2} alt="" />
          </div>
          <div className="ilustrate">
            <h4>Loise Kelly</h4>
            <p>Illustrator Designer</p>
          </div>
        </div>
      </div>
    </Hero9ContentDown>
  </Her9Container>
}

export default Hero9