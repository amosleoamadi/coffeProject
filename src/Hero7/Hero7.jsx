import { Hero7Content } from './Hero7Style'
import gallery1 from '../assets/gallery-1.jpg'
import gallery2 from '../assets/gallery-2.jpg'
import gallery3 from '../assets/gallery-3.jpg'
import gallery4 from '../assets/gallery-4.jpg'

const Hero7 = () => {
  const gallery = [gallery1, gallery2, gallery3, gallery4]
  return <Hero7Content>
      {
        gallery.map((item) =>(
          <div className="imagewrapper" key={item.index}>
            <img src={item} alt="" />
          </div>
        ))
      }
  </Hero7Content>
}

export default Hero7