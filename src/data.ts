// Edit this file to update the content of the site.

export const profile = {
  firstName: 'Natthaphon',
  lastName: 'Wutthiphok',
  role: 'Full-Stack',
  roleEnd: 'Developer',
  tagline:
    'Computer Engineering & AI student at MUT. I build web apps with React and Node.js, and I am looking for a software or game development internship.',
  location: 'Chachoengsao, Thailand',
  locationShort: 'Chachoengsao, TH',
  email: 'Natthaphon.Wutthiphok@gmail.com',
  phone: '061-470-4392',
  github: 'https://github.com/ron58924',
  linkedin: 'https://www.linkedin.com/in/natthaphon-w/',
  site: 'https://natthaphon-w.vercel.app/',
  // Free key from https://web3forms.com (enter your email, the key arrives by email).
  // With a key, "Send message" delivers straight to your inbox. Without one, it opens Gmail instead.
  formAccessKey: 'a0b831d2-17fe-41b0-b428-c0b05e00c9e6',
  githubHandle: '@ron58924',
  resume: '/Natthaphon_Wutthiphok_Resume.pdf', // put resume.pdf in the public/ folder
  photo: '/profile.jpg', // put photo.jpg in the public/ folder
}

export const about = {
  heading: "Hi, I'm Natthaphon Wutthiphok.",
  paragraphs: [
    'A third-year Computer Engineering and Artificial Intelligence student at Mahanakorn University of Technology. I like turning a slow, manual process into a tool people actually use, like booking a campus shuttle or writing a music licensing contract.',
    'Outside class I play piano and guitar, produce music, and make small games in Godot.',
  ],
}

export const education = {
  school: 'Mahanakorn University of Technology',
  degree: 'Computer Engineering & AI',
  status: 'Year 3',
  courses: ['Data Structures', 'Database Systems', 'Software Engineering', 'OOP', 'Artificial Intelligence'],
  gpa: '3.30',
}

export const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML/CSS'] },
  { group: 'Frameworks', items: ['React', 'Node.js', 'Express'] },
  { group: 'Database & tools', items: ['Oracle', 'Git', 'GitHub', 'Godot'] },
]

export type Project = {
  category: string
  title: string
  description: string
  stats: { value: string; label: string }[]
  stack: string[]
  image?: string
  demo?: string
  code?: string
}

export const projects: Project[] = [
  {
    category: 'Web application / Transport',
    title: 'MUT Bus – Campus Shuttle Booking',
    description:
      'A shuttle booking website for MUT students and staff. Passengers pick their stops and a date, book up to 4 seats, and get a QR-code ticket. Drivers scan tickets at check-in, and admins manage bus schedules and see reports.',
    stats: [
      { value: '14 tables', label: 'Oracle database' },
      { value: 'QR tickets', label: 'Check-in' },
      { value: '27.6 / 30', label: 'Team of 8' },
    ],
    stack: ['React', 'Node.js', 'Express', 'Oracle'],
    image: '/projects/mut-bus.png',
    code: 'https://github.com/ron58924/mut-bus-reservation',
  },
  {
    category: 'Web application / Music business',
    title: 'Beat License Generator',
    description:
      'Helps music producers create beat licensing agreements in minutes instead of writing them by hand. Choose a license, add the beats and buyer, and download the contract.',
    stats: [
      { value: '5 tiers', label: 'MP3 to Exclusive' },
      { value: 'PDF + Word', label: 'Export' },
      { value: 'Thai', label: 'Font support' },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'jsPDF'],
    image: '/projects/beat-license.png',
    demo: 'https://beat-license-generator.vercel.app/',
    code: 'https://github.com/ron58924/beat-license-generator',
  },
]

export type Certificate = {
  title: string
  issuer: string
  score?: string // big number, e.g. '62/100'
  level?: string // badge, e.g. 'C1 Advanced'
  description?: string
  date?: string
  link?: string
  image?: string // optional thumbnail in public/certificates/
}

// Add more certificates here. With one, it shows as a wide card; with more, they form a grid.
export const certificates: Certificate[] = [
  {
    title: 'EF SET English Certificate',
    issuer: 'EF Standard English Test',
    score: '62',
    level: 'C1 Advanced',
    description: 'Reading and listening test aligned with the CEFR scale. C1 means I can work and study comfortably in English.',
    link: 'https://cert.efset.org/en/tGjpF9',
  },
]
