import Header from '../components/layout/Header.jsx'
import Footer from '../components/layout/Footer.jsx'
import BackToTopButton from '../components/common/BackToTopButton.jsx'
import PageBanner from '../components/common/PageBanner.jsx'
import bannerImage from '../assets/images/contact/breadcrumb-13.webp'
import phoneIcon from '../assets/images/contact/phone.svg'
import emailIcon from '../assets/images/contact/letter.png'
import officeIcon from '../assets/images/contact/office.svg'

const officeAddress = '102, Ashirwad Flats, Anchal Plots, Besides Lavanya Shopping Center, Near Ashok Pan House, City Light Main Road, City Light, SURAT-395007'

const contactCards = [
  {
    title: 'Call Center',
    icon: phoneIcon,
    content: (
      <>
        <a href="tel:+912612475383">+91261 - 2475383 / 2462042</a>
        <a href="tel:+918238433406">+918238433406</a>
      </>
    ),
  },
  {
    title: 'Email Address',
    icon: emailIcon,
    content: (
      <>
        <a href="mailto:hr@siddhiconstructions.com">hr@siddhiconstructions.com</a>
        <a href="mailto:hr@siddhiconstructions.com">hr@siddhiconstructions.com</a>
      </>
    ),
  },
  {
    title: 'Corporate Office',
    icon: officeIcon,
    wide: true,
    content: (
      <a
        href="https://maps.app.goo.gl/sZCFW3ZEotT41DuS8"
        target="_blank"
        rel="noreferrer"
      >
        {officeAddress}
      </a>
    ),
  },
]

export default function ContactPage() {
  return (
    <div className="page-shell contact-page">
      <Header />
      <main>
        <PageBanner
          title="Contact Us"
          watermark="Contact"
          backgroundImage={bannerImage}
          breadcrumbs={[
            { label: 'Home', href: '/home' },
            { label: 'Contact Us', current: true },
          ]}
        />

        <section className="contact-page__intro" aria-labelledby="contact-page-title">
          <div className="site-container contact-page__layout">
            <div className="contact-page__details">
              <p className="contact-page__eyebrow">Get In Touch</p>
              <h1 id="contact-page-title">We are always ready to help you and answer your questions</h1>
              <p className="contact-page__description">
                Khubsurat India welcomes clients for all kind of business inquiries and support. Get in touch with us now:
              </p>

              <div className="contact-page__cards">
                {contactCards.map((card) => (
                  <article className={`contact-page__card${card.wide ? ' contact-page__card--wide' : ''}`} key={card.title}>
                    <img src={card.icon} alt="" />
                    <h2>{card.title}</h2>
                    <div className="contact-page__card-content">{card.content}</div>
                  </article>
                ))}
              </div>
            </div>

            <form className="contact-page__form" onSubmit={(event) => event.preventDefault()}>
              <h2>Let’s Get in Touch</h2>
              <div className="contact-page__form-row">
                <label>
                  <span className="sr-only">Your Name</span>
                  <input type="text" name="name" placeholder="Your Name" required />
                </label>
                <label>
                  <span className="sr-only">Phone number</span>
                  <input type="tel" name="phone" placeholder="number" required />
                </label>
              </div>
              <label>
                <span className="sr-only">Email Address</span>
                <input type="email" name="email" placeholder="Email Address..." required />
              </label>
              <label>
                <span className="sr-only">Type Your Message</span>
                <textarea name="message" placeholder="Type Your Message" rows="6" required />
              </label>
              <button type="submit" className="btn-primary">Send Message</button>
            </form>
          </div>
        </section>

        <section className="contact-page__map" aria-labelledby="contact-map-title">
          <div className="site-container">
            <h2 id="contact-map-title" className="sr-only">Corporate Office Location</h2>
            <div className="contact-page__map-frame">
              <iframe
                title="Siddhi Constructions corporate office location"
                src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d551.67980277532!2d72.796831!3d21.165949!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjHCsDA5JzU3LjMiTiA3MsKwNDcnNDkuMCJF!5e1!3m2!1sen!2sin!4v1775477441077!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}
