// Edit this file to update the site content — nothing else needs to change.

export const profile = {
  name: 'Viveka Varathan',
  title: 'Backend .NET Core Developer',
  summary:
    'Backend .NET Core Developer with 3.6 years of experience designing and developing scalable, high-performance web applications and RESTful APIs using C#, ASP.NET Core, and Entity Framework Core. Strong experience implementing Microsoft Azure services alongside SQL databases. Proficient in building backend-driven systems while collaborating with front-end teams using React and TypeScript to deliver seamless, end-to-end solutions in Agile/Scrum environments.',
  github: 'https://github.com/vivekavarathanr',
  githubHandle: 'vivekavarathanr',
  linkedin: 'https://linkedin.com/in/vivekavarathan',
  linkedinHandle: 'vivekavarathan',
  email: 'vivekavarathan@gmail.com',
};

export const skills = [
  { group: 'Language', items: ['C#', 'TypeScript', 'SQL'] },
  { group: 'Backend & Frameworks', items: ['.NET Core', 'Entity Framework Core', 'LINQ', 'REST APIs'] },
  { group: 'Databases & Caching', items: ['Microsoft SQL', 'Redis Cache'] },
  { group: 'Cloud', items: ['Azure Blob Storage', 'Azure App Service', 'Azure AI Search', 'Azure Functions', 'Azure Bus Service'] },
  { group: 'Tools & Integrations', items: ['Git', 'Stripe Payment Integration'] },
  { group: 'Frontend Technologies', items: ['React', 'Redux', 'Angular'] },
];

export const experience = [
  {
    company: 'Anthology Inc',
    role: 'Software Engineer',
    start: 'Jun 2024',
    end: 'Present',
    current: true,
    bullets: [
      'Developed and optimized RESTful APIs and backend services using .NET Core 6 within a microservices-based architecture, improving system performance, scalability, modularity, and deployment efficiency.',
      'Implemented Redis cache to reduce database load and enhance application scalability.',
      'Optimized SQL queries and database operations in SQL Server, and implemented stored procedures.',
      'Contributed to front-end development using React and Redux for responsive user interfaces.',
    ],
  },
  {
    company: 'Cloud Assert',
    role: 'Software Engineer',
    start: 'Sep 2022',
    end: 'May 2024',
    current: false,
    projects: [
      {
        name: 'WDN',
        bullets: [
          'Owned end-to-end backend development in .NET Core 6, designing and implementing controllers, service-layer business logic, and LINQ-based data access to deliver a scalable, production-ready application.',
          'Designed and implemented a reusable Redis service across the application, significantly improving API response times, and integrated Stripe payment.',
          'Contributed to creating front-end components using Angular 16.',
        ],
      },
      {
        name: 'IIHT',
        bullets: [
          'Served as the .NET Core C# backend developer, implementing optimized LINQ queries to manage complex data manipulations with minimal overhead.',
        ],
      },
    ],
  },
];

export const education = [
  {
    degree: "Bachelor's Degree, Electronics & Communication Engineering",
    school: 'Kongu Engineering College',
    detail: 'GPA: 8.9 / 10.0',
  },
];
