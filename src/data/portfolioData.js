// src/data/portfolioData.js

export const personalInfo = {
    name: 'Kevin M.',
    title: 'Senior Full Stack Developer',
    initials: 'KM',
    bio: 'Senior Full Stack Developer with 11+ years of experience architecting scalable, high-performance web applications. Passionate about adopting cutting-edge technologies and modern frameworks to build innovative solutions. Expert in leading development teams, designing microservices architecture, and implementing AI-driven features. Continuously evolving with the ever-changing tech landscape, from traditional monoliths to serverless architectures and cloud-native applications.',
    email: 'kevin.mahilom@gmail.com',
    github: 'https://github.com/kevinmahilom',
    linkedin: 'https://www.linkedin.com/in/kevin-mahilom-98051988/',
    facebook: 'https://facebook.com/johndoe',
    twitter: 'https://twitter.com/kevinmahilom',
}

export const stats = [
    { value: '11+', label: 'Years Experience' },
    { value: '100+', label: 'Projects Delivered' },
    { value: '50+', label: 'Happy Clients' },
    { value: '∞', label: 'Possibilities' },
]

export const projects = [
    {
        id: 1,
        title: 'TPMS v2',
        description: 'Enterprise-grade HR platform with timekeeping, leave management, payroll process and employee 201 management.',
        tech: ['React', 'Node.js', 'Tailwind', 'Javascript', 'MySQL', 'Docker'],
        gradient: 'from-ai-blue to-ai-cyan',
        icon: '⚛️',
        githubUrl: '',
        liveUrl: '',
        featured: true,
    },
    {
        id: 2,
        title: 'TPMS v1',
        description: 'Enterprise-grade HR platform with timekeeping, leave management, payroll process and employee 201 management',
        tech: ['PHP', 'MySQL', 'JavaScript', 'JQuery'],
        gradient: 'from-ai-purple to-ai-pink',
        icon: '🐘',
        githubUrl: '',
        liveUrl: '',
        featured: true,
    },
    {
        id: 3,
        title: 'Full Inventory System',
        description: 'A complete, production-ready inventory management system. Designed for small to medium businesses to manage products, orders, customers, and inventory with role-based access control.',
        tech: ['Next.js', 'JavaScript', 'MySQL', 'Prisma ORM', 'Docker'],
        gradient: 'from-ai-cyan to-ai-emerald',
        icon: '📋',
        githubUrl: '',
        liveUrl: '',
        featured: false,
    },
    {
        id: 4,
        title: 'Parking Management System',
        description: 'Parking Management System is a comprehensive, real-time solution designed for commercial buildings, office complexes, and residential towers. It streamlines the management of parking facilities for tenants, visitors, and security personnel.',
        tech: ['Python', 'TensorFlow', 'D3.js', 'AWS', 'Kafka'],
        gradient: 'from-ai-cyan to-ai-emerald',
        icon: '🅿️',
        githubUrl: '',
        liveUrl: '',
        featured: false,
    },
    {
        id: 5,
        title: 'Time Monitoring System',
        description: 'Time Monitoring System is an enterprise-grade employee attendance and time tracking solution designed to streamline workforce management. It provides real-time monitoring of employee check-ins and check-outs, automated time tracking, and comprehensive reporting for HR and management teams.',
        tech: ['React', 'MSSQL', 'Javascript', 'Tailwind', 'Docker'],
        gradient: 'from-ai-pink to-ai-amber',
        icon: '🕐',
        githubUrl: '',
        liveUrl: '',
        featured: false,
    },
    {
        id: 6,
        title: 'FinTech Payment Gateway',
        description: 'Secure, PCI-compliant payment processing system handling millions of transactions with fraud detection and real-time monitoring.',
        tech: ['Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'],
        gradient: 'from-ai-amber to-ai-emerald',
        icon: '💳',
        githubUrl: '',
        liveUrl: '',
        featured: false,
    },
]

