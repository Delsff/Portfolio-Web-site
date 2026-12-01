import { FadeIn } from './Animate/FrameMotion';

const CATEGORIES = [
  {
    title: 'Frontend',
    skills: [
      'React',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'React Router',
      'Zustand',
      'TanStack Query',
      'Framer Motion',
      'Responsive Design',
    ],
  },
  {
    title: 'Backend',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Authentication',
      'Zod Validation',
      'API Design',
    ],
  },
  {
    title: 'Database',
    skills: ['MongoDB', 'Mongoose', 'PostgreSQL', 'Prisma', 'Data Modeling'],
  },
  {
    title: 'Testing & Tools',
    skills: [
      'Jest',
      'Supertest',
      'Vitest',
      'React Testing Library',
      'Git',
      'GitHub Actions',
      'Netlify',
      'Render',
    ],
  },
];

const LEARNING = ['Python', 'DevOps', 'C++'];

export const Skills = () => {
  return (
    <FadeIn>
      <section id='skills' className='max-w-300 mx-auto px-4 py-16 md:py-24 font-sans'>
        <div className='text-center max-w-2xl mx-auto'>
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 leading-tight'>
            Skills &amp; Technologies
          </h2>
          <p className='text-base sm:text-xl text-zinc-500 mt-4 leading-relaxed font-normal'>
            The technologies I use in my projects, and what I&apos;m learning next.
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-12 md:mt-16'>
          {CATEGORIES.map(({ title, skills }) => (
            <div
              key={title}
              className='w-full p-6 sm:p-7 border border-zinc-200/80 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow'
            >
              <h3 className='font-semibold tracking-tight text-xl text-zinc-900 mb-4'>{title}</h3>
              <ul className='flex flex-wrap gap-2'>
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className='rounded-lg border border-zinc-200/80 bg-zinc-50/90 px-3 py-1.5 font-mono text-[13px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 cursor-default'
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className='w-full flex flex-col gap-5 mt-16 md:mt-20 text-center'>
          <h3 className='text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900'>
            Currently Learning
          </h3>
          <ul className='flex flex-wrap justify-center gap-2.5 max-w-2xl mx-auto'>
            {LEARNING.map((item) => (
              <li
                key={item}
                className='rounded-lg border border-zinc-300 bg-white px-4 py-2 font-mono text-[13px] font-medium text-zinc-800 shadow-sm transition-colors hover:bg-zinc-900 hover:border-zinc-900 hover:text-white cursor-default'
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </FadeIn>
  );
};
