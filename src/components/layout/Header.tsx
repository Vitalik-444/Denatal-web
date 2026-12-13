import { useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import Logo from '../ui/Logo'

type HeaderProps = {
  scrolled: boolean
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  onBook: () => void
}

export default function Header({ scrolled, theme, onToggleTheme, onBook }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const book = () => { onBook(); closeMenu() }
  const navItems = ['About', 'Services', 'Our team', 'Gallery', 'Contact']

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-wrap">
        <Logo />
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#home" onClick={closeMenu}>Home</a>
          {navItems.map(item => <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} onClick={closeMenu}>{item}</a>)}
          <button className="mobile-book" onClick={book}>Book an appointment <ArrowUpRight size={16} /></button>
        </nav>
        <button className="theme-toggle" onClick={onToggleTheme} aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'} title={theme === 'light' ? 'Dark theme' : 'Light theme'}>{theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}</button>
        <button className="nav-cta" onClick={book}>Book an appointment <ArrowUpRight size={16} /></button>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </header>
  )
}
