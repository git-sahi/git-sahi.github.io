export type SkillGroup = {
  title: string;
  skills: string[];
};

// Resume skills are grouped with the technologies used across the portfolio projects.
export const skillGroups: SkillGroup[] = [
  {
    title: 'AI / ML',
    skills: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'Data preprocessing', 'Model evaluation'],
  },
  {
    title: 'Backend (Django)',
    skills: ['Django', 'SQLite', 'Bootstrap'],
  },
  {
    title: 'Tools & Programming',
    skills: ['Git', 'GitHub', 'C++'],
  },
];
