import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react'
import { clinicPhotos, photo } from '../../data/siteData'
type Props = { onBook: () => void }
export default function HeroSection({ onBook }: Props) { return (
<section className="hero" id="home">
  <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
  <div className="container hero-grid">
    <div className="hero-copy reveal">
      <div className="eyebrow"><span/> A DIFFERENT KIND OF DENTAL CARE</div>
      <h1>A healthier smile <em>starts here.</em></h1>
      <p>Experience exceptional dental care with advanced technology, thoughtful treatments, and a team that truly cares.</p>
      <div className="hero-actions"><button className="btn btn-primary" onClick={onBook}>Book an appointment <ArrowUpRight size={18}/></button><a className="text-link" href="#services">Explore our services <ArrowRight size={17}/></a></div>
      <div className="hero-proof"><div className="avatar-stack"><img src={photo('photo-1534528741775-53994a69daeb',100)} /><img src={photo('photo-1500648767791-00dcc994a43e',100)}/><img src={photo('photo-1531123897727-8f129e1688ce',100)}/></div><div><div className="stars">★★★★★ <b>4.9/5</b></div><small>Loved by 1,200+ happy patients</small></div></div>
    </div>
    <div className="hero-visual reveal">
      <div className="hero-image"><img src={clinicPhotos.dentistWoman} alt="Dentist treating a patient in a bright dental clinic"/></div>
      <div className="floating-note"><span className="note-icon"><ShieldCheck size={20}/></span><div><b>Care you can trust</b><small>Gentle. Personal. Exceptional.</small></div></div>
      <div className="image-caption"><span>01 / 04</span><span>SMILES MADE WITH CARE</span></div>
    </div>
  </div>
  <div className="hero-bottom container"><span>DESIGNED AROUND YOUR COMFORT</span><div className="bottom-line"/><span>SCROLL TO DISCOVER ↓</span></div>
</section>
) }
