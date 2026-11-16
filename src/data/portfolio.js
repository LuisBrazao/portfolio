// All site content lives here. Edit this file to update the portfolio:
// the components just render whatever is in these objects and arrays.

const base = import.meta.env.BASE_URL // '/portfolio/' — keeps /public paths working on GitHub Pages

export const profile = {
  name: 'Your Name',
  initials: 'YN',
  role: 'Software Engineer',
  tagline: 'I build clean, fast and accessible web experiences.',
  location: 'City, Country',
  photo: `${base}profile.jpg`, // put the image in /public
  resume: `${base}resume.pdf`, // put the PDF in /public
  email: 'you@example.com',
  bio: [
    'A short paragraph about who you are, what you do and what you care about.',
    'A second paragraph about your background, interests or what you are looking for next.',
  ],
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/your-username', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-username', icon: 'linkedin' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'email' },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const skills = [
  { category: 'Languages', items: ['JavaScript', 'HTML', 'CSS', 'SQL'] },
  { category: 'Frontend', items: ['React', 'Tailwind CSS', 'shadcn/ui', 'Vite'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL'] },
  { category: 'Tools', items: ['Git', 'GitHub Actions', 'Figma'] },
]

export const projects = [
  {
    title: 'Project One',
    description: 'One or two sentences on what it does and the problem it solves.',
    image: null, // e.g. `${base}projects/one.png`
    tags: ['React', 'Tailwind'],
    github: 'https://github.com/your-username/project-one',
    live: 'https://example.com',
  },
  {
    title: 'Project Two',
    description: 'One or two sentences on what it does and the problem it solves.',
    image: null,
    tags: ['Node.js', 'PostgreSQL'],
    github: 'https://github.com/your-username/project-two',
    live: null,
  },
  {
    title: 'Project Three',
    description: 'One or two sentences on what it does and the problem it solves.',
    image: null,
    tags: ['JavaScript'],
    github: 'https://github.com/your-username/project-three',
    live: null,
  },
]

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Company A',
    period: '2023 – Present',
    highlights: [
      'An achievement, ideally with a measurable result.',
      'Another responsibility or win.',
    ],
  },
  {
    role: 'Junior Developer',
    company: 'Company B',
    period: '2021 – 2023',
    highlights: ['An achievement, ideally with a measurable result.'],
  },
]
