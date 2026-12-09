import Img from './Img.jsx'
export default function About() {
  return (
    <section id="sobre" className="section dark">
      <div className="container about">
        <div className="about-img"><Img src="sobre.jpg" alt="Ambiente do Deck Gourmet" /></div>
        <div>
          <p className="eyebrow">Sobre</p>
          <h2>Refeição boa <em>e boa música</em></h2>
          <p>O Deck Gourmet reúne refeições, almoços e marmitas com música boa em um só lugar. Pratos preparados com carinho, para o dia a dia ou para uma ocasião especial.</p>
          <p>Texto institucional demonstrativo, a ser substituído pelas informações oficiais do estabelecimento.</p>
        </div>
      </div>
    </section>
  )
}
