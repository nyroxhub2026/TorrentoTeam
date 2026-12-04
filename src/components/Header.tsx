import { useState } from 'react'
import { Menu, X, Snowflake } from 'lucide-react'

const links = [
  ['Գլխավոր', '#home'], ['Մեր թիմը', '#features'], ['Դիմել թիմին', '#apply'],
  ['Տեղեկություն', '#info'], ['Պրոֆիլ', '#profile'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <a className="brand" href="#home"><span className="brand-mark"><Snowflake /></span>
      <span>TORRENTO TEAM<small>WINTER EDITION</small></span>
    </a>
    <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open}>
      {open ? <X size={18} /> : <Menu size={18} />} ԲԱՑԵԼ ՄԵՆՅՈՒՆ
    </button>
    {open && <nav className="menu-popover">
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>}
  </header>
}