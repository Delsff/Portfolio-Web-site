import { Check, Code2, Database, Rocket, Users, type LucideIcon } from 'lucide-react';
import { FadeIn } from './Animate/FrameMotion';

interface Skill {
  icon: LucideIcon;
  title: string;
  text: string;
}

const SKILLS: Skill[] = [
  {
    icon: Code2,
    title: 'Frontend Development',
    text: 'React, TypeScript and Tailwind CSS: responsive, accessible interfaces connected to real APIs',
  },
  {
    icon: Database,
    title: 'Backend Development',
    text: 'Node.js and Express REST APIs with MongoDB or PostgreSQL, JWT auth and Zod validation',
  },
  {
    icon: Rocket,
    title: 'Testing & Deployment',
    text: 'API tests with Jest and Supertest, CI on GitHub Actions, hosting on Netlify and Render',
  },
  {
    icon: Users,
    title: 'Way of Working',
    text: 'Git workflow, clear communication and regular updates on progress',
  },
];

const OFFER = [
  'Full stack web apps from idea to a deployed product',
  'REST APIs with authentication, validation and tests',
  'Responsive React interfaces: dashboards, admin panels, landing pages',
  'Bug fixing and refactoring in existing React / Node.js projects',
  'Setting up the database, environment variables, hosting and CI',
];

const STACK = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'Express',
  'MongoDB',
  'PostgreSQL',
  'Prisma',
  'Jest',
  'Git',
];

export const AboutMe = () => {
  return (
    <FadeIn>
      <section className='min-h-screen max-w-300 mx-auto px-4 py-16 md:py-24 font-sans' id='about'>
        <div className='text-center max-w-2xl mx-auto'>
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 leading-tight'>
            About Me
          </h2>
          <p className='text-base sm:text-xl text-zinc-500 mt-4 leading-relaxed font-normal'>
            Full stack developer with 1.5 years of experience, building web applications from the
            database to the user interface.
          </p>
        </div>
        <div className='flex flex-col lg:flex-row justify-between gap-10 lg:gap-12 mt-12 md:mt-16 items-start'>
          <div className='flex flex-col gap-6 p-2 sm:p-6 max-w-xl'>
            <p className='text-base sm:text-lg text-zinc-600 leading-relaxed'>
              I started in web development out of curiosity about what happens behind the screen,
              and I learn best by building. My projects, TaskFlow and Roast &amp; Bean, are complete
              applications with authentication, validation, automated tests and CI, deployed online.
            </p>
            <p className='text-base sm:text-lg text-zinc-600 leading-relaxed'>
              I care about clean, readable code and about the details that make an app feel
              reliable: clear error messages, loading states, secure handling of user data.
            </p>
            <div className='mt-2'>
              <span className='text-base sm:text-lg text-zinc-900 font-semibold tracking-tight block mb-3'>
                What I can offer:
              </span>
              <ul className='space-y-3'>
                {OFFER.map((item) => (
                  <li
                    key={item}
                    className='flex items-start gap-3 text-base text-zinc-600 leading-snug'
                  >
                    <Check className='w-5 h-5 mt-0.5 shrink-0 text-emerald-600' strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className='mt-2'>
              <span className='text-base sm:text-lg text-zinc-900 font-semibold tracking-tight block mb-3'>
                Tools I work with:
              </span>
              <ul className='flex flex-wrap gap-2'>
                {STACK.map((tech) => (
                  <li
                    key={tech}
                    className='rounded-lg border border-zinc-200 bg-zinc-50/80 px-3 py-1.5 font-mono text-[13px] font-medium text-zinc-700 hover:border-zinc-300 transition-colors'
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full lg:max-w-140 shrink-0'>
            {SKILLS.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className='w-full min-h-55 sm:min-h-65 border border-zinc-200/80 rounded-2xl flex flex-col items-center justify-center p-6 text-center shadow-sm hover:shadow-md transition-shadow bg-white'
              >
                <Icon className='w-10 h-10 sm:w-11 sm:h-11 mb-4 text-zinc-900' strokeWidth={1.5} />
                <h3 className='font-semibold tracking-tight text-lg text-zinc-900'>{title}</h3>
                <p className='text-zinc-500 text-sm leading-relaxed mt-2 max-w-55'>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
};
