const base = import.meta.env.BASE_URL // '/portfolio/' — keeps /public paths working on GitHub Pages

// Text that changes with the language is written as { en, pt } and read with t() from useLanguage().
// Everything else (names, links, tech names) is shared between languages.

export const profile = {
  name: 'Luís Brazão',
  role: {
    en: 'Frontend Developer/Mobile Developer',
    pt: 'Programador Frontend/Mobile',
  },
  tagline: {
    en: 'I build web and mobile apps with React and React Native.',
    pt: 'Desenvolvo aplicações web e mobile com React e React Native.',
  },
  location: { en: 'Lisbon, Portugal', pt: 'Lisboa, Portugal' },
  resume: `${base}resume.pdf`, // put the PDF in /public
  email: 'luis.brazao@eureekka.com',
  bio: {
    en: [
      "I'm a frontend and mobile developer based in Lisbon, building web and mobile apps with React and JavaScript. I care about interfaces that feel clean, fast and easy to use, and about code that stays easy to change.",
      "I hold a Bachelor's degree in Information Technology and a postgraduate degree in Game Design from IADE – Creative University. I got into web development through Ironhack's full-time bootcamp in Lisbon, where I later helped mentor new students. I also have a background in game development with Unity and C#, which still shapes how I think about interaction. I work in English, Portuguese and Spanish.",
      "Outside of code, I've been part of CISV, an international volunteer organisation that runs peace education programmes for children and young people, for my whole life. As an adult I've been a staff at five camps, and I spent three years on the team that trains Junior Counsellors and Seminar Camp participants, two of them as chair of that team. This year I joined the National Board of CISV Portugal.",
    ],
    pt: [
      'Sou programador frontend e mobile em Lisboa e desenvolvo aplicações web e mobile com React e JavaScript. Dou importância a interfaces limpas, rápidas e fáceis de usar, e a código que continue fácil de alterar.',
      'Sou licenciado em Tecnologias da Informação e tenho uma pós-graduação em Game Design pelo IADE – Creative University. Entrei no desenvolvimento web através do bootcamp intensivo da Ironhack em Lisboa, onde mais tarde ajudei a acompanhar novos alunos. Tenho também experiência em desenvolvimento de jogos com Unity e C#, o que ainda influencia a forma como penso a interação. Trabalho em inglês, português e espanhol.',
      'Fora da programação, faço parte do CISV desde sempre, uma organização internacional de voluntariado que promove programas de educação para a paz para crianças e jovens. Já em adulto, fui staff em cinco campos e passei três anos na equipa que forma Junior Counsellors e participantes de Seminar Camps, dois deles como coordenador dessa equipa. Este ano entrei para a Direção Nacional do CISV Portugal.',
    ],
  },
}

// Interface text that isn't part of the content above.
export const ui = {
  meta: {
    title: {
      en: 'Luís Brazão · Frontend & Mobile Developer',
      pt: 'Luís Brazão · Programador Frontend e Mobile',
    },
    description: {
      en: 'Portfolio of Luís Brazão, a frontend and mobile developer in Lisbon building web and mobile apps with React, React Native and JavaScript.',
      pt: 'Portefólio de Luís Brazão, programador frontend e mobile em Lisboa que desenvolve aplicações web e mobile com React, React Native e JavaScript.',
    },
  },
  switchLanguage: { en: 'Mudar para português', pt: 'Switch to English' },
  switchToLight: { en: 'Switch to light mode', pt: 'Mudar para modo claro' },
  switchToDark: { en: 'Switch to dark mode', pt: 'Mudar para modo escuro' },
  openMenu: { en: 'Open menu', pt: 'Abrir menu' },
  hero: {
    greeting: { en: "Hi, I'm", pt: 'Olá, sou o' },
    viewProjects: { en: 'View projects', pt: 'Ver projetos' },
    downloadCv: { en: 'Download CV', pt: 'Descarregar CV' },
  },
  about: {
    title: { en: 'About me', pt: 'Sobre mim' },
    skills: { en: 'Skills', pt: 'Competências' },
  },
  projects: {
    title: { en: 'Projects', pt: 'Projetos' },
    screenshotOf: { en: 'Screenshot of', pt: 'Captura de ecrã de' },
    code: { en: 'Code', pt: 'Código' },
    liveDemo: { en: 'Live demo', pt: 'Ver online' },
    viewScreens: { en: 'View screens', pt: 'Ver ecrãs' },
    screensOf: { en: 'Screens from the app', pt: 'Ecrãs da aplicação' },
    previous: { en: 'Previous screen', pt: 'Ecrã anterior' },
    next: { en: 'Next screen', pt: 'Ecrã seguinte' },
    goToScreen: { en: 'Go to screen', pt: 'Ir para o ecrã' },
    close: { en: 'Close', pt: 'Fechar' },
  },
  experience: {
    title: { en: 'Experience', pt: 'Experiência' },
  },
  contact: {
    title: { en: 'Get in touch', pt: 'Vamos falar' },
    text: {
      en: 'Have a project in mind, a role to talk about, or just want to say hi? My inbox is always open.',
      pt: 'Tem um projeto em mente, uma vaga para discutir ou só quer dizer olá? A minha caixa de correio está sempre aberta.',
    },
    button: { en: 'Say hello', pt: 'Diga olá' },
  },
  footer: {
    rights: { en: 'All rights reserved.', pt: 'Todos os direitos reservados.' },
  },
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/LuisBrazao', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/luis-brazao/', icon: 'linkedin' },
  { label: { en: 'Email', pt: 'E-mail' }, href: `mailto:${profile.email}`, icon: 'email' },
]

