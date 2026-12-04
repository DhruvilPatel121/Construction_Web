import { useEffect } from 'react'
import { Link } from 'react-router'
import BackToTopButton from '../components/common/BackToTopButton.jsx'
import Footer from '../components/layout/Footer.jsx'
import Header from '../components/layout/Header.jsx'
import PageBanner from '../components/common/PageBanner.jsx'
import SectionLabel from '../components/common/SectionLabel.jsx'
import bannerImage from '../assets/images/careers/bread2.jpg'
import process01 from '../assets/images/careers/process-01.png'
import process02 from '../assets/images/careers/process-02.png'
import process03 from '../assets/images/careers/process-03.png'
import process04 from '../assets/images/careers/process-04.png'

const benefits = [
  ['01', 'Consultation', 'Expert site assessment aligned with your vision and Gujarat regulations.', process01],
  ['02', 'Detailed Proposal', 'Clear plans and cost estimates with value-engineered solutions.', process02],
  ['03', 'Project Installation', 'Precision construction with advanced methods, strong workforce, and strict safety.', process03],
  ['04', 'Final Inspection', 'Rigorous quality checks ensuring top standards and compliance.', process04],
]

const applicationPath = '/not-implemented/apply-for-career?position=Assistant+Manager'

export default function CareersPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [])

  return (
    <div className="page-shell careers-page">
      <Header />
      <main>
        <PageBanner
          title="Career"
          watermark="Career"
          backgroundImage={bannerImage}
          breadcrumbs={[{ label: 'Home', href: '/home' }, { label: 'Career', current: true }]}
        />
        <section className="careers-intro section-paper" aria-labelledby="careers-intro-title">
          <div className="site-container">
            <div className="careers-intro__copy">
              <h2 id="careers-intro-title">Join Our Team</h2>
              <p>Siddhi Constructions can provide many career opportunities to many individuals in a fun working enviroment.</p>
            </div>
            <div className="careers-intro__contacts">
              <div>
                <h3>Drop you resume at:</h3>
                <p><span aria-hidden="true">✉</span> <a href="mailto:hr@siddhiconstructions.com">hr@siddhiconstructions.com</a></p>
              </div>
              <div>
                <h3>Call Us on our {'{HR}'}</h3>
                <p><span aria-hidden="true">◉</span> <a href="tel:+918238433406">+91 8238433406</a></p>
              </div>
            </div>
          </div>
        </section>
        <section className="careers-benefits section-paper" aria-labelledby="careers-benefits-title">
          <div className="site-container">
            <header className="careers-section-heading">
              <span className="careers-bg-title" aria-hidden="true">Process</span>
              <SectionLabel>Elevate Company</SectionLabel>
              <h2 id="careers-benefits-title">Company Benefits</h2>
            </header>
            <div className="careers-benefit-grid">
              {benefits.map(([number, title, description, icon]) => (
                <article className="careers-benefit" key={number}>
                  <div className="careers-benefit__icon"><img src={icon} alt="" /></div>
                  <span className="careers-benefit__number">{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="careers-vacancy section-paper" id="vacancy" aria-labelledby="careers-vacancy-title">
          <div className="site-container">
            <p className="careers-connection-status">Connected successfully</p>
            <header className="careers-section-heading">
              <span className="careers-bg-title" aria-hidden="true">Vacancy</span>
              <SectionLabel>Siddhi Constructions</SectionLabel>
              <h2 id="careers-vacancy-title">Open Vacancy</h2>
            </header>
            <article className="careers-vacancy-card">
              <span className="careers-vacancy-card__number">01.</span>
              <div>
                <h3><Link to={applicationPath}>Assistant Manager</Link></h3>
                <p><strong>Location:</strong> Maharastra Mumbai</p>
                <Link className="careers-vacancy-card__button" to={applicationPath}>Apply Now</Link>
              </div>
            </article>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}
