// All the words on the site live here. Edit this file to update your content.
import chip8Image from '../assets/chip8-pong.webp'
import codetraceImage from '../assets/codetrace.webp'
import zombieImage from '../assets/zombie.webp'

export interface Link {
  label: string
  href: string
}

export interface Project {
  name: string
  award?: string
  summary: string
  highlights?: string[]
  tech: string[]
  image: { src: string; alt: string; width: number; height: number }
  demo?: Link
  code: string
}

export interface Job {
  dates: string
  title: string
  org: string
  points: string[]
}

export const profile = {
  firstName: 'Eric',
  lastName: 'Shi',
  tagline: "I build backends, not well, but trying",
  intro:
    'Computer science and math at the University of Maryland. Class of 2029. Interning at Collins Aerospace in summer 2027.',
  email: 'shieric984@gmail.com',
  resume: '/ES_resume.pdf', // served from public/resume.pdf
  links: [
    { label: 'GitHub', href: 'https://github.com/TEST-iz' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/eric-shi-y' },
  ] satisfies Link[],
}

export const featuredProject: Project = {
  name: 'CodeTrace',
  award: '1st place, Best Digital Forensics Hack at Technica 2026',
  summary:
    'Give it anonymized x86-64 assembly and it ranks which of 512 LeetCode problems the code most likely solves. The right answer comes first 56% of the time.',
  highlights: [
    'Built in a team of four. I worked on the full stack and the data pipeline.',
    'Compiled 4,906 C++ solutions into anonymized assembly to train and validate the 281k-parameter encoder.',
    'Built the FastAPI endpoints and React dashboard, which rank matches in a median of 2.8 ms.',
  ],
  tech: ['Python', 'FastAPI', 'PyTorch', 'React', 'TypeScript'],
  image: {
    src: codetraceImage,
    alt: 'CodeTrace home page with an assembly file upload panel',
    width: 1000,
    height: 625,
  },
  demo: { label: 'Live demo', href: 'https://codetracetechnica.vercel.app/' },
  code: 'https://github.com/TEST-iz/technica-2026',
}

export const projects: Project[] = [
  {
    name: 'CHIP-8 interpreter',
    summary:
      'A virtual machine that runs original CHIP-8 ROMs at 60 FPS. It models 4 KB of memory, 16 registers, the stack and opcode decoding, with unit tests for opcode behavior and memory safety.',
    tech: ['C++', 'SDL2', 'Catch2', 'GitHub Actions'],
    image: {
      src: chip8Image,
      alt: 'Pong running in the CHIP-8 interpreter',
      width: 800,
      height: 400,
    },
    code: 'https://github.com/TEST-iz/chip8-interpreter',
  },
  {
    name: 'Zombie survival game',
    summary:
      'A top-down survival game with enemy AI, random spawns, weapons and health. It runs in the browser.',
    tech: ['Godot', 'GDScript'],
    image: {
      src: zombieImage,
      alt: 'Top-down view of the zombie survival game',
      width: 800,
      height: 400,
    },
    demo: { label: 'Play it', href: 'https://test-iz.github.io/Zombie-Survival-Game/' },
    code: 'https://github.com/TEST-iz/Zombie-Survival-Game',
  },
]

export const inProgress = {
  name: 'multiplayer game backend',
  summary: 'A distributed backend in Go, focused on networking and concurrency.',
}

export const jobs: Job[] = [
  {
    dates: 'Summer 2027',
    title: 'Incoming intern',
    org: 'Collins Aerospace',
    points: [],
  },
  {
    dates: 'Sep 2026 to Dec 2026',
    title: 'Software engineer',
    org: 'App Dev Club, for the UMD OARS Research Lab',
    points: [
      'Worked on a web app that shows landowners practical ways to adapt to saltwater intrusion.',
      "Co-designed a 10-table PostgreSQL/PostGIS schema to replace the researchers' spreadsheets, and built a FastAPI endpoint that ranks 38 adaptation strategies for a given parcel.",
      'Moved 9 GB of geospatial data to S3, and ported an offline R hurricane analysis to Python so the API can chart any parcel.',
    ],
  },
  {
    dates: 'Jun 2026 to Aug 2026',
    title: 'Research intern',
    org: 'University of Maryland',
    points: [
      'Built a Python pipeline on Google Cloud and the Gemini API to test how well LLMs handle transitive reasoning in morality, law and aesthetics.',
      'Across 900 test cases and four ambiguity tiers, accuracy fell from 100% to 8%. Legal reasoning held up best, at 45%.',
    ],
  },
  {
    dates: 'May 2025 to Jul 2025',
    title: 'Research intern',
    org: 'University of Maryland',
    points: [
      'Simulated Nim and 1,000+ impartial game variants in Python, computing Grundy values with the mex rule to classify winning and losing positions.',
      'Found and documented periodic patterns in Grundy sequences across variants, and presented the findings in a formal research report.',
    ],
  },
  
]

export const about = [
  'I like working out how the pieces of a system fit together, from CPU registers up to services talking over a network.',
  "Away from the keyboard, I've played trumpet for eight years and read a lot of history, mostly the Victorian and Edwardian eras. I also play plenty of Minecraft and Nintendo games.",
]

export const skills: Record<string, string[]> = {
  Languages: ['C', 'C++', 'Python', 'Java', 'SQL', 'JavaScript', 'TypeScript', 'MIPS assembly', 'MATLAB'],
  Frameworks: ['FastAPI', 'React', 'PyTorch', 'NumPy', 'pandas', 'GeoPandas', 'SDL2', 'Catch2'],
  'Data and tools': ['PostgreSQL', 'PostGIS', 'SQLite', 'AWS', 'Git', 'GitHub Actions'],
}