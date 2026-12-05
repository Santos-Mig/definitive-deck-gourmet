import { gallery } from '../data.js'
import Img from './Img.jsx'
export default function Gallery() {
  return (
    <section id="galeria" className="section dark">
      <div className="container">
        <p className="eyebrow">Galeria</p>
        <h2>O Deck <em>por dentro</em></h2>
        <div className="gal">
          {gallery.map(([src, alt], i) => <figure key={src} className={`gi gi${i}`}><Img src={src} alt={alt} /><figcaption>{alt}</figcaption></figure>)}
        </div>
        <p className="note">* Fotos ilustrativas, sujeitas à aprovação do estabelecimento.</p>
      </div>
    </section>
  )
}
