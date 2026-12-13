import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { services } from '../../data/siteData'
import Logo from '../ui/Logo'
type Props = { onBook: () => void }
export default function Footer({ onBook }: Props) {
  return (
<footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Logo/><p>Exceptional dental care, thoughtful people and confident smiles. Welcome to a better dental experience.</p><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram/></a><a href="#contact" aria-label="Facebook"><Facebook/></a><a href="#contact" aria-label="LinkedIn"><Linkedin/></a></div></div><div className="footer-col"><b>Explore</b><a href="#about">About us</a><a href="#services">Our services</a><a href="#our-team">Meet the team</a><a href="#gallery">Smile gallery</a></div><div className="footer-col"><b>Our services</b>{services.slice(0,5).map(s=><a href="#services" key={s.title}>{s.title}</a>)}</div><div className="footer-col footer-contact"><b>Say hello</b><span><MapPin/> 128 Wellness Avenue, New York</span><a href="tel:+15552486000"><Phone/> +1 (555) 248-6000</a><a href="mailto:hello@dentalia.com"><Mail/> hello@dentalia.com</a><button onClick={onBook}>Book your visit <ArrowUpRight size={16}/></button></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} DENTALIA. All rights reserved.</span><span>Made with care, for your smile.</span><a href="#home">Back to top ↑</a></div></div></footer>
  )
}
