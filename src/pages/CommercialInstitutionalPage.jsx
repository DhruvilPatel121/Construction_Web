import Header from '../components/layout/Header.jsx'
import Footer from '../components/layout/Footer.jsx'
import BackToTopButton from '../components/common/BackToTopButton.jsx'
import PageBanner from '../components/common/PageBanner.jsx'
import { Link } from 'react-router'
import projectApmcElevated from '../assets/images/project-apmc-elevated.jpeg'
import projectApmc from '../assets/images/project-apmc.jpg'
import projectJ9 from '../assets/images/project-j9.jpg'
import projectSurana from '../assets/images/project-surana.jpeg'
import projectSmimmer from '../assets/images/project-smimmer.jpeg'
import mtmImage from '../assets/images/6a632a7aaaac02.78465352.jpg'
import sardarImage from '../assets/images/6a1fb01d0dccf5.08606385.jpg'
import snsInterioImage from '../assets/images/6a6327d67b67a0.06461757.jpeg'
import snsPlatinaImage from '../assets/images/6a3a305757ea99.68267622.jpg'
import projectBanner from '../assets/images/commercial/project-banner.jpeg'
import niraliImage from '../assets/images/commercial/nirali-cancer-hospital.jpg'
import krushiImage from '../assets/images/commercial/krushi-bazar.jpg'
import apmcHotelImage from '../assets/images/commercial/apmc-5-star-hotel.jpeg'
import bankImage from '../assets/images/commercial/surat-district-co-operative-bank.jpg'
import sieccImage from '../assets/images/commercial/siecc.jpg'
import utopiaImage from '../assets/images/commercial/avadh-utopia-club.jpg'
import globalTextileImage from '../assets/images/commercial/global-textile-market.jpeg'
import flamingoImage from '../assets/images/commercial/flamingo-rajhans.jpg'
import j9ComplexImage from '../assets/images/commercial/j9-commercial-complex.jpg'
import ntmImage from '../assets/images/commercial/ntm.jpg'

const categories = [
  { label: 'Commercial & Institutional', href: '/commercial-institutional', current: true },
  { label: 'Industrial Construction', href: '/not-implemented/industrial-construction' },
  { label: 'Residential', href: '/not-implemented/residential' },
  { label: 'Developer', href: '/not-implemented/developer' },
  { label: 'Ongoing', href: '/not-implemented/ongoing' },
]

