import {
  AboutSection,
  ContactSection,
  DeliverySection,
  ExperiencesSection,
  PortfolioSection,
  ProfileSection,
  StackTechnique,
} from "@/app/_sections"

export default function Home() {
  return (
    <>
      <ProfileSection />
      <AboutSection />
      <PortfolioSection />
      <DeliverySection />
      <ExperiencesSection />
      <StackTechnique />
      <ContactSection />
    </>
  )
}
