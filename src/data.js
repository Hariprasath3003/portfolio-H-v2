import { FaReact, FaPython, FaNodeJs, FaDatabase, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { SiNextdotjs, SiDjango, SiOpencv, SiTailwindcss, SiMysql, SiSqlite } from 'react-icons/si';

export const aboutData = {
    bio: "Full-stack developer skilled in JavaScript, Python, React, Next.js, and Django REST, with experience building scalable real-time applications and ERP modules. Strong in API development, problem-solving, and rapid learning, ready to contribute to product development and engineering teams.",
    skills: [
        { category: "Frontend", items: ["React", "Next.js", "JavaScript", "HTML/CSS", "Bootstrap", "TypeScript"] },
        { category: "Backend", items: ["Python", "Django Framework", "REST APIs"] },
        { category: "Tools & Others", items: ["AWS", "GitHub", "VS Code", "Figma", "MySQL", "SQLite"] },
    ]
};

export const experienceData = [
    {
        role: "Python Developer Intern",
        company: "ADHOC Softwares",
        duration: "Apr 2025 - Sept 2025",
        description: [
            "Developed scalable ERP modules using Django REST and React, improving workflow efficiency for client operations.",
            "Optimized reusable components and API interactions, reducing load time by nearly 20%.",
            "Key Projects: Bilndia (Loan Management System) & Majestic (Payroll System)."
        ]
        // },
        // {
        //     role: "Full-Stack Development Trainee",
        //     company: "Nxtwave Disruptive Technologies",
        //     duration: "Sep 2022 - 2024",
        //     description: [
        //         "Completed Industry Ready Certification in Full-stack Development.",
        //         "Built multiple hands-on projects including dynamic web apps.",
        //         "Mastered MERN stack and Python/Django fundamentals."
        //     ]
        // },
        // {
        //     role: "Hackathon Winner (Third Prize)",
        //     company: "Google DSC - One Day Web Dev Hackathon",
        //     duration: "Sep 2023",
        //     description: [
        //         "Developed a fully functional E-commerce website in a team of three within 24 hours.",
        //         "Built responsive UI and backend logic with complete database integration."
        //     ]
    }
];

export const projectsData = [
    {
        title: "Smart Car Parking System",
        description: "License Plate Recognition system using OpenCV to automate vehicle entry/exit verification. Integrated SQLite storage and Stripe/PayPal for secure payments.",
        tech: ["Python", "OpenCV", "Stripe API", "SQLite"],
        github: "https://github.com/hariprasath3003",
        demo: ""
    },
    {
        title: "HandGesture With Voice Assistance",
        description: "Real-time gesture recognition system using MediaPipe for finger detection. Implemented voice-assisted triggers for elderly/patient signal needs.",
        tech: ["Python", "OpenCV", "MediaPipe"],
        github: "https://github.com/hariprasath3003",
        demo: "#"
    },
    {
        title: "Mini Chatbot Application",
        description: "Rule-based chatbot with dynamic user interaction using JavaScript DOM manipulation. Implemented input parsing and conditional response rendering.",
        tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
        github: "https://github.com/hariprasath3003",
        demo: "https://hariopenai.ccbp.tech/"
    },
    {
        title: "Bilndia (Loan Management)",
        description: "Built loan tracking, repayment scheduling, authentication, and invoicing workflows reducing manual processing time.",
        tech: ["Django REST", "React", "Python"],
        github: "https://github.com/hariprasath3003",
        demo: "#"
    },
    {
        title: "Majestic (Payroll System)",
        description: "Implemented payroll, attendance, and task modules; enhanced master modules for improved usability.",
        tech: ["Django", "React", "SQL"],
        github: "https://github.com/hariprasath3003",
        demo: "#"
    },
    {
        title: "Portfolio Website",
        description: "Modern personal portfolio website with interactive canvas animations and glassmorphism design.",
        tech: ["React", "Vite", "Framer Motion"],
        github: "https://github.com/hariprasath3003",
        demo: "#"
    }
];
