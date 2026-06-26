const portfolio = {
  personal: {
    name: 'Bhavya Sree Maragowni',
    greeting: "Hi, I'm",
    title: 'Full Stack Developer',
    description: 'I build accessible, performant web applications with modern technologies. Passionate about clean code and great user experiences.',
    email: 'bhavyasree@gmail.com',
    phone: '+91 987654321',
    location: 'Hyderabad, India',
    languages: 'English, Telugu',
    experience: '2',
    projectsCount: '6',
    clientsCount: '15',
  },

  about: {
    paragraphs: [
      "I'm a full stack developer with experience building web applications using React, Node.js, and modern JavaScript ecosystems. I enjoy turning complex problems into simple, beautiful solutions.",
      "When I'm not coding, you'll find me exploring new technologies, contributing to open source, or writing technical articles.",
    ],
  },

  skills: [
    { name: 'React', level: 90, color: '#61dafb' },
    { name: 'JavaScript', level: 90, color: '#f7df1e' },
    { name: 'TypeScript', level: 80, color: '#3178c6' },
    { name: 'Node.js', level: 85, color: '#339933' },
    { name: 'HTML/CSS', level: 95, color: '#e34f26' },
    { name: 'Python', level: 70, color: '#3776ab' },
    { name: 'Git', level: 85, color: '#f05032' },
    { name: 'MongoDB', level: 75, color: '#47a248' },
  ],

  projects: [
    {
      title: 'E-Commerce Platform',
      desc: 'Full-stack e-commerce solution with React, Node.js, and Stripe integration.',
      tags: ['React', 'Node.js', 'Stripe', 'MongoDB'],
      link: '#',
    },
    {
      title: 'Task Management App',
      desc: 'Collaborative task manager with real-time updates using WebSockets.',
      tags: ['React', 'Socket.io', 'Express', 'PostgreSQL'],
      link: '#',
    },
    {
      title: 'Weather Dashboard',
      desc: 'Real-time weather dashboard with interactive charts and location search.',
      tags: ['React', 'D3.js', 'OpenWeather API'],
      link: '#',
    },
    {
      title: 'Portfolio CMS',
      desc: 'Headless CMS for managing portfolio content with a rich text editor.',
      tags: ['Next.js', 'Sanity', 'TypeScript'],
      link: '#',
    },
  ],

  social: [
    { name: 'GitHub', url: 'https://github.com' },
    { name: 'LinkedIn', url: 'https://linkedin.com' },
    { name: 'Twitter', url: 'https://twitter.com' },
  ],

  nav: [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '#contact' },
  ],
}

export default portfolio
