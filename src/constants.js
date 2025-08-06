import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';

import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';

import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';

import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';

import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';

import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';

import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// EXPERIANCE LOGO
import icreativelogo from "./assets/company-logo/icreatives.webp"
import qonkarLogo from "./assets/company-logo/Qonkar.jpg"

// project Logo
import todo from "./assets/project-logo/todo.jpg";
import pokemon from "./assets/project-logo/pokemon.jpg";
import movie from "./assets/project-logo/movie.webp";
// Education Logo
import ghazali from "./assets/education-logo/ghazali.webp"
import college from "./assets/education-logo/college.webp"
import quest from "./assets/education-logo/quest.png"






export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
     
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
    
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      
      { name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      
    
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];
// expreriance section


  export const experiences = [
    {
      id: 0,
      img: qonkarLogo,
      role: "Fullstack Developer",
      company: "Qonkar pvtLTD",
      date: "November 2024 - Present",
      desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "TypeScript",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
      ],
    },
        {
      id: 1,
      img:icreativelogo,
      role: "Fullstack Engineer",
      company: "I Creatives",
      date: "October 2023 - March 2024",
      desc: "Contributed to innovative projects as a Fullstack Engineer, leading both frontend and backend development using technologies such as HTML, CSS, JavaScript, PHP, SQL, Bootstrap, and ReactJS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
      ],
    },
  ]

  export const projects = [
    {
      id: 0,
      title: "Todo App",
      description:
        "This is a responsive and interactive Todo application built with React. It allows users to manage daily tasks efficiently with features like task creation, completion, deletion, and filtering.",
      image: todo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/Ahmed-raza-101/Todo",
      webapp: "https://ahmedaslamtodo.netlify.app/",
    },
    {
      id: 1,
      title: "Pokemon",
      description:
        "Pokémon Explorer is a dynamic web application built using React.js, allowing users to browse and search Pokémon characters with an intuitive and responsive UI. The project fetches data from the PokéAPI and displays it in a user-friendly layout, showcasing details such as types, abilities, stats, and images of each Pokémon.",
      image: pokemon,
      tags: ["React JS",  "HTML", "CSS", "JavaScript"],
      github: "https://github.com/Ahmed-raza-101/AhmedFlix",
      webapp: "https://ahmedpokemon.netlify.app/",
    },
    {
      id: 2,
      title: "Movie Recommendation App",
      description:
        "A React-based web application that provides movie recommendations based on different criteria, such as genres, user preferences, and popular trends. The intuitive design and smooth experience make it a go-to app for movie enthusiasts.",
      image: movie,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/Ahmed-raza-101/AhmedFlixs",
      webapp: "https://ahmedflix.netlify.app/",
    },
  ]

   export const education = [
    {
      id: 0,
      img: quest,
      school: "Quest University , Nawabshah",
      date: "Sept 2021 - July 2025",
      grade: "3.71 GPA",
      desc: "I completed my Bachelor's in Computer Systems Engineering from Quaid-e-Awam University of Engineering, Science and Technology (QUEST) between 2021 and 2025, graduating with a CGPA of 3.71. During this program, I gained in-depth knowledge of software development, computer architecture, embedded systems, and networking. I actively participated in projects and technical activities that enhanced both my practical skills and problem-solving abilities.",
      degree: "Bachelor in computer system engineering - CSE",
    },
    {
      id: 1,
      img: college,
      school: "Degree College",
      date: "Sept 2018 - Aug 2020",
      grade: "90%",
      desc: "I completed my Intermediate education from Degree College KGM between 2018 and 2020, securing 90% marks. My studies were focused on pre Engineering, and I maintained strong academic performance throughout the program. This period further strengthened my analytical and problem-solving skills.",
      degree: "CBSE(XII) - Engineering",
    },
    {
      id: 2,
      img: ghazali,
      school: "Ghazal Vission Higher secondary Scholl",
      date: "2016 - 2018",
      grade: "87%",
      desc: "I completed my Matriculation from Ghazali Vision Higher Secondary School between 2016 and 2018, achieving an overall score of 87.5%. During this time, I focused on building a strong academic foundation, particularly in science, and consistently performed well in both curricular and co-curricular activities.",
      degree: "CBSE(X) -  Science",
    }]