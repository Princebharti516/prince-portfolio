// Newest first. Details come from your EduSkills letters.
export const internships = [
  {
    id: "eduskills-mern",
    program: "EduSkills Academy Virtual Internship (AICTE & National Internship Portal endorsed)",
    role: "MERN Full Stack Development + Project Virtual Intern",
    duration: "October 2026 – December 2026",
    length: "8 weeks",
    status: "Completed",
    result: "80% overall (Grade A)",
    description:
      "Completed an 8-week virtual internship in MERN full-stack development, covering structured learning modules, technical assessments, practical assignments and a capstone project.",
    focus: "React, Node.js, Express.js, MongoDB",
    highlights: [
      "React fundamentals, hooks, Context API, Redux Toolkit and React Router",
      "Styling React applications with Tailwind CSS and building a single page application",
      "Node.js and Express.js with MongoDB and Mongoose",
      "Building REST APIs with JWT authentication and authorization",
      "Full-stack integration, Git workflow and deployment basics",
    ],
    credentialFile: "/certificates/eduskills-mern.pdf",
  },
  {
    id: "aicte-eduskills-java",
    program: "AICTE–EduSkills Academy Virtual Internship",
    role: "Java Full Stack Developer Virtual Intern",
    duration: "August 2026 – October 2026",
    length: "8 weeks",
    status: "Completed",
    result: "Grade O (Outstanding)",
    description:
      "Participated in the AICTE–EduSkills Academy virtual internship program focused on Java full-stack development, with exposure to relevant concepts and project-based learning.",
    focus: "Java full-stack development",
    credentialFile: "/certificates/aicte-eduskills.pdf",
  },
];

// Used by the Home page preview (the latest one).
export const internship = internships[0];

export const ongoingLearning = [
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    icon: "puzzle",
    details: [
      { label: "Language", value: "C++" },
      { label: "Learning resource", value: "CodeHelp by Love Babbar" },
      { label: "Focus", value: "Programming fundamentals, loops, patterns, arrays, and problem-solving" },
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack Web Development",
    icon: "layers",
    details: [
      { label: "Learning resource", value: "Chai aur Code / Hitesh Choudhary" },
      { label: "Focus", value: "Frontend development, React, and the MERN stack" },
    ],
  },
];
