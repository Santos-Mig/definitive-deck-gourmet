const items = [
  ['WhatsApp','(00) 00000-0000'],['Instagram','@seuinstagram'],
  ['Endereço','Rua Exemplo, 000 — Cidade/UF'],['Horário','Ter a Dom · 18h às 00h (exemplo)']]
export default function Contact() {
  return (
    <section id="contato" className="section dark">
      <div className="container">
        <p className="eyebrow">Contato</p>
        <h2>Fale com o <em>Deck</em></h2>
        <div className="contact">
          {items.map(([t, v]) => <div className="ci" key={t}><h4>{t}</h4><p>{v}</p></div>)}
        </div>
        <p className="note">* Dados de contato fictícios, a serem substituídos pelos oficiais.</p>
      </div>
    </section>
  )
}
