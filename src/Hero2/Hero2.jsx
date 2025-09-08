import {Hero2Container, Hero2Left, Hero2Right, Hero2About} from './Hero2Style'
import image1 from '../assets/about.jpg'
import image2 from '../assets/bg_4.jpg'

const Hero2 = () => {
  return <Hero2Container>
            <Hero2Left>
              <img src={image1} alt='about'/>
            </Hero2Left>
            <Hero2Right>
              <img src={image2} alt='bg' />
            </Hero2Right>
            <Hero2About>
              <div className="text_info">
                <h4><span>DISCOVER</span><br/>OUR STORY</h4>
                <p>On her way she met a copy. 
                  The copy warned the Little Blind Text, 
                  that where it came from it would have been rewritten a thousand times and everything that was left from its origin would be the word "and" and the Little Blind Text should turn around and return to its own, safe country. 
                  But nothing the copy said could convince her and so it didn’t take long until a few insidious Copy Writers ambushed her, made her drunk with Longe and Parole and dragged her into their agency, where they abused her for their.
                </p>
              </div>
            </Hero2About>
  </Hero2Container>
}

export default Hero2