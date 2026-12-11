import { HeroSection } from '@/components/HeroSection'
import { AboutStudio } from '@/components/AboutStudio'
import { NewsletterInvite } from '@/components/NewsletterInvite'
import { PortfolioBento } from '@/components/PortfolioBento'
import { FooterConnect } from '@/components/FooterConnect'
import { StudioServices } from '@/components/StudioServices'

export function Home() {
  return <>
    <HeroSection />
    <AboutStudio />
    <NewsletterInvite />
    <PortfolioBento />
    <StudioServices />
    <FooterConnect />
  </>
}
