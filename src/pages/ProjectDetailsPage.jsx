import { Navigate, useParams } from 'react-router'
import BackToTopButton from '../components/common/BackToTopButton.jsx'
import PageBanner from '../components/common/PageBanner.jsx'
import Footer from '../components/layout/Footer.jsx'
import Header from '../components/layout/Header.jsx'
import ProjectDetails from '../components/projects/ProjectDetails.jsx'
import projectBanner from '../assets/images/clients/bread1.jpg'
import { getProjectDetails } from '../data/projectDetails.js'

export default function ProjectDetailsPage() {
  const { slug } = useParams()
  const project = getProjectDetails(slug)

  if (!project) {
    return <Navigate to={`/not-implemented/projects/${slug}`} replace />
  }

  return (
    <div className="page-shell project-details-page">
      <Header />
      <main>
        <PageBanner
          title={project.title}
          watermark="DETAILS"
          backgroundImage={projectBanner}
          breadcrumbs={[{ label: 'Home', href: '/home' }, { label: 'Project Details', current: true }]}
        />
        <ProjectDetails project={project} />
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}
