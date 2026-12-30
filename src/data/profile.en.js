import { profile as base } from './profile.js';

export const profile = {
  ...base,
  intro: "Here are some of the projects I've built and what I learned along the way.",
  now: 'Learning the fundamentals of AI and the cloud.',
  nowTopics: ['LLM training', 'AI agents', 'Skills', 'AWS'],
  about: [
    "Hi! I'm Josué, a systems engineer from Guatemala. I currently work in fintech: I integrate software into financial institutions, test APIs, validate and follow up on bugs, integrate custom developments for each client and create fraud detection rules.",
    "I'm fascinated by the advances in artificial intelligence, so I'm spending time learning about things like training LLMs, cloud agents, building skills and AWS.",
    'A bit about me: my favorite color is navy blue, which is why this page is inspired by it. I like soccer, I follow Formula 1, I love fragrances and, whenever I can, I get away for a hike to connect with nature.',
  ],
  interests: ['Soccer', 'Cristiano Ronaldo', 'Formula 1', 'Verstappen', 'Hiking'],
};

export const experience = [
  { title: 'Software Implementer', meta: 'Aug 2024 – present · Fintech sector', current: true },
  { title: 'Freelance Projects', meta: 'Since 2024 · Landing pages and web systems' },
  { title: 'Systems Engineering', meta: '2021 – 2025 · Universidad Mariano Gálvez' },
];
