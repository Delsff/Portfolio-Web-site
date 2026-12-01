import { Heart } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { FadeIn } from './Animate/FrameMotion';
import { PROFILE } from '../data/profile';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const iconLink = 'text-zinc-400 hover:text-zinc-900 transition-colors p-1';

export const Footer = () => {
  return (
    <FadeIn>
      <footer className='w-full mt-16 border-t border-zinc-200/80 bg-white font-sans'>
        <div className='max-w-300 mx-auto px-4 py-12 md:py-16'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12'>
            <div className='flex flex-col gap-3'>
              <h3 className='text-lg sm:text-xl font-mono font-medium tracking-tight text-zinc-900'>
                {PROFILE.name}
              </h3>
              <p className='text-sm sm:text-[15px] text-zinc-500 leading-relaxed max-w-sm'>
                Full stack developer building web applications with React, TypeScript and Node.js.
              </p>
            </div>
            <nav className='flex flex-col gap-3' aria-label='Footer'>
              <h4 className='text-base font-semibold tracking-tight text-zinc-900'>Quick Links</h4>
              <div className='flex flex-col gap-2.5'>
                {NAV_LINKS.map(({ label, href }) => (
                  <a
                    key={href}
                    href={href}
                    className='text-sm sm:text-[15px] font-medium text-zinc-500 hover:text-zinc-950 transition-colors w-fit'
                  >
                    {label}
                  </a>
                ))}
              </div>
            </nav>
            <div className='flex flex-col gap-3'>
              <h4 className='text-base font-semibold tracking-tight text-zinc-900'>Connect</h4>
              <div className='flex flex-wrap gap-4 mt-1'>
                <a
                  href={PROFILE.github}
                  target='_blank'
                  rel='noopener noreferrer'
                  className={iconLink}
                  aria-label='GitHub'
                >
                  <FaGithub size={24} />
                </a>
                {PROFILE.linkedin && (
                  <a
                    href={PROFILE.linkedin}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={iconLink}
                    aria-label='LinkedIn'
                  >
                    <FaLinkedin size={24} />
                  </a>
                )}
                <a href={`mailto:${PROFILE.email}`} className={iconLink} aria-label='Email'>
                  <HiOutlineMail size={24} />
                </a>
              </div>
            </div>
          </div>
          <hr className='my-8 border-zinc-200/80' />
          <div className='flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left'>
            <p className='text-xs sm:text-sm text-zinc-500'>
              © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </p>
            <p className='text-xs sm:text-sm text-zinc-500 flex items-center justify-center gap-1.5'>
              Made with <Heart size={15} className='text-red-500 fill-red-500 inline' /> using{' '}
              <span className='font-mono text-xs text-zinc-700'>React &amp; Tailwind</span>
            </p>
          </div>
        </div>
      </footer>
    </FadeIn>
  );
};
