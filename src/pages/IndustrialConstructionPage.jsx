import { Link } from 'react-router'
import Header from '../components/layout/Header.jsx'
import Footer from '../components/layout/Footer.jsx'
import BackToTopButton from '../components/common/BackToTopButton.jsx'
import PageBanner from '../components/common/PageBanner.jsx'
import { ProjectCard } from './CommercialInstitutionalPage.jsx'
import projectBanner from '../assets/images/commercial/project-banner.jpeg'
import crestonImage from '../assets/images/industrial/creston-for-rajhans-surat.jpeg'
import waareeImageOne from '../assets/images/industrial/waaree-industries-10-gw-plant-1.jpeg'
import waareeImageTwo from '../assets/images/industrial/waaree-industries-10-gw-plant-2.jpeg'
import adaniSolarImage from '../assets/images/industrial/adani-group-mundra-solar-technology.webp'
import adaniCopperImage from '../assets/images/industrial/adani-group-kutch-copper.png'
import tataRallisImage from '../assets/images/industrial/tata-group-rallis-india.jpeg'
import tataDahejImage from '../assets/images/industrial/tata-group-rallis-india-dahej.png'
import amulPanchamrutImage from '../assets/images/industrial/amul-dairy-panchamrut.jpg'
import amulKhandiaImage from '../assets/images/industrial/amul-dairy-khandia-warehouse.png'
import amulChillerImage from '../assets/images/industrial/amul-dairy-chiller-plant.png'
import amulCattleFeedImage from '../assets/images/industrial/amul-dairy-cattle-feed-plant.png'
import gspcDholkaImage from '../assets/images/industrial/gspc-dholka-tarapur.jpg'
import gspcHaziraImage from '../assets/images/industrial/gspc-hazira.jpeg'
import relianceImage from '../assets/images/industrial/reliance-infrastructure-chembur.png'
import dorfImage from '../assets/images/industrial/dorf-ketal-catalyst.jpeg'
import torrentKatargamImage from '../assets/images/industrial/torrent-power-katargam.png'
import torrentAdajanImage from '../assets/images/industrial/torrent-power-adajan.png'
import torrentAlthanImage from '../assets/images/industrial/torrent-power-althan.png'
import torrentCinemaImage from '../assets/images/industrial/torrent-power-cinema-road.png'
import suzlonImage from '../assets/images/industrial/suzlon-infrastructure.png'
import stridesImage from '../assets/images/industrial/strides-arcolab.png'
import nacelleImage from '../assets/images/industrial/nacelle-tower-factory.jpg'
import bhilosaImage from '../assets/images/industrial/bhilosa-industries.png'
import narmadaImage from '../assets/images/industrial/narmada-sugar-factory.png'
import kamrejSugarImage from '../assets/images/industrial/kamrej-sugar-factory.png'
import kamrejDistilleriesImage from '../assets/images/industrial/kamrej-distilleries.png'
import receivingStationImage from '../assets/images/industrial/gs-receiving-station.png'
import vsMillsImage from '../assets/images/industrial/vs-mills.png'
import ksMillsImage from '../assets/images/industrial/ks-mills.png'
import btMillsImage from '../assets/images/industrial/bt-mills.png'
import csMillsImage from '../assets/images/industrial/cs-mills.png'
import ionExchangeImage from '../assets/images/industrial/ion-exchange.png'
import lsMillsImage from '../assets/images/industrial/ls-mills.jpg'

const categories = [
  { label: 'Commercial & Institutional', href: '/commercial-institutional' },
  { label: 'Industrial Construction', href: '/industrial-construction', current: true },
  { label: 'Residential', href: '/residential' },
  { label: 'Developer', href: '/developer' },
]

