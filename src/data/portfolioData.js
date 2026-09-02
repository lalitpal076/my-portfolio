
//Centralized Portfolio Data

export const personalInfo = {
  name: "Lalit Kumar",
  title: "B.Tech in Computer Science & Engineering",
  subtitle: "Full Stack Developer & Software Engineer",
  tagline: "Building clean, scalable web applications and solving complex problems with modern technologies.",
  location: "India",
  email: "lalitpal9807@gmail.com",
  // phone: "+91 98765 43210",
  github: "https://github.com/lalitpal076",
  linkedin: "https://www.linkedin.com/in/lalitkumar076/",
  leetcode: "https://leetcode.com",
  resumeUrl: "/Lalit_s_Resume.pdf",
  profileImage: "/imagePost.jpg", 
  status: "Available for Full-time Roles & Internships",
  about: `I am a Computer Science & Engineering graduate with a strong foundation in Data Structures, Algorithms, and Full Stack Web Development. I enjoy building performant web applications using the MERN stack (MongoDB, Express.js, React, Node.js) with clean responsive UI using Tailwind CSS. With strong proficiency in C++ and JavaScript, I focus on writing maintainable, well-structured code and solving real-world engineering problems.`
};

export const experiences = [
  {
    role: "Associate Software Development Engineer Intern",
    company: "Shakya Consultants, Kanpur",
    duration: "May 2026 – Aug 2026",
    location: "Remote ",
    description: "Worked on developing web applications using React.js, Node.js, Express. Contributed to REST API development, database modeling, and state management.",
    highlights: [
      "Developed responsive frontend modules using React.js and Tailwind CSS.",
      "Implemented secure RESTful API endpoints and integrated MongoDB database schemas.",
      "Debugged complex frontend routing and backend API issues with senior engineers."
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"]
  },
  {
    role: "Technical Marketing Intern",
    company: "Campaigning Source Pvt. Ltd.",
    duration: "Aug 2025 – Nov 2025",
    location: "On-Site",
    description: "Handled content creation and digital marketing for MinuteHire, boosting brand visibility through graphics, blogs, and promotional campaigns.",
    highlights: [
      "Designed marketing graphics and visual content for the MinuteHire portal, maintaining brand consistency across digital platforms.",
      "Wrote SEO-optimized blogs on recruitment and HR topics, improving website engagement and organic visibility.",
      "Created promotional and informative content for Quora, increasing brand awareness and audience reach."
    ],
    techStack: ["Canva","Content Writing", "Blog Writing", "Quora Marketing"]
  }
];

export const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    branch: "Computer Science & Engineering",
    institution: "Dr. A.P.J. Abdul Kalam Technical University, Lucknow",
    duration: "2023 – 2026",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP)",
      "Database Management Systems (DBMS)",
      "Operating Systems",
      "Computer Networks",
      "Design & Analysis of Algorithms"
    ]
  }
];

export const certificates = [
  {
    title: "The Complete Full-Stack Web Development Bootcamp",
    issuer: "Udemy",
    issueDate: "Jun 2026",
    skills: ["React.js", "JavaScript", "HTML5/CSS3", "EJS","Node.js","Express.js"]
  },
  {
    title: "Ultimate Coding Foundation -C, C++, DSA and STL",
    issuer: "MySirG",
    issueDate: "2025",
    skills: [ "C++","Data Structures", "Algorithms",  "Object-Oriented Programming (OOP)","STL (Standard Template Library)", "Problem Solving"]
  },
  {
    title: "C Programming",
    issuer: "Udemy",
    issueDate: "2024",
    skills: ["Pointer", "Functions", "Recursion", "File Handling"]
  },
  // {
  //   title: "SQL & Relational Database Essentials",
  //   issuer: "HackerRank / Coursera",
  //   issueDate: "2023",
  //   skills: ["SQL", "DBMS", "Database Queries", "Schema Design"]
  // }
];

export const skillCategories = [
  {
    category: "Programming Languages",
    iconName: "Code2",
    description: "Core languages for algorithmic problem solving and development.",
    skills: [
      { name: "C++" },
      { name: "C" },
      { name: "JavaScript (ES6+)" },
      { name: "HTML5 & CSS3" }
    ]
  },
  {
    category: "Frontend Development",
    iconName: "Layout",
    description: "Modern web user interfaces, styling, and SPA architecture.",
    skills: [
      { name: "React.js" },
      { name: "Tailwind CSS" },
      { name: "React Router" },
      { name: "Responsive Design" }
    ]
  },
  {
    category: "Backend & Database",
    iconName: "Server",
    description: "Server-side architecture, RESTful APIs, and databases.",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "My SQL" }
    ]
  },
  {
    category: "Tools & CS Fundamentals",
    iconName: "Wrench",
    description: "Development workflow and foundational engineering concepts.",
    skills: [
      { name: "Git & GitHub" },
      { name: "Postman" },
      { name: "VS Code" },
      { name: "OOPs & DBMS" }
    ]
  }
];

