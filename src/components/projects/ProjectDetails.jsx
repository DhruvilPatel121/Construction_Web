import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'

function relatedHref(slug, currentSlug) {
  return slug === currentSlug ? `/projects/${slug}` : `/not-implemented/projects/${slug}`
}

export default function ProjectDetails({ project }) {
  const previousRef = useRef(null)
  const nextRef = useRef(null)
  const relatedPreviousRef = useRef(null)
  const relatedNextRef = useRef(null)
  const gallerySwiperRef = useRef(null)
  const relatedSwiperRef = useRef(null)

  useEffect(() => {
    const swiper = gallerySwiperRef.current
    if (!swiper) return
    swiper.params.navigation.prevEl = previousRef.current
    swiper.params.navigation.nextEl = nextRef.current
    swiper.navigation.init()
    swiper.navigation.update()
  }, [])

  useEffect(() => {
    const swiper = relatedSwiperRef.current
    if (!swiper) return
    swiper.params.navigation.prevEl = relatedPreviousRef.current
    swiper.params.navigation.nextEl = relatedNextRef.current
    swiper.navigation.init()
    swiper.navigation.update()
  }, [])

  return (
    <>
      <section className="project-detail-gallery" aria-label={`${project.title} image gallery`}>
        <div className="site-container project-detail-gallery__container">
          <Swiper
            className="project-detail-gallery__swiper"
            modules={[Autoplay, Navigation]}
            loop
            speed={700}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            onSwiper={(swiper) => { gallerySwiperRef.current = swiper }}
            slidesPerView={1}
            allowTouchMove
          >
            {project.images.map((image, index) => (
              <SwiperSlide key={image}>
                <img src={image} alt={`${project.title} view ${index + 1}`} />
              </SwiperSlide>
            ))}
          </Swiper>
          <button ref={previousRef} type="button" className="project-detail-arrow project-detail-arrow--previous" aria-label="Previous project image">‹</button>
          <button ref={nextRef} type="button" className="project-detail-arrow project-detail-arrow--next" aria-label="Next project image">›</button>
        </div>
      </section>

      <section className="project-detail-information" aria-labelledby="project-detail-title">
        <div className="site-container">
          <article className="project-detail-card">
            <h2 id="project-detail-title">{project.title}</h2>
            <p className="project-detail-subtitle"><strong>{project.subtitle}</strong></p>
            <dl className="project-detail-meta">
              <div><dt>Client:</dt><dd>{project.client}</dd></div>
              <div><dt>Location:</dt><dd>{project.location}</dd></div>
              <div><dt>Project Type:</dt><dd>{project.projectType}</dd></div>
              <div><dt>Executed By:</dt><dd>{project.executedBy}</dd></div>
            </dl>
            <hr />
            <h3>{project.descriptionTitle}</h3>
            {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </article>
        </div>
      </section>

      <section className="project-related" aria-labelledby="project-related-title">
        <div className="site-container">
          <div className="project-related__heading">
            <h2 id="project-related-title">Related Projects in {project.category}</h2>
            <div className="project-related__controls">
              <button ref={relatedPreviousRef} type="button" aria-label="Previous related project">←</button>
              <button ref={relatedNextRef} type="button" aria-label="Next related project">→</button>
            </div>
          </div>
          <Swiper
            className="project-related__swiper"
            modules={[Navigation]}
            onSwiper={(swiper) => { relatedSwiperRef.current = swiper }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{ 560: { slidesPerView: 2 }, 900: { slidesPerView: 3 }, 1400: { slidesPerView: 6 } }}
          >
            {project.relatedProjects.map(([title, slug, image]) => (
              <SwiperSlide key={slug}>
                <Link className="project-related-card" to={relatedHref(slug, project.slug)}>
                  <img src={image} alt={title} loading="lazy" />
                  <h3>{title}</h3>
                  <p>{project.category}</p>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  )
}
