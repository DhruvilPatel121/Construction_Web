import Header from '../components/layout/Header.jsx'
import Footer from '../components/layout/Footer.jsx'
import BackToTopButton from '../components/common/BackToTopButton.jsx'
import PageBanner from '../components/common/PageBanner.jsx'
import SectionLabel from '../components/common/SectionLabel.jsx'
import bannerImage from '../assets/images/clients/bread1.jpg'

import waaree from '../assets/images/clients/waaree.jpeg'
import tataEnterprise from '../assets/images/clients/tata-enterprise.webp'
import adaniSolar from '../assets/images/clients/adani-solar.webp'
import relianceEnergy from '../assets/images/clients/reliance-energy.webp'
import avadhUtopia from '../assets/images/clients/avadh-utopia.webp'
import adani from '../assets/images/clients/adani.webp'
import essar from '../assets/images/clients/essar.webp'
import gspc from '../assets/images/clients/gspc.webp'
import lt from '../assets/images/clients/lt.webp'
import rajhans from '../assets/images/clients/rajhans.webp'
import suratMunicipalCorporation from '../assets/images/clients/surat-municipal-corporation.webp'
import suzlon from '../assets/images/clients/suzlon.webp'
import dgvcl from '../assets/images/clients/dgvcl.webp'
import amul from '../assets/images/clients/amul.png'
import bhilosa from '../assets/images/clients/bhilosa-industries.webp'
import strides from '../assets/images/clients/strides.webp'
import apmc from '../assets/images/clients/apmc.webp'
import globalWindPower from '../assets/images/clients/global-wind-power.webp'
import smimer from '../assets/images/clients/smimer.webp'
import smc from '../assets/images/clients/smc.webp'
import kamrej from '../assets/images/clients/kamrej.webp'
import blackInk from '../assets/images/clients/black-ink-surat.webp'
import dorf from '../assets/images/clients/dorf.webp'
import ddff from '../assets/images/clients/ddff.webp'
import sahkarBank from '../assets/images/clients/sahkarbank.webp'
import siecc from '../assets/images/clients/siecc.webp'
import snsDevelopers from '../assets/images/clients/sns-developers.webp'
import surana from '../assets/images/clients/surana.webp'
import tataEnterpriseAlt from '../assets/images/clients/tata-enterprise-alt.webp'

const clients = [
  ['Waaree', waaree],
  ['Tata Enterprise', tataEnterprise],
  ['Adani Solar', adaniSolar],
  ['Reliance Energy', relianceEnergy],
  ['Avadh Utopia', avadhUtopia],
  ['Adani', adani],
  ['Essar Steel', essar],
  ['Gujarat State Petroleum Corporation', gspc],
  ['Larsen & Toubro', lt],
  ['Rajhans', rajhans],
  ['Surat Municipal Corporation', suratMunicipalCorporation],
  ['Suzlon', suzlon],
  ['DGVCL', dgvcl],
  ['Amul', amul],
  ['Bhilosa Industries', bhilosa],
  ['Strides Arcolab', strides],
  ['APMC Surat', apmc],
  ['Global Wind Power', globalWindPower],
  ['SMIMER', smimer],
  ['SMC', smc],
  ['Kamrej', kamrej],
  ['Black Ink Surat', blackInk],
  ['Dorf Ketal', dorf],
  ['Dairy Development Federation', ddff],
  ['Surat District Co-operative Bank', sahkarBank],
  ['Surat International Exhibition and Convention Centre', siecc],
  ['SNS Developers', snsDevelopers],
  ['Surana', surana],
  ['Tata Enterprise', tataEnterpriseAlt],
]

export default function OurClientsPage() {
  return (
    <div className="page-shell our-clients-page">
      <Header />
      <main>
        <PageBanner
          title="Our Clients"
          watermark="Clients"
          backgroundImage={bannerImage}
          breadcrumbs={[{ label: 'Home', href: '/home' }, { label: 'Our Clients', current: true }]}
        />
        <section className="our-clients-content" aria-labelledby="our-clients-title">
          <div className="site-container">
            <header className="our-clients-heading">
              <SectionLabel>Client&apos;s We Work For</SectionLabel>
              <h1 id="our-clients-title">What Our Client&apos;s Say After<br />Get Our Service</h1>
            </header>
            <div className="clients-logo-grid our-clients-grid">
              {clients.map(([name, logo], index) => (
                <article className="client-brand-card" key={`${name}-${index}`}>
                  <div className="client-logo-wrapper">
                    <img src={logo} alt={name} loading="lazy" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}
