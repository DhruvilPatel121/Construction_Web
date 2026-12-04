import { Link, useLocation } from 'react-router'
import Header from '../components/layout/Header.jsx'
import Footer from '../components/layout/Footer.jsx'
import BackToTopButton from '../components/common/BackToTopButton.jsx'
import PageBanner from '../components/common/PageBanner.jsx'

function getDestination(pathname) {
  return pathname.replace('/not-implemented/', '').replaceAll('-', ' ')
}

export default function UnavailablePage() {
  const { pathname } = useLocation()
  const destination = getDestination(pathname)

  return (
    <div className="page-shell unavailable-page">
      <Header />
      <main>
        <PageBanner title="Coming Soon" watermark="SIDDHI" breadcrumbs={[{ label: 'Home', href: '/home' }, { label: 'Coming Soon', current: true }]} />
        <section className="unavailable-page__content" aria-labelledby="unavailable-title">
          <h1 id="unavailable-title">This local page is not implemented yet.</h1>
          <p>The requested destination (<strong>{destination}</strong>) is not available in this local application yet.</p>
          <Link className="btn-primary" to="/commercial-institutional">Return to Commercial &amp; Institutional</Link>
        </section>
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}
