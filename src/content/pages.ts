export interface DetailPage {
  path: string;
  title: string;
  description: string;
  sections: Array<{
    id?: string;
    heading?: string;
    href?: string;
    paragraphs?: string[];
    links?: Array<{ label: string; href: string }>;
  }>;
}

const projectPages: DetailPage[] = [
  {
    path: '/projects/gustyhost',
    title: 'GustyHost',
    description: 'Cloud servers designed to keep customer workloads private from the hosting provider.',
    sections: [
      {
        paragraphs: [
          'I founded GustyHost to give customers control over who can read the contents of their cloud servers. Customers keep the keys on their own devices. The system is designed to prevent even GustyHost from reading the data inside their machines.',
        ],
      },
    ],
  },
  {
    path: '/projects/veridity',
    title: 'Veridity',
    description: 'An open-source ontology platform designed to connect public information and help researchers trace relationships back to their sources.',
    sections: [
      {
        heading: 'Purpose',
        paragraphs: [
          'Veridity grew out of concerns about executive pressure on press freedom, including the Trump administration’s treatment of news organizations, alongside frustration with partisan framing in legacy media.',
          'The project aims to make public information easier to investigate independently. By connecting records and preserving the evidence behind each claim, Veridity is designed to help journalists, researchers, and the public examine sources, compare conflicting accounts, and draw their own conclusions.',
        ],
      },
      {
        heading: 'Following the evidence',
        paragraphs: [
          'An ontology describes the people and organizations in a body of information, along with the relationships between them. Veridity’s goal is to bring public records and reporting into that shared structure, so a researcher can follow connections across sources rather than treating each document in isolation.',
          'The design puts provenance beside each statement: where it came from and how it was derived. Conflicting accounts can coexist, and corrections retain the history of what changed. Source material and inferred conclusions are kept distinct so the evidence remains open to scrutiny.',
          'Veridity Live was a subdivision focused on fact-checking political livestreams. The broader Veridity platform is centered on research across public information.',
        ],
        links: [{ label: 'Visit Veridity', href: 'https://veridity.org' }],
      },
    ],
  },
];

export const detailPages: DetailPage[] = [
  {
    path: '/about',
    title: 'About me',
    description: 'I’m Bennett Schwartz, also known as GustyCube. I’m a software developer, political advocate, entrepreneur, and researcher based in the United States.',
    sections: [
      {
        paragraphs: [
          'I’m a high honor roll sophomore at Morristown Beard School. I began programming at age five out of curiosity about how things work. That curiosity has stayed with me as I’ve explored full-stack development, systems engineering, networking, and AI tooling. I’m particularly interested in infrastructure software and scalable systems, from the algorithms behind them to the applications people use.',
        ],
      },
      {
        id: 'experience',
        heading: 'Experience',
        paragraphs: [
          'I founded GustyHost to build cloud hosting where customers keep their own keys. I also founded Veridity, an open-source platform for tracing connections between public records and their sources.',
          'My software projects include Membrane, an open-source tool that lets AI agents remember context across runs and use it to refine their behavior.',
          'At Morristown Beard School, I’m helping establish the Open Innovation Design Studio, a club where students can pursue their own projects. I advise on software and technology, and we plan to offer peer STEM tutoring.',
          'I’m open to collaborating on infrastructure software and AI tools.',
        ],
        links: [
          { label: 'GustyHost', href: '/projects/gustyhost' },
          { label: 'Veridity', href: '/projects/veridity' },
          { label: 'Membrane on GitHub', href: 'https://github.com/BennettSchwartz/membrane' },
        ],
      },
      {
        id: 'interests',
        heading: 'Beyond the keyboard',
        paragraphs: [
          'Computer science and mathematics are central interests, but I enjoy learning well beyond them. At school, I study Latin and participate in debate. Outside the classroom, I explore constitutional law and civil liberties, especially press freedom and the limits of government power.',
          'I’m also drawn to physics, biology, and cognitive science, and to the questions philosophy and ethics raise about technology’s place in society. I’m interested in the ethics of free markets and business practices. Democratic values matter to me, and I care about how the tools we build affect people’s freedom and ability to understand the world. Those questions are part of what keeps me interested in both research and building software.',
          'Outside of that, I enjoy gaming, music, and reading. My reading ranges across subjects, with science fiction and fantasy alongside nonfiction about my interests. I like having room to follow a new question, pick up something unfamiliar, or simply get absorbed in a good story.',
        ],
      },
    ],
  },
  {
    path: '/projects',
    title: 'Projects',
    description: 'My work on AI memory, private cloud hosting, and public records research.',
    sections: [
      {
        heading: 'Membrane',
        href: 'https://github.com/BennettSchwartz/membrane',
        paragraphs: [
          'Open-source memory for AI agents. Membrane lets agents save context across runs, recall it by meaning, and refine their behavior over time.',
        ],
      },
      ...projectPages.map((project) => ({
        heading: project.title,
        href: project.path,
        paragraphs: [project.description],
      })),
    ],
  },
  ...projectPages,
  {
    path: '/competitions',
    title: 'Competitions & recognition',
    description: 'Competition results and the projects behind them.',
    sections: [
      {
        heading: '2026 Presidential AI Challenge',
        paragraphs: [
          'New Jersey State Champion.',
          'APW-DTE, the Adaptive Public Works Dispatch & Triage Engine, combines machine learning with route optimization to prioritize municipal service requests and assign maintenance crews.',
        ],
        links: [
          { label: 'Official state champions', href: 'https://orise.orau.gov/ai-challenge/winners/2026/state.html' },
          { label: 'APW-DTE on GitHub', href: 'https://github.com/BennettSchwartz/APW-DTE' },
        ],
      },
      {
        heading: 'AI 4 Alzheimer’s',
        paragraphs: [
          'Third Place, Lower Division (ages 13–18).',
          'Early Prediction of Dementia Decline with Smart Sensors explores how machine learning can use passive smart-home sensor data to identify patterns associated with adverse health events in people living with dementia.',
        ],
        links: [
          { label: 'Project and award on Devpost', href: 'https://devpost.com/software/early-prediction-of-dementia-decline-with-smart-sensors' },
          { label: 'AI 4 Alzheimer’s competition', href: 'https://ai4alzheimers.devpost.com' },
        ],
      },
    ],
  },
  {
    path: '/writing',
    title: 'Writing & research',
    description: 'Publications and research by Bennett Schwartz.',
    sections: [
      {
        heading: 'Substack',
        paragraphs: ['Bennett’s personal publication.'],
        links: [{ label: 'Read on Substack', href: 'https://gustycube.substack.com' }],
      },
      {
        heading: 'Research',
        paragraphs: ['Research papers and surveys.'],
        links: [{ label: 'Browse research', href: 'https://research.gustycube.com' }],
      },
    ],
  },
];
