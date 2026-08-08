import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { FeaturedProductSection } from './components/FeaturedProductSection'
import { HeroSection } from './components/HeroSection'
import { ProductConceptsSection } from './components/ProductConceptsSection'
import { WorkingProcessSection } from './components/WorkingProcessSection'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'

function App() {
  return <><SiteHeader /><main><HeroSection /><FeaturedProductSection /><ProductConceptsSection /><WorkingProcessSection /><AboutSection /><ContactSection /></main><SiteFooter /></>
}

export default App