const projects = [
  ['Nirali Cancer Hospital', 'Nirali Cancer Hospital – Healthcare Project Client: Nirali Memorial Medical Trust (L&T Group initiative) L...', niraliImage, 'nirali-cancer-hospital'],
  ['Krushi Bazar', 'Krushi Bazar – Agricultural Retail Market (APMC Project) Client: Agricultural Produce Market Committee (APMC) ...', krushiImage, 'krushi-bazar'],
  ['APMC 5 Star Hotel', 'APMC 5 Star Hotel – Hospitality Project Client: Agricultural Produce Market Committee (APMC) Location: Sahara ...', apmcHotelImage, 'apmc-5-star-hotel'],
  ['APMC Auction Ring', 'Client: Agricultural Produce Market Committee (APMC) Location: Gujarat Project Type: Commercial Infrastructure / Agric...', projectApmc, 'apmc-auction-ring'],
  ['APMC Elevated Vegetable Market', 'Client: Agricultural Produce Market Committee (APMC) Location: Gujarat Project Type: Commercial Infrastructure / Eleva...', projectApmcElevated, 'apmc-elevated-vegetable-market'],
  ['Surat District Co Operative Bank Ltd', 'Surat District Co-operative Bank Ltd – Head Office Building Client: Surat District Co-operative Bank Ltd Locat...', bankImage, 'surat-district-co-operative-bank-ltd'],
  ['Smimmer Hospital For Surat Municipal Corporation', 'SMIMER Hospital (Surat Municipal Institute of Medical Education & Research) – Government Hospital Project C...', projectSmimmer, 'smimmer-hospital-for-surat-municipal-corporation'],
  ['Surat International Exhibition And Convention Center', 'Surat International Exhibition & Convention Centre – Commercial Project Client: Surat Chambers of Commerce ...', sieccImage, 'surat-international-exhibition-and-convention-center'],
  ['Avadh Utopia Club', 'Avadh Utopia Club – Premium Lifestyle & Recreation Club Client: Avadh Group / Avadh Developers Location: D...', utopiaImage, 'avadh-utopia-club'],
  ['New Sardar Traders Market', 'New Sardar Traders Market – Commercial Project Client: — Location: Surat, Gujarat Project Type: Traders...', sardarImage, 'new-sardar-traders-market'],
  ['Global Textile Market', 'Global Textile Market – Commercial Project Client: — Location: Surat, Gujarat Project Type: Textile Mar...', globalTextileImage, 'global-textile-market'],
  ['SNS Platina', 'SNS Platina – Commercial Complex Client: SNS Group Location: Surat, Gujarat Project Type: High-End Commercial...', snsPlatinaImage, 'sns-platina'],
  ['SNS Interio', 'SNS Interio – Commercial Business Hub Client: SNS Group Location: Bhatar Road, Surat, Gujarat Project Type: P...', snsInterioImage, 'sns-interio'],
  ['Flamingo for Rajhans', 'Commercial Complex Client: Rajhans Group Location: Gujarat Project Type: Commercial / Hospitality Infrastructure E...', flamingoImage, 'flamingo-for-rajhans'],
  ['MTM', 'Millennium Textile Market – Commercial Project Client: Millennium Textile Market Association / Developers Loca...', mtmImage, 'mtm'],
  ['J9 Commercial Complex', 'J9 Commercial Complex – Commercial Project Client: — Location: Adajan, Surat, Gujarat Project Type: Com...', j9ComplexImage, 'j9-commercial-complex'],
  ['J9 Commercial Building – Vesu', 'Client: Private Developer Location: Vesu, Surat, Gujarat Project Type: Commercial Infrastructure / Commercial Building...', projectJ9, 'j9-commercial-building-vesu'],
  ['NTM', 'New Textile Market – Commercial Project Client: — Location: Begumwadi, Surat, Gujarat Project Type: Tex...', ntmImage, 'ntm'],
  ['Surana 101', 'Project Location: Surat Client: Surana Group Project Name: Surana 101 Project Type: Premium Commercial Development C...', projectSurana, 'surana-101'],
]

export function ProjectCard({ project, category = 'Commercial & Institutional' }) {
  const [title, desc, image, slug] = project
  const href = `/not-implemented/projects/${slug}`

  return (
    <article className="commercial-project-card">
      <Link className="commercial-project-card__image-link" to={href}><img src={image} alt={title} loading="lazy" /></Link>
      <div className="commercial-project-card__content">
        <Link className="commercial-project-card__title-link" to={href}><h2>{title}</h2></Link>
        <p>{desc}</p>
        <span className="commercial-project-card__category">{category}</span>
        <Link className="btn-primary commercial-project-card__button" to={href}>Read More <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  )
}

export default function CommercialInstitutionalPage() {
  return (
    <div className="page-shell commercial-projects-page">
      <Header />
      <main>
        <PageBanner title="Commercial & Institutional" watermark="Projects" backgroundImage={projectBanner} breadcrumbs={[{ label: 'Home', href: '/home' }, { label: 'Our Projects', current: true }]} />
        <section className="commercial-projects-content" aria-labelledby="commercial-projects-title">
          <h1 id="commercial-projects-title" className="sr-only">Commercial &amp; Institutional Projects</h1>
          <nav className="commercial-project-tabs" aria-label="Project categories">
            {categories.map((category) => <Link className={category.current ? 'is-active' : ''} to={category.href} aria-current={category.current ? 'page' : undefined} key={category.label}>{category.label}</Link>)}
          </nav>
          <div className="commercial-projects-grid">
            {projects.map((project) => <ProjectCard key={project[0]} project={project} category="Commercial & Institutional" />)}
          </div>
        </section>
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}
