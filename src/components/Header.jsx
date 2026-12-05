import { useState } from 'react'
const links = [['inicio','Início'],['cardapio','Cardápio'],['sobre','Sobre'],['contato','Contato']]
export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="container header-in">
        <a href="#inicio"><img className="logo" src="/images/logo.png" alt="Deck Gourmet — Música e comida boa" /></a>
        <nav className={open ? 'nav open' : 'nav'}>
          {links.map(([id, t]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t}</a>)}
          <a className="btn btn-red nav-cta" href="#contato" onClick={() => setOpen(false)}>Reservar mesa</a>
        </nav>
        <button className="burger" aria-label="Abrir menu" onClick={() => setOpen(!open)}><i /><i /><i /></button>
      </div>
    </header>
  )
}
