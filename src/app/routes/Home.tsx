import { HeroSection } from '@/components/HeroSection'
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
    <section id="sobre" className="studio-section about-studio">
      <div><h2>{en ? 'About the studio' : 'Sobre o estúdio'}</h2>
      <p>{en ? 'FruFru is Dayhele’s independent design studio. I work with visual identities, art direction and digital design, from choosing the type to putting the pieces together.' : 'O FruFru é o estúdio independente de design de Dayhele. Trabalho com identidade visual, direção de arte e design digital, da escolha da letra à composição das peças.'}</p></div>
    </section>
    <PortfolioBento />
    <section id="servicos" className="studio-section"><div><h2>{en ? 'Services' : 'Serviços'}</h2>
      <dl className="services-list">{services.map(([name,description]) => <div key={name}><dt>{name}</dt><dd>{description}</dd></div>)}</dl>
    </div></section>
    <FooterConnect />
  </>
}
