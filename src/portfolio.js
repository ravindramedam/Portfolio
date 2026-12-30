/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Ravindra Reddy",
  title: "Hi all, I'm Ravindra Reddy",
  subTitle: emoji(
    "A passionate Full Stack Software Developer 🚀 having an experience of building Web applications with JavaScript / Reactjs / Nodejs  and some other cool libraries and frameworks."
  ),
  resumeLink:
    "https://drive.google.com/file/d/13jBROWzyo-lhTdtiDz1t3ko4mCt1KYhp/view?usp=drivesdk", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/ravindramedam",
  linkedin: "https://www.linkedin.com/in/ravindra-medam/",
  gmail: "ravindramedam321@gmail.com",
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "CRAZY FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
  skills: [
    emoji(
      "⚡  Build interactive and responsive web applications using React, JavaScript, and TypeScript."
    ),
    emoji(
      "⚡ Develop RESTful APIs and backend services using Python, FastAPI, and Node.js."
    ),
    emoji(
      "⚡  Work with tools like Docker, Git, Jenkins, and CI/CD pipelines to streamline development workflows."
    ),
    emoji(
      "⚡ Solve complex problems using Data Structures and Algorithms and continuously explore new technologies."
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "FastAPI",
      fontAwesomeClassname: "fas fa-bolt"
    },
    {
      skillName: "MongoDB",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "Expressjs",
      fontAwesomeClassname: "fas fa-server"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Vishnu Institute of Technology",
      logo: require("./assets/images/vishnu.jpg"),
      subHeader: "Bachelor of Technology in Computer Science and Engineering",
      duration: "August 2022 - April 2026",
      desc: "CGPA: 8.78/10",
      descBullets: [
        "Built strong foundations in Data Structures, Algorithms, Object-Oriented Programming, and Database Management Systems.",
        "Developed projects involving full-stack development, backend engineering, and machine learning.",
        "Actively practiced problem-solving and participated in technical learning activities."
      ]
    },
    {
      schoolName: "Sri Chaitanya Junior College",
      logo: require("./assets/images/Sri_Chaitanya.jpg"),
      subHeader: "Intermediate - Mathematics, Physics and Chemistry (MPC)",
      duration: "June 2020 - April 2022",
      desc: "CGPA: 9.69/10",
      descBullets: [
        "Built a strong foundation in Mathematics, Physics, and Chemistry.",
        "Developed analytical thinking and problem-solving skills."
      ]
    },
    {
      schoolName: "Swami High School",
      logo: require("./assets/images/Swami_School.jpg"),
      subHeader: "Secondary School Education",
      duration: "June 2019 - March 2020",
      desc: "GPA: 10/10",
      descBullets: [
        "Built a strong academic foundation through consistent performance.",
        "Developed discipline, time management, and learning habits."
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Programming", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Frontend",
      progressPercentage: "80%"
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Associate Software Engineer",
      company: "QualiZeal",
      companylogo: require("./assets/images/qualizeal.png"),
      date: "June 2026 – Present",
      desc: "Working on QTraceAI, an AI-powered Test Intelligence platform focused on test impact analysis, code coverage, and test-to-code traceability.",
      descBullets: [
        "Worked on frontend and backend code instrumentation to collect code coverage across different technology stacks.",
        "Implemented frontend instrumentation using Istanbul to capture per-test coverage and generate coverage reports.",
        "Worked on pre-deployment coverage collection and integration of test coverage into CI/CD workflows.",
        "Analyzed application architectures, debugged issues, and explored solutions for scalable coverage collection."
      ]
    },
    {
      role: "Software Development Intern",
      company: "Swasthmind",
      companylogo: require("./assets/images/swasthmind.png"),
      date: "Jan 2026 – May 2026",
      desc: "Worked on developing backend services and frontend features for a CRM application focused on lead tracking and customer data management.",
      descBullets: [
        "Developed RESTful APIs for CRM lead tracking and customer data management.",
        "Designed and implemented PostgreSQL database schemas and CRUD operations.",
        "Contributed to building a React-based CRM dashboard for managing leads and customer information.",
        "Collaborated on application development, API integration, and debugging."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  //subtitle: "SOME STARTUPS AND COMPANIES THAT I HELPED TO CREATE THEIR TECH",
  projects: [
    {
      image: require("./assets/images/fb_.png"),
      projectName: "Fashion Book",
      projectDesc:
        "Developed a full-stack e-commerce web application that enables users to browse fashion products, manage shopping activities, and experience a seamless online shopping experience.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://fashionbook-ecommerce.vercel.app/"
        }
      ]
    },
    {
      image: require("./assets/images/trippy.jpg"),
      projectName: "Trippy",
      projectDesc:
        "A travel website where users can explore favourite destinations and start planning their next trip.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://trippy0101.netlify.app/"
        }
      ]
    },
    {
      image: require("./assets/images/weatherApp.jpg"),
      projectName: "Weather App",
      projectDesc:
        "A weather web application that lets users search for a city and view its current conditions, including feels-like temperature, humidity, and wind speed.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://weatherapp-00c.netlify.app/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Certification Section

const certificationSection = {
  title: emoji("Certifications 📜 "),
  subtitle: "Courses and certifications I have completed",

  certificationsCards: [
    {
      title: "AWS Academy Graduate — Cloud Foundations",
      subtitle:
        "Completed AWS Academy Cloud Foundations certificate covering AWS core services, cloud architecture, security, and pricing.",
      image: require("./assets/images/awsCloudFoundations.jpg"),
      imageAlt: "AWS Academy Cloud Foundations Badge",
      footerLink: [
        {
          name: "Verify on Credly",
          url: "https://www.credly.com/go/wZtnQbAI"
        },
        {
          name: "View Certificate (PDF)",
          url: "/AWS_CLOUD_FOUNDATIONS.pdf"
        }
      ]
    },
    {
      title: "Full Stack Web Application Development with Node.js",
      subtitle:
        "Completed the Specialization Course in Full Stack Web Application Development with Node.js by Vishnu Institute of Technology & Codinza (StudyOwl) during January 2025.",
      image: require("./assets/images/fullStackNodeCertificate.png"),
      imageAlt: "Full Stack Web Application Development with Node.js Certificate",
      footerLink: [
        {
          name: "View Certificate",
          url: "/fullStackNodeCertificate.png"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section

const achievementSection = {
  title: emoji("Achievements 🏆 "),
  subtitle: "My ranks and scores in engineering entrance exams",

  achievementsCards: [
    {
      title: "JEE Main — 92 Percentile",
      subtitle:
        "Secured 92 percentile in JEE Main, one of India's most competitive national-level engineering entrance examinations.",
      image: require("./assets/images/jeeMain.jpg"),
      imageAlt: "JEE Main Logo",
      footerLink: []
    },
    {
      title: "AP EAMCET — Rank 6,000",
      subtitle:
        "Achieved Rank 6,000 in AP EAMCET (Engineering), the state-level engineering entrance examination for Andhra Pradesh.",
      image: require("./assets/images/apEamcet.jpg"),
      imageAlt: "AP EAMCET Logo",
      footerLink: []
    },
    {
      title: "TS EAMCET — Rank 3,500",
      subtitle:
        "Achieved Rank 3,500 in TS EAMCET (Engineering), the state-level engineering entrance examination for Telangana.",
      image: require("./assets/images/tsEamcet.jpg"),
      imageAlt: "TS EAMCET Logo",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91-7013491552",
  email_address: "ravindramedam321@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  certificationSection,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
