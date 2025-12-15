const projects = [
  {
    title: "Ovaz – Scalable E-Commerce Platform",
    problem:
      "Building a secure and scalable backend for an e-commerce platform with authentication, order processing, user settings, and promo code support.",
    solution:
      "Designed and implemented RESTful APIs using Node.js and Express, integrated MongoDB with Mongoose schemas, and built secure authentication using bcrypt. Modular architecture ensured scalability and maintainability.",
    challenges:
      "Ensuring secure authentication, clean API design, and handling complex order workflows while keeping the backend extensible for future integrations.",
    features: [
      "JWT-based authentication & authorization",
      "User profile & settings management",
      "Order processing & cart logic",
      "Promo code and discount handling",
      "Custom middleware for validation & logging",
      "Scalable RESTful API architecture"
    ],
    tech: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt"
    ],
    github: "https://github.com/Vvsreddy1411/Ovaz",
    
  },

  {
    title: "Corporate Website – DEFAIRR Interconnections",
    problem:
      "A corporate client required a modern, secure website with dynamic file uploads and a reliable contact system for business inquiries.",
    solution:
      "Developed a responsive multi-page website with secure resume uploads using Multer and real-time contact form notifications via Nodemailer. Followed best practices for security and performance.",
    challenges:
      "Handling file uploads securely, preventing spam submissions, and optimizing performance while keeping the system future-ready for SEO and rate limiting.",
    features: [
      "Responsive multi-page layout",
      "Secure resume & file uploads",
      "Email notifications via Nodemailer",
      "Form validation & error handling",
      "SEO-friendly structure (JSON-LD ready)"
    ],
    tech: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Node.js",
      "Express.js",
      "Multer",
      "Nodemailer"
    ],
   
    live: "https://defairrinterconnections.com/"
  },

  {
    title: "Healthcare Management Dashboard",
    problem:
      "Healthcare staff needed a centralized system to manage patient registrations, lab tests, billing, and report generation efficiently.",
    solution:
      "Built a full-stack dashboard using React and Firebase with role-based access control, dynamic billing logic, and automated PDF report generation.",
    challenges:
      "Managing real-time data updates, implementing role-based permissions, and ensuring smooth performance for large datasets.",
    features: [
      "Patient registration & management",
      "Lab test & package selection",
      "Dynamic billing with multiple payment modes",
      "Role-based access control",
      "Automated PDF report generation",
      "Optimized search with debouncing & memoization"
    ],
    tech: [
      "React",
      "Material UI",
      "Firebase",
      "JavaScript",
      "CSS",
      "html2canvas",
      "jsPDF"
    ],
   
    live: "https://health-d5580.web.app/"
  }
];

export default projects;
