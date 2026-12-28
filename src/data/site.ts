export interface ExperienceItem {
  period: string;
  title: string;
  organization: string;
  detail?: string;
}

export interface SkillGroup {
  area: string;
  items: string[];
}

export const site = {
  name: 'Moch. Aliffathur Zakaria',
  role: 'Web & Game Developer',
  title: 'Moch. Aliffathur Zakaria - Web & Game Developer',
  description:
    'Personal portfolio of Aliffathur Zakaria, a web and game developer.',
  links: {
    email: 'aliffathurzakaria@gmail.com',
    github: 'https://github.com/Alzak28',
    linkedin: 'https://www.linkedin.com/in/aliffathur-zakaria',
    cv: '[TODO: /cv/Aliffathur-Zakaria-CV.pdf]',
  },
  about: {
    paragraphs: [
      'I studied Computer Science with a focus on Game Technology. During my internship, I programmed the controls, scoring and power-ups for three Android games. PT. Kreatif Maju Bersama published all three on Google Play.',
      'I also build web apps. For Dapur Bucyn, I connected a food catalog to WhatsApp so customers can start an order with the product name, price and link already in the message.',
    ],
  },
  skills: [
    {
      area: 'Web',
      items: ['JavaScript', 'TypeScript', 'React', 'Astro', 'Tailwind CSS'],
    },
    {
      area: 'Game',
      items: ['Unity', 'C#'],
    },
    {
      area: 'Data & Tools',
      items: ['Python', 'pandas', 'scikit-learn', 'Streamlit', 'Git', 'Vite'],
    },
  ] satisfies SkillGroup[],
  experience: [
    { period: '2025', title: 'Game programming intern', organization: 'PT. Kreatif Maju Bersama' },
  ] satisfies ExperienceItem[],
  contact: {
    prompt:
      '[TODO: One short sentence inviting recruiters or interviewers to reach out.]',
  },
} as const;

export function isTodo(value: string | undefined): boolean {
  return Boolean(value && value.trim().startsWith('[TODO:'));
}

