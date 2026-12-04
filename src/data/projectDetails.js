import niraliSlide1 from '../assets/images/project-details/nirali/slide-1.jpg'
import niraliSlide2 from '../assets/images/project-details/nirali/slide-2.jpg'
import niraliSlide3 from '../assets/images/project-details/nirali/slide-3.jpg'
import niraliSlide4 from '../assets/images/project-details/nirali/slide-4.jpg'
import smimmerImage from '../assets/images/project-smimmer.jpeg'
import sieccImage from '../assets/images/commercial/siecc.jpg'
import mtmImage from '../assets/images/6a632a7aaaac02.78465352.jpg'
import sardarImage from '../assets/images/6a1fb01d0dccf5.08606385.jpg'
import ntmImage from '../assets/images/commercial/ntm.jpg'
import krushiImage from '../assets/images/commercial/krushi-bazar.jpg'
import flamingoImage from '../assets/images/commercial/flamingo-rajhans.jpg'
import bankImage from '../assets/images/commercial/surat-district-co-operative-bank.jpg'
import apmcHotelImage from '../assets/images/commercial/apmc-5-star-hotel.jpeg'
import utopiaImage from '../assets/images/commercial/avadh-utopia-club.jpg'

const relatedProjects = [
  ['Smimmer Hospital For Surat Municipal Corporation', 'smimmer-hospital-for-surat-municipal-corporation', smimmerImage],
  ['Surat International Exhibition And Convention Center', 'surat-international-exhibition-and-convention-center', sieccImage],
  ['MTM', 'mtm', mtmImage],
  ['New Sardar Traders Market', 'new-sardar-traders-market', sardarImage],
  ['NTM', 'ntm', ntmImage],
  ['Krushi Bazar', 'krushi-bazar', krushiImage],
  ['Flamingo for Rajhans', 'flamingo-for-rajhans', flamingoImage],
  ['Surat District Co Operative Bank Ltd', 'surat-district-co-operative-bank-ltd', bankImage],
  ['APMC 5 Star Hotel', 'apmc-5-star-hotel', apmcHotelImage],
  ['Avadh Utopia Club', 'avadh-utopia-club', utopiaImage],
]

export const projectDetails = {
  'nirali-cancer-hospital': {
    id: 'nirali-cancer-hospital',
    slug: 'nirali-cancer-hospital',
    title: 'Nirali Cancer Hospital',
    category: 'Commercial & Institutional',
    images: [niraliSlide1, niraliSlide2, niraliSlide3, niraliSlide4],
    client: 'Nirali Memorial Medical Trust (L&T Group initiative)',
    location: 'Navsari, Gujarat',
    projectType: 'Cancer Hospital / Healthcare Facility',
    executedBy: 'Siddhi Constructions',
    subtitle: 'Nirali Cancer Hospital – Healthcare Project',
    descriptionTitle: 'Nirali Cancer Hospital – Navsari',
    description: [
      'Nirali Cancer Hospital is a specialized healthcare project developed in Navsari for the Nirali Memorial Medical Trust, associated with the L&T Group leadership under Padma Bhushan awardee Shri A. M. Naik. Executed by the Siddhi Constructions group, the project is dedicated to providing advanced cancer care infrastructure for patients in the region.',
      'The hospital is designed with a focus on patient-centric planning, incorporating efficient departmental layouts, improved accessibility, and a healing environment supported by modern architectural principles. The facility aims to deliver comprehensive oncology services with well-organized clinical spaces, diagnostic areas, and treatment facilities, ensuring smooth medical operations and patient comfort.',
      'Siddhi Constructions was responsible for the execution of civil and structural works along with project coordination and quality management. The development reflects the company’s capability in delivering specialized healthcare infrastructure with precision, safety compliance, and high construction standards, contributing to critical medical facilities in South Gujarat.',
    ],
    relatedProjects,
  },
}

export function getProjectDetails(slug) {
  return projectDetails[slug]
}
