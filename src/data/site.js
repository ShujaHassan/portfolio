import acpkhi from "../assets/acpkhi.png";
import dashboardimg from "../assets/dashboard.png";
import tbcimg from "../assets/tbc.png";

export const site = {
  name: "Hassan Ali",
  shortName: "HA",
  title: "Full Stack Web Developer",
  location: "Karachi, Pakistan",
  tagline:
    "I design and build durable web systems — dashboards, portals, and ERP-facing tools — with clean interfaces and production-minded backends.",
  summary:
    "Full stack developer with hands-on delivery across React, Node.js, PHP, MySQL, and Oracle. I have shipped cultural platforms, admin dashboards, ticketing workflows, and internal business tools used in day-to-day operations.",
  about: [
    "I work end-to-end: data models and APIs on one side, clear UI and workflow design on the other. Recent work spans event platforms, role-based dashboards, reporting modules, and PHP/Oracle systems used in live business environments.",
    "I care about reliable CRUD, secure auth, sensible performance, and interfaces people can actually use. Whether it is a public site or an internal panel, the goal is the same — make complex operations feel simple.",
  ],
  links: {
    github: "https://github.com/ShujaHassan",
    linkedin: "https://www.linkedin.com/in/hassan-ali-shuja-471784230",
  },
  nav: ["About", "Skills", "Experience", "Work", "Contact"],
  skills: [
    { group: "Frontend", items: ["React.js", "Redux / RTK", "JavaScript (ES6+)", "HTML5 / CSS3", "Tailwind CSS", "GSAP"] },
    { group: "Backend", items: ["Node.js", "Express.js", "PHP", "REST APIs"] },
    { group: "Data", items: ["MySQL", "Oracle", "Query design", "Reporting"] },
    { group: "Practice", items: ["Admin dashboards", "Auth & RBAC", "QR ticketing", "Git / deployment"] },
  ],
  experience: [
    {
      role: "PHP Developer",
      company: "Mezan Beverages",
      period: "Jan 2026 — Present",
      points: [
        "Building and maintaining PHP systems tied to Oracle-backed business workflows.",
        "Shipping operational reports, LOVs, and transaction screens used by internal teams.",
        "Improving reliability of day-to-day ERP-facing modules and data flows.",
      ],
    },
    {
      role: "Web Developer",
      company: "Arts Council of Pakistan Karachi",
      period: "Aug 2022 — Dec 2025",
      points: [
        "Delivered full-stack portals and the public platform at acpkhi.com.",
        "Built React/Node admin dashboards for festivals, sessions, artists, sponsors, and CMS content.",
        "Implemented QR-based ticketing/entry verification and role-based access control.",
      ],
    },
    {
      role: "VAS Team Leader",
      company: "Connect Logistics",
      period: "May 2017 — Jul 2022",
      points: [
        "Led warehouse value-added services operations and team mentoring.",
        "Coordinated process improvements across supply-chain workflows.",
        "Bridged operational needs with practical system usage on the floor.",
      ],
    },
    {
      role: "Web Developer",
      company: "Tecbz",
      period: "Apr 2013 — Jun 2015",
      points: [
        "Delivered client web apps with PHP, MySQL, HTML, CSS, and JavaScript.",
        "Owned CRUD modules, UI polish, bug fixes, and iterative releases.",
      ],
    },
  ],
  projects: [
    {
      name: "Arts Council of Pakistan",
      blurb: "Official cultural platform for festivals, artists, and programs.",
      description:
        "Full-stack public website for Arts Council of Pakistan Karachi. React + Vite + Tailwind on the frontend, Node/Express services on the backend, with content modules for events, sessions, and cultural programming.",
      image: acpkhi,
      live: "https://acpkhi.com",
      github: "https://github.com/ShujaHassan/Acpkhi",
      stack: ["React", "Vite", "Tailwind", "Node.js"],
    },
    {
      name: "ACP Admin Dashboard",
      blurb: "Operations console for festivals, CMS, and ticketing workflows.",
      description:
        "Admin dashboard for Arts Council operations — festivals, sessions, speakers, sponsors, banners, feedback, and facilities. Includes image uploads, QR generation, secure login, and responsive React UI.",
      image: dashboardimg,
      live: "",
      github: "https://github.com/ShujaHassan/Dashboard",
      stack: ["React", "Express", "MySQL", "QR"],
    },
    {
      name: "The Big Chips",
      blurb: "Creative agency site with animated sections and contact flow.",
      description:
        "Modern agency website with animated portfolio, team, clients, and services sections. React/Tailwind frontend with Node/Express handling dynamic content and contact submissions.",
      image: tbcimg,
      live: "https://thebigchips.com",
      github: "",
      stack: ["React", "Tailwind", "Node.js"],
    },
  ],
  moreProjects: [
    {
      name: "Daftar",
      blurb: "Local tool that gathers public business contact details into one list.",
      live: "https://shujahassan.github.io/daftar/",
      github: "https://github.com/ShujaHassan/daftar",
      stack: "JavaScript",
    },
    {
      name: "Currency Converter",
      blurb: "Typed currency conversion utility.",
      live: "https://shujahassan.github.io/CurrencyConverter/",
      github: "https://github.com/ShujaHassan/CurrencyConverter",
      stack: "TypeScript",
    },
    {
      name: "Ahsan Bari",
      blurb: "Custom JavaScript web project.",
      live: "https://shujahassan.github.io/AhsanBari/",
      github: "https://github.com/ShujaHassan/AhsanBari",
      stack: "JavaScript",
    },
  ],
};