export const skills = [
    { name: 'React', icon: 'FaReact', level: 80, color: '#61dafb' },
    { name: 'Next.js', icon: 'SiNextdotjs', level: 80, color: '#000000' },
    { name: 'Node.js', icon: 'FaNodeJs', level: 95, color: '#68a063' },
    { name: 'TypeScript', icon: 'SiTypescript', level: 50, color: '#007acc' },
    { name: 'Python', icon: 'FaPython', level: 60, color: '#3776ab' },
    { name: 'PHP', icon: 'FaPhp', level: 95, color: '#777bb4' },
    { name: 'JavaScript', icon: 'SiJavascript', level: 95, color: '#f7df1e' },
    { name: 'HTML5', icon: 'FaHtml5', level: 95, color: '#e34f26' },
    { name: 'CSS3', icon: 'FaCss3Alt', level: 95, color: '#1572b6' },
    { name: 'Bootstrap', icon: 'FaBootstrap', level: 90, color: '#7952b3' },
    { name: '.NET', icon: 'SiDotnet', level: 70, color: '#512bd4' },
    { name: 'Tailwind CSS', icon: 'SiTailwindcss', level: 80, color: '#06b6d4' },
    { name: 'Docker', icon: 'FaDocker', level: 80, color: '#2496ed' },
    { name: 'MySQL', icon: 'SiMysql', level: 90, color: '#4479a1' },
    { name: 'Microsoft SQL Server', icon: 'SiMicrosoftsqlserver', level: 90, color: '#cc2927' },
    { name: 'AWS', icon: 'FaAws', level: 50, color: '#ff9900' },
    { name: 'PostgreSQL', icon: 'FaDatabase', level: 90, color: '#336791' },
    { name: 'Git', icon: 'FaGitAlt', level: 60, color: '#f05032' },
]

export const socialLinks = [
    { name: 'GitHub', icon: 'FaGithub', url: 'https://github.com/johndoe' },
    { name: 'LinkedIn', icon: 'FaLinkedin', url: 'https://linkedin.com/in/johndoe' },
    { name: 'Facebook', icon: 'FaFacebook', url: 'https://www.facebook.com/people/Zvek-Moliham/pfbid0FjP2rvoq9o2UCLYsgruvgjAzbVhZ8QFSzxKqwYSoDjyPwjUWWVECZupz526hxRnal/' },
    { name: 'Email', icon: 'FaEnvelope', url: 'mailto:john@example.com' },
]

export const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Experience', href: '/#experience' },
    { name: 'Projects', href: '/#projects' },
    { name: 'Skills', href: '/#skills' },
    { name: 'Contact', href: '/#contact' },
]

// New: Experience data
export const experience = [
    {
        id: 1,
        company: 'Integrated Data Services Phil. Inc.',
        role: 'Senior Full Stack Developer / Software Engineer Supervisor',
        period: '2022 - Present',
        description: 'Leading a team of 4 developers building enterprise-scale web applications with microservices architecture.',
        achievements: [
            'Lead cross-functional teams in delivering enterprise-grade web applications.',
            'Implement workflow optimization strategies, enabling simultaneous management of multiple IDEs, SQL instances, and dev servers.',
            'Mentored junior developers and conducted technical interviews'
        ],
        tech: ['React', 'Node.js', 'Javascript', 'TypeScript', 'MySQL', 'Postgre', 'Docker'],
    },
    {
        id: 2,
        company: 'Integrated Data Services Phil. Inc.',
        role: 'Full Stack Developer',
        period: '20156 - 2022',
        description: 'Developed and maintained mission-critical web applications with real-time data processing and high-security standards.',
        achievements: [
            'Plan and Developed a newly and reliable system /software for our client',
            'Enhance and updates the existing system ',
            'Optimized database queries improving performance by 150%',
            'Introduced automated testing reducing bugs by 60%'
        ],
        tech: ['PHP', 'MySQL', 'JQuery', 'Javascript', 'C#', '.Net', 'Docker'],
    },
    {
        id: 3,
        company: 'People Summit Philippines',
        role: 'Full Stack Developer',
        period: '2015',
        description: 'Built dynamic website',
        achievements: [
            'Develop client website and other application that suits to their needs',
            'Re-designed existing website'
        ],
        tech: ['PHP', 'MySQL', 'JQuery', 'Javascript'],
    },
    {
        id: 4,
        company: 'Miyens Technology',
        role: 'Full Stack Web Developer',
        period: '2015',
        description: 'Built dynamic website',
        achievements: [
            'Develop clients dynamic and responsive website using wordpress',
            'Wordpress themes and plugins development',
            'Mobile application development'
        ],
        tech: ['Wordpress', 'PHP', 'MySQL', 'JQuery', 'Javascript'],
    },
    {
        id: 5,
        company: 'Metroliving Philippines',
        role: 'Full Stack Web Developer',
        period: '2015',
        description: 'Built dynamic website',
        achievements: [
            'Develop clients dynamic and responsive website'
        ],
        tech: ['PHP', 'MySQL', 'JQuery', 'Javascript'],
    },
]
