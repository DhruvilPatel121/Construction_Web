import { Link } from 'react-router'
import Header from '../components/layout/Header.jsx'
import Footer from '../components/layout/Footer.jsx'
import BackToTopButton from '../components/common/BackToTopButton.jsx'
import PageBanner from '../components/common/PageBanner.jsx'
import { ProjectCard } from './CommercialInstitutionalPage.jsx'
import projectBanner from '../assets/images/commercial/project-banner.jpeg'
import dumbhalImage from '../assets/images/developer/dumbhal-redevelopment.jpg'
import sardarImage from '../assets/images/developer/new-sardar-traders-market.jpg'
import aavishkarImage from '../assets/images/developer/aavishkar-corporation.webp'
import lavanayaImage from '../assets/images/developer/lavanaya.png'

const categories = [
  { label: 'Commercial & Institutional', href: '/commercial-institutional' },
  { label: 'Industrial Construction', href: '/not-implemented/industrial-construction' },
  { label: 'Residential', href: '/not-implemented/residential' },
  { label: 'Developer', href: '/developer', current: true },
  { label: 'Ongoing', href: '/not-implemented/ongoing' },
]

const projects = [
  ['Dumbhal Redevelopment Project Under PPP (Dumbhal) Surat Area', "For Surat Municipal Corporation & Dumbhal Tenament Residents At Dumbhal, Surat Gujarat's First Biggest Ten...", dumbhalImage, 'dumbhal-redevelopment-project-under-ppp-dumbhal-surat-area'],
  ['New Sardar Traders Market', 'Market At Surat ...', sardarImage, 'new-sardar-traders-market'],
  ['Aavishkar Corporation', '...', aavishkarImage, 'aavishkar-corporation'],
  ['Lavanaya', 'Lavanya – Shopping Mall Client: — Location: City Light, Surat, Gujarat Project Type: Shopping Mall / Co...', lavanayaImage, 'lavanaya'],
]

export default function DeveloperPage() {
  return (
    <div className="page-shell commercial-projects-page">
      <Header />
      <main>
        <PageBanner title="Developer" watermark="Projects" backgroundImage={projectBanner} breadcrumbs={[{ label: 'Home', href: '/home' }, { label: 'Our Projects', current: true }]} />
        <section className="commercial-projects-content" aria-labelledby="developer-projects-title">
          <h1 id="developer-projects-title" className="sr-only">Developer Projects</h1>
          <nav className="commercial-project-tabs" aria-label="Project categories">
            {categories.map((category) => <Link className={category.current ? 'is-active' : ''} to={category.href} aria-current={category.current ? 'page' : undefined} key={category.label}>{category.label}</Link>)}
          </nav>
          <div className="commercial-projects-grid">
            <p className="commercial-projects-status">Connected successfully</p>
            {projects.map((project) => <ProjectCard key={project[0]} project={project} category="Developer" />)}
          </div>
        </section>
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}
