// Career history (source: LinkedIn). Newest / current first.
// `to: null` means the role is ongoing.

export interface Role {
  title: string;
  type: string;
  from: string;
  to: string | null;
  location: string;
  description?: string[];
  skills?: string[];
}

export interface Company {
  name: string;
  roles: Role[];
}

export const experience: Company[] = [
  {
    name: 'PKO Bank Polski S.A.',
    roles: [
      {
        title: 'Senior Software Developer',
        type: 'Pełny etat',
        from: 'wrz 2025',
        to: null,
        location: 'Poznań · hybrydowo',
        description: [
          'Rozwój i modernizacja systemów obiegu korespondencji.',
          'Projektowanie, implementacja i testowanie frontendu w TypeScript, React, Next.js i Tailwind CSS.',
          'Migracja starszych aplikacji na nowoczesny stack – z naciskiem na wydajność, bezpieczeństwo i łatwość utrzymania.',
        ],
        skills: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
      },
    ],
  },
  {
    name: 'Main Investment Group Sp. z o.o.',
    roles: [
      {
        title: 'Software Developer',
        type: 'Umowa zlecenie',
        from: 'sty 2023',
        to: null,
        location: 'Poznań · zdalnie',
      },
    ],
  },
  {
    name: 'Arlemi',
    roles: [
      {
        title: 'Frontend Web Developer',
        type: 'Umowa zlecenie',
        from: 'mar 2024',
        to: 'mar 2026',
        location: 'Poznań · zdalnie',
        description: [
          'Udział w tworzeniu frontendu aplikacji mobilnej i desktopowej dla firmy taksówkarskiej – systemu łączącego w jednym miejscu flotę, kierowców, dokumenty, faktury i raporty.',
          'Tworzenie i rozwój rozwiązań wewnętrznych.',
        ],
        skills: ['React', 'TypeScript'],
      },
      {
        title: 'Junior Frontend Web Developer',
        type: 'Umowa zlecenie',
        from: 'cze 2023',
        to: 'lis 2023',
        location: 'Poznań · zdalnie',
        skills: ['React', 'WordPress'],
      },
      {
        title: 'Intern Frontend Web Developer',
        type: 'Staż',
        from: 'kwi 2023',
        to: 'cze 2023',
        location: 'Poznań · zdalnie',
        skills: ['React', 'WordPress'],
      },
    ],
  },
];
