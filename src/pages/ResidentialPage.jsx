import { Link } from 'react-router'
import Header from '../components/layout/Header.jsx'
import Footer from '../components/layout/Footer.jsx'
import BackToTopButton from '../components/common/BackToTopButton.jsx'
import PageBanner from '../components/common/PageBanner.jsx'
import { ProjectCard } from './CommercialInstitutionalPage.jsx'
import { residentialProjects } from '../data/residentialProjects.js'
import projectBanner from '../assets/images/commercial/project-banner.jpeg'

const categories = [
  { label: 'Commercial & Institutional', href: '/commercial-institutional' },
  { label: 'Industrial Construction', href: '/industrial-construction' },
  { label: 'Residential', href: '/residential', current: true },
  { label: 'Developer', href: '/developer' },
]

export default function ResidentialPage() {
  return (
    <div className="page-shell commercial-projects-page">
      <Header />
      <main>
        <PageBanner title="Residential" watermark="Projects" backgroundImage={projectBanner} breadcrumbs={[{ label: 'Home', href: '/home' }, { label: 'Our Projects', current: true }]} />
        <section className="commercial-projects-content" aria-labelledby="residential-projects-title">
          <h1 id="residential-projects-title" className="sr-only">Residential Projects</h1>
          <nav className="commercial-project-tabs" aria-label="Project categories">
            {categories.map((category) => <Link className={category.current ? 'is-active' : ''} to={category.href} aria-current={category.current ? 'page' : undefined} key={category.label}>{category.label}</Link>)}
          </nav>
          <div className="commercial-projects-grid">
            <p className="commercial-projects-status">Connected successfully</p>
            {residentialProjects.map((project) => <ProjectCard key={project[3]} project={project} category="Residential" />)}
          </div>
        </section>
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}
