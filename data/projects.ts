
import { Project, Stat } from '../types';

export const stats: Stat[] = [
  { label: 'Clinical Years', value: '8+', icon: 'Stethoscope' },
  { label: 'Successful Cases', value: '1,200+', icon: 'CheckCircle' },
  { label: 'Research Papers', value: '14', icon: 'FileText' },
  { label: 'Board Certifications', value: '3', icon: 'Award' },
];

export const projects: Project[] = [
  {
    slug: 'advanced-trauma-care-2023',
    title: 'Advanced Trauma Resuscitation Protocol',
    category: 'Emergency Medicine',
    summary: 'Implementation of a streamlined triage system for Level 1 Trauma centers in Riyadh.',
    content: 'This case study focuses on the optimization of trauma reception during peak hours. By redesigning the hand-off procedure between paramedics and the trauma team, we reduced stabilization time by 22%. The project involved inter-departmental coordination with radiology and surgical teams.',
    image: 'https://picsum.photos/seed/trauma/800/600',
    date: 'Dec 2023',
    tags: ['Trauma', 'ER', 'Process Improvement'],
    outcomes: [
      'Reduced ER wait times by 15 minutes',
      'Improved surgical hand-off efficiency',
      'Enhanced patient recovery tracking'
    ],
    metrics: [
      { label: 'Stabilization Rate', value: '+22%' },
      { label: 'Patient Satisfaction', value: '94%' }
    ]
  },
  {
    slug: 'telemedicine-integration-ksa',
    title: 'National Telehealth Expansion Project',
    category: 'Digital Health',
    summary: 'Scaling specialist consultations to remote regions using secure video conferencing.',
    content: 'Led the digital transformation of specialist referrals. This project bridged the gap between urban centers and rural clinics, allowing patients to receive world-class diagnostic consultations without traveling 500km+.',
    image: 'https://picsum.photos/seed/tele/800/600',
    date: 'Oct 2023',
    tags: ['Telemedicine', 'Public Health', 'IT'],
    outcomes: [
      'Deployed to 12 rural clinics',
      'Reduced travel costs for 5,000+ patients',
      'Implemented secure AES-256 data standards'
    ],
    metrics: [
      { label: 'Reach', value: '50k Patients' },
      { label: 'Cost Savings', value: '$1.2M' }
    ]
  },
  {
    slug: 'diabetic-retinopathy-screening',
    title: 'Community Screening for Diabetic Retinopathy',
    category: 'Ophthalmology',
    summary: 'Mass screening initiative using AI-assisted diagnostic tools.',
    content: 'A public health initiative aimed at early detection of ocular complications in diabetic patients. Used mobile imaging units to reach community centers and mosques across Jeddah.',
    image: 'https://picsum.photos/seed/eye/800/600',
    date: 'Aug 2023',
    tags: ['Screening', 'AI Diagnostics', 'Prevention'],
    outcomes: [
      'Screened 2,500 high-risk individuals',
      'Detected early stage DR in 340 patients',
      'Standardized follow-up care protocols'
    ],
    metrics: [
      { label: 'Early Detection', value: '14%' },
      { label: 'Accuracy', value: '98.5%' }
    ]
  },
  {
    slug: 'pediatric-immunization-awareness',
    title: 'Pediatric Immunization Awareness Campaign',
    category: 'Pediatrics',
    summary: 'Public health awareness project increasing vaccine uptake in localized regions.',
    content: 'Collaborated with local community leaders to address vaccine hesitancy. Developed culturally sensitive educational materials in Arabic and Urdu to ensure inclusive communication.',
    image: 'https://picsum.photos/seed/ped/800/600',
    date: 'June 2023',
    tags: ['Pediatrics', 'Vaccination', 'Awareness'],
    outcomes: [
      '95% immunization rate in target zones',
      'Distributed 10k educational booklets',
      'Conducted 20 community workshops'
    ],
    metrics: [
      { label: 'Uptake Increase', value: '30%' },
      { label: 'Engagement', value: 'High' }
    ]
  },
  {
    slug: 'post-operative-rehab-framework',
    title: 'Holistic Post-Operative Rehabilitation',
    category: 'Orthopedics',
    summary: 'Multidisciplinary framework for rapid recovery after joint replacements.',
    content: 'Integrated physical therapy, nutrition, and psychological support into the surgical recovery path. This holistic approach focused on "Pre-hab" to strengthen patients before the operation.',
    image: 'https://picsum.photos/seed/ortho/800/600',
    date: 'March 2023',
    tags: ['Rehab', 'Surgery', 'Nutrition'],
    outcomes: [
      'Shortened hospital stays by 2 days',
      'Lowered readmission rates',
      'Improved long-term mobility scores'
    ],
    metrics: [
      { label: 'Recovery Time', value: '-18%' },
      { label: 'Readmissions', value: '-5%' }
    ]
  },
  {
    slug: 'medical-ethics-workshop-series',
    title: 'Bioethics and Clinical Practice Series',
    category: 'Education',
    summary: 'Professional development workshops for junior doctors and medical students.',
    content: 'Developed a curriculum focused on the ethical challenges of modern medicine, including genomic privacy and end-of-life care, aligned with regional cultural values.',
    image: 'https://picsum.photos/seed/ethics/800/600',
    date: 'Jan 2023',
    tags: ['Ethics', 'CME', 'Mentorship'],
    outcomes: [
      'Trained 200+ medical professionals',
      'Accredited for 5 CME hours',
      'Published ethics manual'
    ],
    metrics: [
      { label: 'Attendees', value: '240' },
      { label: 'Rating', value: '4.9/5' }
    ]
  }
];