export const navLinks = [
  { label: ui.about.title, href: '#about' },
  { label: ui.projects.title, href: '#projects' },
  { label: ui.experience.title, href: '#experience' },
  { label: { en: 'Contact', pt: 'Contacto' }, href: '#contact' },
]

export const skills = [
  { category: { en: 'Languages', pt: 'Linguagens' }, items: ['JavaScript', 'HTML', 'CSS', 'SQL'] },
  { category: 'Frontend', items: ['React', 'Tailwind CSS', 'shadcn/ui', 'Vite'] },
  { category: 'Mobile', items: ['React Native', 'Expo', 'MobX'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'MongoDB'] },
  { category: { en: 'Tools', pt: 'Ferramentas' }, items: ['Git', 'GitHub Actions'] },
]

// Screenshots live in /public/projects/<app>/. Each entry is shown in an iPhone mockup gallery.
const screen = (path, en, pt) => ({ src: `${base}projects/${path}`, caption: { en, pt } })

export const projects = [
  {
    title: 'Wisify Professional',
    description: {
      en: "A mobile app for nutritionists, personal trainers and other health and sports professionals. They can look up their clients, run anthropometric assessments and record body measurements from their phone, including readings taken over Bluetooth from Wisify's measuring devices, all synced with the Wisify web platform. I built the app and managed its releases on the App Store and Google Play.",
      pt: 'Uma aplicação mobile para nutricionistas, personal trainers e outros profissionais de saúde e desporto. Permite consultar clientes, fazer avaliações antropométricas e registar medições corporais a partir do telemóvel, incluindo leituras feitas por Bluetooth nos aparelhos de medição da Wisify, tudo sincronizado com a plataforma web da Wisify. Desenvolvi a aplicação e geri os lançamentos na App Store e no Google Play.',
    },
    image: `${base}projects/wisify-pro/clients.jpg`, // cover shown on the card
    screens: [
      screen('wisify-pro/login.jpg', 'Login', 'Início de sessão'),
      screen('wisify-pro/clients.jpg', 'Client list', 'Lista de clientes'),
      screen('wisify-pro/start-appointment.jpg', 'Choosing a measurement profile', 'Escolher um perfil de medição'),
      screen('wisify-pro/basic-measurements.jpg', 'Basic measurements', 'Medições básicas'),
      screen('wisify-pro/girths.jpg', 'Girths', 'Perímetros'),
      screen('wisify-pro/breadths-depths.jpg', 'Breadths and depths', 'Diâmetros'),
      screen('wisify-pro/mobility.jpg', 'Mobility and stability', 'Mobilidade e estabilidade'),
      screen('wisify-pro/mile-test.jpg', 'Mile test', 'Teste da milha'),
      screen('wisify-pro/cooper-test.jpg', 'Cooper test', 'Teste de Cooper'),
    ],
    tags: ['React Native', 'Expo', 'MobX', 'Bluetooth'],
    github: null,
    live: null,
    appStore: 'https://apps.apple.com/us/app/wisify-professional/id6775877356',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.wisify.wisifypro',
  },
  {
    title: 'Wisify Connect',
    description: {
      en: 'The companion app for the clients and athletes of those professionals. Once invited, they can follow their meal plans, track their progress through charts and assessment history, fill in questionnaires and chat with their professional, with file uploads, voice notes and push notifications. I built the app and managed its releases on the App Store and Google Play.',
      pt: 'A aplicação de acompanhamento para os clientes e atletas desses profissionais. Depois de convidados, podem seguir os seus planos alimentares, acompanhar a evolução através de gráficos e do histórico de avaliações, preencher questionários e conversar com o seu profissional, com envio de ficheiros, mensagens de voz e notificações push. Desenvolvi a aplicação e geri os lançamentos na App Store e no Google Play.',
    },
    image: `${base}projects/wisify-connect/dashboard.jpg`,
    screens: [
      screen('wisify-connect/login.jpg', 'Login', 'Início de sessão'),
      screen('wisify-connect/dashboard.jpg', 'Dashboard and progress charts', 'Painel e gráficos de evolução'),
      screen('wisify-connect/notifications.jpg', 'Notifications', 'Notificações'),
      screen('wisify-connect/nutrition.jpg', 'Meal plan', 'Plano alimentar'),
      screen('wisify-connect/check-in.jpg', 'Check-in and questionnaires', 'Check-in e questionários'),
      screen('wisify-connect/appointments.jpg', 'Appointments calendar', 'Calendário de consultas'),
    ],
    tags: ['React Native', 'Expo', 'MobX', { en: 'Push notifications', pt: 'Notificações push' }],
    github: null,
    live: null,
    appStore: 'https://apps.apple.com/us/app/wisify-connect/id6755469517',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.wisify.wisifyconnect',
  },
]

