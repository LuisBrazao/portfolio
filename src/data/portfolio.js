const base = import.meta.env.BASE_URL // '/portfolio/' — keeps /public paths working on GitHub Pages

export const profile = {
  name: 'Luís Brazão',
  initials: 'LB',
  role: 'Frontend Developer/Mobile Developer',
  tagline: 'I build clean, fast and accessible web experiences.',
  location: 'Lisbon, Portugal',
  photo: `${base}profile.jpg`, // put the image in /public
  resume: `${base}resume.pdf`, // put the PDF in /public
  email: 'luis.brazao@eureekka.com',
  bio: [
    "I'm a frontend and mobile developer based in Lisbon, building web and mobile apps with React and JavaScript. I care about interfaces that feel clean, fast and easy to use, and about code that stays easy to change.",
    "I hold a Bachelor's degree in Information Technology and a postgraduate degree in Game Design from IADE – Creative University. I got into web development through Ironhack's full-time bootcamp in Lisbon, where I later helped mentor new students. I also have a background in game development with Unity and C#, which still shapes how I think about interaction. I work in English, Portuguese and Spanish.",
  ],
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/LuisBrazao', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/luis-brazao/', icon: 'linkedin' },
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
  { category: 'Backend', items: ['Node.js', 'Express', 'MongoDB'] },
  { category: 'Tools', items: ['Git', 'GitHub Actions'] },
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
    role: 'Frontend & Mobile Developer',
    company: 'Wisify',
    period: '2023 – September 2026', 
    highlights: [
      'Build and maintain frontend and mobile features with React, React Native and JavaScript.',
      'Turn designs into responsive, accessible interfaces in collaboration with backend teammates.',
      'Improve performance and code quality across the app through refactoring and code reviews.',
    ],
  },
  {
    role: 'Teaching Assistant, Web Development',
    company: 'Ironhack',
    period: 'January 2021 – May 2021',
    highlights: [
      'Supported students in the full-time web development bootcamp through JavaScript, React and Node.js.',
      'Mentored students through their projects: planning features, reviewing code and debugging together.',
      'Ran code reviews and one-to-one sessions to help students grow from beginners to job-ready developers.',
    ],
  },
]
