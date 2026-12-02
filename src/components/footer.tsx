import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { FadeIn } from './Animate/FrameMotion';
import { PROFILE } from '../data/profile';
import { NAV_LINKS } from '../data/nav';

const iconLink =
  'inline-flex items-center justify-center size-10 rounded-full text-zinc-500 ' +
  'hover:text-zinc-900 hover:bg-zinc-100 transition-colors ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900';

const textLink =
  'text-sm sm:text-[15px] text-zinc-500 hover:text-zinc-900 transition-colors w-fit ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 rounded-sm';

const columnTitle = 'text-sm font-semibold uppercase tracking-wider text-zinc-900';

export const Footer = () => {
  return (
    <FadeIn>
      <footer className='w-full mt-16 border-t border-zinc-200 bg-white font-sans'>
        <div className='max-w-300 mx-auto px-4 sm:px-6 pt-12 md:pt-16 pb-10'>
          <div className='grid grid-cols-1 gap-10 md:grid-cols-[1.5fr_1fr_1fr] md:gap-12'>
            <div className='flex flex-col gap-3'>
              <p className='text-lg sm:text-xl font-mono font-medium tracking-tight text-zinc-900'>
                {PROFILE.name}
              </p>
              <p className='text-sm sm:text-[15px] text-zinc-500 leading-relaxed max-w-sm'>
                Full stack developer building web applications with React, TypeScript and Node.js.
              </p>
            </div>
            <nav className='flex flex-col gap-3' aria-label='Footer'>
              <h2 className={columnTitle}>Quick Links</h2>
              <ul className='flex flex-col gap-2.5'>
                {NAV_LINKS.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} className={textLink}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className='flex flex-col gap-3'>
              <h2 className={columnTitle}>Connect</h2>
              <div className='flex flex-wrap items-center gap-1 -ml-2'>
                <a
                  href={PROFILE.github}
                  target='_blank'
                  rel='noopener noreferrer'
                  className={iconLink}
                  aria-label='GitHub'
                >
                  <FaGithub size={22} />
                </a>
                {PROFILE.linkedin && (
                  <a
                    href={PROFILE.linkedin}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={iconLink}
                    aria-label='LinkedIn'
                  >
                    <FaLinkedin size={22} />
                  </a>
                )}
                <a href={`mailto:${PROFILE.email}`} className={iconLink} aria-label='Email'>
                  <HiOutlineMail size={22} />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className='border-t border-zinc-200'>
          <div className='max-w-300 mx-auto px-4 sm:px-6 py-6 flex flex-col-reverse items-center justify-between gap-3 sm:flex-row'>
            <p className='text-xs sm:text-sm text-zinc-500'>
              © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </p>
            <a href='#top' className={textLink}>
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </FadeIn>
  );
};