export const projects = [
  {
  id: "invflow",
  title: "InvFlow – Inventory Management Platform",
  category: "MERN-lite",
  featured: true,
  description: "A full-stack inventory management web app to track, update, and manage product workflows with session-based authentication and responsive UI.",
  highlights: [
    "Developed RESTful APIs in pure Node.js (http module) with session-based authentication using cookies.",
    "Integrated MongoDB database with schema validation and CRUD operations for inventory items.",
    "Built responsive UI in React + Tailwind CSS with React Router for seamless navigation and dashboard flows."
  ],
  techStack: ["React", "Tailwind CSS", "React Router", "Node.js (http)", "MongoDB", "Cookies (session-based)"],
  githubUrl: "https://github.com/lalitpal076/invflow", 
  liveUrl: "https://inventryflow.vercel.app/"
  },
  {
  id: "lead-dashboard",
  title: "Lead Management Dashboard",
  category: "Frontend",
  featured: true,
  description: "A React + Tailwind dashboard to manage leads with status tracking, filtering, and search functionality.",
  highlights: [
    "Built responsive UI with React + Tailwind CSS.",
    "Implemented lead addition and status marking (New, Follow Up, Converted).",
    "Enabled filtering and instant search for efficient lead management.",
    "Seamless navigation using React Router."
  ],
  techStack: ["React", "Tailwind CSS", "React Router"],
  githubUrl: "https://github.com/lalitpal076/lead-management-dashboard",  
  liveUrl: "https://lead-management-dashboard-delta.vercel.app/"
  },
  {
  id: "texttool",
  title: "TextTool – Quick Text Utility App",
  category: "Frontend",
  featured: true,
  description: "A React + Vite based utility app for fast text operations with a clean and minimal UI.",
  highlights: [
    "Developed with React + Vite for optimized performance.",
    "Implemented quick text processing features with a simple workflow.",
    "Designed a clean, minimal UI using Tailwind CSS."
  ],
  techStack: ["React", "Vite", "Bootstrap"],
  githubUrl: "https://github.com/lalitpal076/TextTool",   // apna actual repo link yaha daalna
  liveUrl: "https://text-tool-delta.vercel.app/"
}
  // {
  //   id: "devpulse",
  //   title: "DevPulse – Developer Collaboration Platform",
  //   category: "MERN",
  //   featured: true,
  //   description: "A full-stack collaborative platform for developers to share technical blogs, showcase projects, and engage in discussions with real-time feedback.",
  //   highlights: [
  //     "Built RESTful APIs in Express.js with JWT authentication and secure password hashing.",
  //     "Implemented MongoDB database models and queries with schema validation.",
  //     "Designed responsive UI in React + Tailwind CSS with React Router for seamless navigation."
  //   ],
  //   techStack: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "React Router", "JWT"],
  //   githubUrl: "https://github.com",
  //   liveUrl: "https://example.com"
  // },
  // {
  //   id: "algoview",
  //   title: "AlgoVisualizer – Interactive Algorithm Suite",
  //   category: "C/C++ & Algorithms",
  //   featured: true,
  //   description: "Interactive visualizer for Graph algorithms (Dijkstra, BFS, DFS), Sorting algorithms, and Binary Search Trees designed to aid DSA learning.",
  //   highlights: [
  //     "Implemented core algorithm logic with step-by-step state animations.",
  //     "Visual execution timeline with adjustable speed and custom array generators.",
  //     "Clean, distraction-free interface built with React and Tailwind CSS."
  //   ],
  //   techStack: ["C++", "JavaScript", "React", "Tailwind CSS", "Data Structures"],
  //   githubUrl: "https://github.com",
  //   liveUrl: "https://example.com"
  // },
  // {
  //   id: "nexus-store",
  //   title: "NexusStore – Modern E-Commerce Platform",
  //   category: "MERN",
  //   featured: true,
  //   description: "End-to-end full-stack e-commerce web application featuring product catalogs, category filtering, cart management, and order history tracking.",
  //   highlights: [
  //     "Architected modular Express backend connected to MongoDB with schema validation.",
  //     "Integrated client-side state caching, optimistic UI updates, and instant search filter.",
  //     "Clean product view with image gallery, review system, and checkout flow."
  //   ],
  //   techStack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "React Router"],
  //   githubUrl: "https://github.com",
  //   liveUrl: "https://example.com"
  // },
  // {
  //   id: "taskflow",
  //   title: "TaskFlow – Agile Kanban & Productivity App",
  //   category: "Frontend",
  //   featured: false,
  //   description: "A lightweight Kanban board web application for task tracking, sprint planning, priority tagging, and workflow organization.",
  //   highlights: [
  //     "Custom drag-and-drop state management with persistent LocalStorage / REST synchronization.",
  //     "Filtering by priority tags, deadlines, and search terms with clean modal dialogs.",
  //     "Minimalist design with responsive desktop/mobile support."
  //   ],
  //   techStack: ["React", "Tailwind CSS", "React Router", "LocalStorage API"],
  //   githubUrl: "https://github.com",
  //   liveUrl: "https://example.com"
  // },
  // {
  //   id: "cpp-kvstore",
  //   title: "FastKV – In-Memory C++ Key-Value Store",
  //   category: "C/C++ & Algorithms",
  //   featured: false,
  //   description: "High-performance in-memory key-value database engine implemented in modern C++ with LRU eviction policy and custom hashing.",
  //   highlights: [
  //     "Custom hash table implementation handling collisions via separate chaining.",
  //     "Least Recently Used (LRU) cache policy with O(1) get and put time complexity.",
  //     "Interactive CLI interface supporting SET, GET, DEL, and EXPIRE commands."
  //   ],
  //   techStack: ["C++", "OOP", "Data Structures", "Algorithms", "Memory Management"],
  //   githubUrl: "https://github.com",
  //   liveUrl: "https://github.com"
  // }
];

export const achievements = [
  {
    metric: "350+",
    title: "DSA Problems Solved",
    subtitle: "Active problem solver on LeetCode & GeeksforGeeks with strong focus on C++ & DSA.",
    badge: "Problem Solving"
  },
  {
    metric: "2",
    title: "Internship Experiences",
    subtitle: "Hands-on industry experience in Full Stack and Frontend web development.",
    badge: "Experience"
  },
  {
    metric: "5+",
    title: "Full Stack & Core Projects",
    subtitle: "Built production-ready web apps using MERN stack and systems applications in C++.",
    badge: "Practical Building"
  }
];