export const experience = [
  {
    role: { en: 'Frontend & Mobile Developer', pt: 'Programador Frontend e Mobile' },
    company: 'Wisify',
    period: { en: '2023 – September 2026', pt: '2023 – setembro de 2026' },
    highlights: {
      en: [
        "Built Wisify's two mobile apps, Wisify Professional and Wisify Connect, with React Native, Expo and MobX, and handled publishing and releases on the App Store and Google Play.",
        'Built the in-app chat between clients and their professionals, including file uploads and voice notes, and set up push notifications on both platforms.',
        "Added Bluetooth support so professionals can take readings from Wisify's measuring devices straight into the app.",
        'Turned the designs into mobile screens and worked with the backend team to keep the apps in step with changes to the API.',
      ],
      pt: [
        'Desenvolvi as duas aplicações mobile da Wisify, a Wisify Professional e a Wisify Connect, com React Native, Expo e MobX, e tratei da publicação e dos lançamentos na App Store e no Google Play.',
        'Desenvolvi o chat entre clientes e profissionais, com envio de ficheiros e mensagens de voz, e implementei as notificações push nas duas plataformas.',
        'Adicionei suporte Bluetooth para que os profissionais possam registar leituras dos aparelhos de medição da Wisify diretamente na aplicação.',
        'Transformei os designs em ecrãs mobile e trabalhei com a equipa de backend para manter as aplicações alinhadas com as alterações à API.',
      ],
    },
  },
  {
    role: {
      en: 'Teaching Assistant, Web Development',
      pt: 'Teaching Assistant, Desenvolvimento Web',
    },
    company: 'Ironhack',
    period: { en: 'January 2021 – May 2021', pt: 'janeiro de 2021 – maio de 2021' },
    highlights: {
      en: [
        'Supported students in the full-time web development bootcamp through JavaScript, React and Node.js.',
        'Mentored students through their projects: planning features, reviewing code and debugging together.',
        'Ran code reviews and one-to-one sessions to help students grow from beginners to job-ready developers.',
      ],
      pt: [
        'Apoiei os alunos do bootcamp intensivo de desenvolvimento web em JavaScript, React e Node.js.',
        'Acompanhei os alunos nos seus projetos: planear funcionalidades, rever código e fazer debugging em conjunto.',
        'Fiz revisões de código e sessões individuais para ajudar os alunos a passar de principiantes a programadores prontos para o mercado de trabalho.',
      ],
    },
  },
]
