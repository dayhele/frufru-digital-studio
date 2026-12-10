import { HeroSection } from '@/components/HeroSection'
import { AboutStudio } from '@/components/AboutStudio'
import { PortfolioBento } from '@/components/PortfolioBento'
import { FooterConnect } from '@/components/FooterConnect'
import { StudioServices } from '@/components/StudioServices'

export function Home() {
  return <>
    <HeroSection />
    <AboutStudio />
    <PortfolioBento />
    <StudioServices />
    <FooterConnect />
  </>
}
