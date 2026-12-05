import { useState } from 'react'
import { categories, menu } from '../data.js'
import Img from './Img.jsx'
export default function Menu() {
  const [cat, setCat] = useState(categories[0])
  return (
    <section id="cardapio" className="section">
      <div className="container">
        <p className="eyebrow">Cardápio</p>
        <h2>Refeição boa, <em>todo dia</em></h2>
        <div className="tabs">
          {categories.map(c => <button key={c} className={c === cat ? 'tab on' : 'tab'} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <div className="mgrid">
          {menu.filter(i => i.c === cat).map(i => (
            <article className="card" key={i.n}>
              <div className="card-img"><Img src={i.img} alt={i.n} /></div>
              <div className="card-body">
                <h3>{i.n}</h3>
                <span className="price">R$ {i.p}</span>
                <p>{i.d}</p>
                <button type="button" className="btn btn-red order">Pedir pelo WhatsApp</button>
              </div>
            </article>
          ))}
        </div>
        <p className="note">* Produtos, preços e fotos ilustrativos, sujeitos à aprovação do estabelecimento.</p>
      </div>
    </section>
  )
}