const projects = [
  ['CRESTON for Rajhans – Surat', 'High-End Residential Apartments Project Location: Surat Project Type: Luxury Residential Apartments Client: Rajhans...', crestonImage, 'creston-for-rajhans-surat'],
  ['Waaree Industries – 10 GW Plant (One of India’s Largest Solar Manufacturing Facilities)', 'Client: Waree Industries Ltd. Location: Chikhli, Gujarat Project Type: Industrial Infrastructure / Solar Manufacturing...', waareeImageOne, 'waaree-industries-10-gw-plant-one-of-indias-largest-solar-manufacturing-facilities'],
  ['Waaree Industries – 10 GW Plant (One of India’s Largest Solar Manufacturing Facilities)', 'Client: Waree Industries Ltd. Location: Chikhli, Gujarat Project Type: Industrial Infrastructure / Solar Manufacturing...', waareeImageTwo, 'waaree-industries-10-gw-plant-one-of-indias-largest-solar-manufacturing-facilities-2'],
  ['Adani Group (Mundra Solar Technology Limited)', 'Solar Manufacturing & Industrial Project Project Location: Mundra Client: Mundra Solar Technology Limited (Adani...', adaniSolarImage, 'adani-group-mundra-solar-technology-limited'],
  ['Adani Group (Kutch Copper Ltd. Mundra)', 'Adani Group – Kutch Copper Limited (KCL), Mundra Kutch Copper Limited (KCL), a subsidiary of the Adani Group, h...', adaniCopperImage, 'adani-group-kutch-copper-ltd-mundra'],
  ['Tata Group (Rallis India Limited)', 'An agri-inputs provider & a subsidiary of a TATA Chemicals At Chemical Zone, Dahej Factory Building with Machi...', tataRallisImage, 'tata-group-rallis-india-limited'],
  ['Tata Group (Rallis India Limited Dahej)', 'An agri-inputs provider & a subsidiary of a TATA Chemicals At SEZ-2, Dahej Factory Buildi...', tataDahejImage, 'tata-group-rallis-india-limited-dahej'],
  ['Amul Dairy (Panchamrut Dairy)', 'At Taloja MIDC, Navi Mumbai Civil Construction of 13 LLPD Milk Dairy for... The Panchmahal District Co.operative Milk...', amulPanchamrutImage, 'amul-dairy-panchamrut-dairy'],
  ['Amul Dairy Panchamrut Dairy – Khandia Warehouse', 'Client: The Panchmahal District Co-operative Milk Producers’ Union Ltd. (Amul Dairy) Location: Khandia, Gujarat ...', amulKhandiaImage, 'amul-dairy-panchamrut-dairy-khandia-warehouse'],
  ['Amul Dairy (Panchamrut Dairy) Chiller Plant – 1.3 MLD', 'The Amul Dairy (Panchamrut Dairy) Chiller Plant – 1.3 MLD project is an important dairy infrastructure d...', amulChillerImage, 'amul-dairy-panchamrut-dairy-chiller-plant-1-3-mld'],
  ['Amul Dairy (Panchamrut Dairy) Cattle Feed Plant', 'The Amul Dairy (Panchamrut Dairy) Cattle Feed Plant with Canal & Infrastructure Development project is a significant...', amulCattleFeedImage, 'amul-dairy-panchamrut-dairy-cattle-feed-plant'],
  ['Gujarat State Petroleum Corporation Ltd – Dholka & Tarapur', 'Oil Drilling Platform Project Project Location: Dholka & Tarapur Client: Gujarat State Petroleum Corporation Ltd...', gspcDholkaImage, 'gujarat-state-petroleum-corporation-ltd-dholka-tarapur'],
  ['Gujarat State Petroleum Corporation', 'Oil Drilling Platform For Gspcl At Hazira, Surat Area: 4,00,000 Sq. Ft. First ever CNG Station constructed for ...', gspcHaziraImage, 'gujarat-state-petroleum-corporation'],
  ['Reliance Infrastructure Limited – Chembur', 'Gas Insulated Substation (GIS) Project Project Location: Chembur Client: Reliance Infrastructure Limited Project Ty...', relianceImage, 'reliance-infrastructure-limited-chembur'],
  ['DORF KETAL CATALYST LIMITED', 'Dorf Ketal Catalyst Limited – Industrial Factory Building Client: Dorf Ketal Catalyst Limited Location: Mundra...', dorfImage, 'dorf-ketal-catalyst-limited'],
  ['Torrent Power (Surat Electricity Co Ltd) - Katargam', 'Surat Electricity Co. Ltd – Receiving Station & Control Room Building Client: Surat Electricity Co. Ltd Lo...', torrentKatargamImage, 'torrent-power-surat-electricity-co-ltd-katargam'],
  ['Torrent Power (Surat Electricity Co. Ltd.) – Adajan', 'The Torrent Power (Surat Electricity Co. Ltd.) – Adajan project was successfully executed through Siddhi Construct...', torrentAdajanImage, 'torrent-power-surat-electricity-co-ltd-adajan'],
  ['Torrent Power (Surat Electricity Co Ltd) - Althan', 'Client: Althan Electricity Co. Ltd Location: Surat, Gujarat Project Type: Utility Infrastructure / Elec...', torrentAlthanImage, 'torrent-power-surat-electricity-co-ltd-althan'],
  ['Torrent Power (Surat Electricity Co. Ltd.) – Cinema Road, Surat', 'Client: Torrent Power (Surat Electricity Co. Ltd.) Location: Cinema Road, Surat, Gujarat Project Type: Utility Infrast...', torrentCinemaImage, 'torrent-power-surat-electricity-co-ltd-cinema-road-surat'],
  ['Suzlon Infrastructure Pvt Ltd', 'Suzlon Infrastructure Pvt. Ltd. – SEZ Infrastructure Works Client: Suzlon Infrastructure Pvt. Ltd. Location: V...', suzlonImage, 'suzlon-infrastructure-pvt-ltd'],
  ['Strides Arcolab Ltd – Panoli, Ankleshwar', 'Industrial Construction Project Project Location: Panoli, Ankleshwar Client: Strides Arcolab Ltd Industry: Pharmace...', stridesImage, 'strides-arcolab-ltd-panoli-ankleshwar'],
  ['Nacelle And Tower Factory Building', 'Nacelle and Tower Factory Building – Industrial Project Client: Global Wind Power Ltd Location: Silvassa, Dadr...', nacelleImage, 'nacelle-and-tower-factory-building'],
  ['BHILOSA INDUSTRIES PVT. LTD.', 'Bhilosa Industries Pvt. Ltd. – Textile Yarn Factory Client: Bhilosa Industries Pvt. Ltd. Location: Silvassa, D...', bhilosaImage, 'bhilosa-industries-pvt-ltd'],
  ['Narmada Sugar Factory – Rajpipla', 'Chimney & Machinery Foundation Work Project Location: Rajpipla Client: Narmada Sugar Factory Contractor: Siddhi...', narmadaImage, 'narmada-sugar-factory-rajpipla'],
  ['Kamrej Sugar Factory', 'Sugar Factory Distillery Plant At Kamrej Distillery Plant for Sugar Factory at Kamrej completed in the tight sched...', kamrejSugarImage, 'kamrej-sugar-factory'],
  ['Kamrej Distilleries Ltd.', 'Client: Kamrej Distilleries Ltd. Location: Kamrej, Surat, Gujarat Project Type: Industrial Infrastructure / Distillery...', kamrejDistilleriesImage, 'kamrej-distilleries-ltd'],
  ['G/S Receiving Station for Reliance Power Ltd.', 'Client: Reliance Power Ltd. Location: Gujarat Project Type: Utility Infrastructure / Grid Substation Receiving Station...', receivingStationImage, 'g-s-receiving-station-for-reliance-power-ltd'],
  ['V S Mills Limited – Pipodra, Surat', 'Yarn Twisting Unit Project Project Location: Pipodra, Surat Client: Vibhuti Silk Mills Limited Industry: Textile &...', vsMillsImage, 'v-s-mills-limited-pipodra-surat'],
  ['K S Mills Limited', 'Kusum Silk Mills Limited is a premier Dyeing & Printing Unit that required a high-performance industrial facility. S...', ksMillsImage, 'k-s-mills-limited'],
  ['B T Mills – Surat', 'Bhavani Textile Mills: Industrial Construction Project Project Location: Surat Client: Bhavani Textile Mills Indust...', btMillsImage, 'b-t-mills-surat'],
  ['C S Mills Limited – Surat', 'Dyeing & Printing Unit Project Project Location: Surat Client: Chandan Silk Mills Limited Industry: Textile &...', csMillsImage, 'c-s-mills-limited-surat'],
  ['Ion Exchange Ltd – Barbodhan', 'Project Location: Barbodhan Client: Ion Exchange Ltd Industry: Water Treatment & Environmental Engineering Contra...', ionExchangeImage, 'ion-exchange-ltd-barbodhan'],
  ['L S Mills Limited – Karanj, Kim, Surat', 'Lohiya Silk Mills Limited - Texturising Factory Project Project Location: Karanj, Kim, Surat Client: Lohiya Silk Mil...', lsMillsImage, 'l-s-mills-limited-karanj-kim-surat'],
]

export default function IndustrialConstructionPage() {
  return (
    <div className="page-shell commercial-projects-page">
      <Header />
      <main>
        <PageBanner title="Industrial Construction" watermark="Projects" backgroundImage={projectBanner} breadcrumbs={[{ label: 'Home', href: '/home' }, { label: 'Our Projects', current: true }]} />
        <section className="commercial-projects-content" aria-labelledby="industrial-projects-title">
          <h1 id="industrial-projects-title" className="sr-only">Industrial Construction Projects</h1>
          <nav className="commercial-project-tabs" aria-label="Project categories">
            {categories.map((category) => <Link className={category.current ? 'is-active' : ''} to={category.href} aria-current={category.current ? 'page' : undefined} key={category.label}>{category.label}</Link>)}
          </nav>
          <div className="commercial-projects-grid">
            <p className="commercial-projects-status">Connected successfully</p>
            {projects.map((project) => <ProjectCard key={`${project[0]}-${project[3]}`} project={project} category="Industrial Construction" />)}
          </div>
        </section>
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}
