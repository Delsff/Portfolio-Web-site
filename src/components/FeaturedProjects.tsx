import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { FadeIn } from './Animate/FrameMotion';

interface Project {
  title: string;
  kind: 'Full stack' | 'Frontend';
  image: string;
  alt: string;
  description: string;
  stack: string[];
  repo: string;
  demo?: string;
}

const PROJECTS: Project[] = [
  {
    title: 'TaskFlow',
    kind: 'Full stack',
    image: '/imgProject/taskflow.png',
    alt: 'TaskFlow dashboard with statistics and a task list',
    description:
      'A full-stack task manager with JWT authentication, tasks with priorities, due dates, descriptions and tags, server-side search, filtering and pagination, live statistics and account settings. Covered by API tests and CI.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Jest'],
    repo: 'https://github.com/Delsff/Task-Flow',
    demo: 'https://taskflow16.netlify.app/',
  },
  {
    title: 'Roast & Bean',
    kind: 'Full stack',
    image: '/imgProject/roastandbean.png',
    alt: 'Roast & Bean coffee store catalog',
    description:
      'A full-stack e-commerce app for a specialty coffee shop: product catalog with filters, persistent cart, JWT authentication with roles, order management and an admin panel. Order totals are calculated on the server.',
    stack: [
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Tailwind CSS',
      'Vitest',
    ],
    repo: 'https://github.com/Delsff/Roast-and-bean',
    demo: 'https://roastbean.netlify.app/',
  },
  {
    title: 'Banking Company',
    kind: 'Frontend',
    image: '/imgProject/backing-company.png.png',
    alt: 'Banking company landing page',
    description:
      'A responsive banking website with a clean component structure, interactive user flows and smooth reveal animations.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    repo: 'https://github.com/Delsff/Banking-company',
    demo: 'https://banking-company12.netlify.app/',
  },
  {
    title: 'Online Platform',
    kind: 'Frontend',
    image: '/imgProject/Platform-Online.png',
    alt: 'EduPlatform online learning course catalog',
    description:
      'A responsive e-learning platform UI with interactive course browsing, a filterable catalog with pagination, authentication forms and smooth reveal animations.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    repo: 'https://github.com/Delsff/EduPlatform-Online-Learning-Platform',
    demo: 'https://eduplatformonline.netlify.app/',
  },
];

const linkClass =
  'inline-flex items-center justify-center size-10 rounded-full text-zinc-500 ' +
  'hover:text-zinc-900 hover:bg-zinc-100 transition-colors';

export const FeaturedProjects = () => {
  return (
    <FadeIn>
      <section id='projects' className='max-w-300 mx-auto px-4 py-16 md:py-24 font-sans'>
        <div className='text-center max-w-2xl mx-auto'>
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 leading-tight'>
            Featured Projects
          </h2>
          <p className='text-base sm:text-xl text-zinc-500 mt-4 leading-relaxed font-normal'>
            Two full stack applications with a backend, database and tests, plus two frontend
            projects.
          </p>
        </div>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 mt-12 md:mt-16'>
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className='w-full border border-zinc-200/80 rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between'
            >
              <div>
                <div className='w-full h-48 sm:h-64 overflow-hidden bg-zinc-100'>
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading='lazy'
                    className='w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300'
                  />
                </div>
                <div className='p-6'>
                  <div className='flex items-center justify-between gap-4'>
                    <div className='flex items-center gap-3 min-w-0'>
                      <h3 className='text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 truncate'>
                        {project.title}
                      </h3>
                      <span
                        className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold ${
                          project.kind === 'Full stack'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-indigo-50 text-indigo-700'
                        }`}
                      >
                        {project.kind}
                      </span>
                    </div>
                    <div className='flex items-center gap-1 shrink-0'>
                      <a
                        href={project.repo}
                        target='_blank'
                        rel='noopener noreferrer'
                        className={linkClass}
                        aria-label={`${project.title} source code on GitHub`}
                      >
                        <FaGithub size={22} />
                      </a>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target='_blank'
                          rel='noopener noreferrer'
                          className={linkClass}
                          aria-label={`${project.title} live demo`}
                        >
                          <ExternalLink size={22} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className='text-zinc-600 text-sm sm:text-base mt-3 leading-relaxed'>
                    {project.description}
                  </p>
                </div>
              </div>
              <ul className='flex flex-wrap gap-2 px-6 pb-6'>
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className='rounded-lg border border-zinc-200/80 bg-zinc-50/90 px-3 py-1.5 font-mono text-[13px] font-medium text-zinc-700 cursor-default'
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </FadeIn>
  );
};
