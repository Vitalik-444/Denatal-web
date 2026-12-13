import { ArrowRight, HeartHandshake, Microscope, Smile, Sparkles } from 'lucide-react'
import { clinicPhotos } from '../../data/siteData'
export default function AboutSection() { return (
<section className="section about-section" id="about">
  <div className="container about-grid">
    <div className="about-visual reveal"><img className="about-main" src={clinicPhotos.clinicInterior} alt="Bright, contemporary dental treatment room"/><div className="about-stamp"><span>YOUR SMILE</span><Smile size={28}/><span>OUR PASSION</span></div><div className="about-small"><img src={clinicPhotos.dentistMan} alt="Dentist providing attentive patient care"/></div></div>
    <div className="about-copy reveal"><div className="eyebrow"><span/> GET TO KNOW US</div><h2>More than dentistry.<br/><em>A better experience.</em></h2><p className="lead">At DENTALIA, we believe great dental care begins with listening. We bring together clinical excellence, thoughtful technology and a genuinely personal touch.</p><div className="benefit-list"><div><span><HeartHandshake size={20}/></span><div><b>Care that feels personal</b><small>We take time to understand you, your needs and your goals.</small></div></div><div><span><Microscope size={20}/></span><div><b>Technology with purpose</b><small>Modern tools help us make your care precise and comfortable.</small></div></div><div><span><Sparkles size={20}/></span><div><b>People who love what they do</b><small>A welcoming team dedicated to your healthiest smile.</small></div></div></div><a className="text-link" href="#team">Meet your care team <ArrowRight size={17}/></a></div>
  </div>
</section>
) }
