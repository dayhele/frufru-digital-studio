import { HeroSection } from '@/components/HeroSection'
import { AboutStudio } from '@/components/AboutStudio'
import { PortfolioBento } from '@/components/PortfolioBento'
import { FooterConnect } from '@/components/FooterConnect'
import { useStudio } from '@/components/StudioPreferences'

export function Home() {
  const { en } = useStudio()
  const services = en ? [
    ['Visual identity','Logos, colour palettes and type systems that make a brand recognisable.'],
    ['Art direction','A visual direction that connects a concept to the images used in a campaign.'],
    ['Digital design','Interfaces and digital materials that bring the identity onto the screen.'],
  ] : [
    ['Identidade visual','Logotipos, paletas e sistemas tipográficos que tornam uma marca reconhecível.'],
    ['Direção de arte','Uma direção visual que conecta o conceito às imagens de uma campanha.'],
    ['Design digital','Interfaces e materiais digitais que levam a identidade para a tela.'],
  ]
  return <>
    <HeroSection />
    <AboutStudio />
    <PortfolioBento />
    <section id="servicos" className="studio-section"><div className="site-shell"><h2>{en ? 'Services' : 'Serviços'}</h2>
      <dl className="services-list">{services.map(([name,description]) => <div key={name}><dt>{name}</dt><dd>{description}</dd></div>)}</dl>
    </div></section>
    <FooterConnect />
  </>
}
