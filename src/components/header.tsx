import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { PROFILE } from '../data/profile';
import { NAV_LINKS } from '../data/nav';

const socialLink =
  'p-2 text-zinc-400 hover:text-zinc-900 transition-colors duration-200 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 rounded-full';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className='w-full bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-zinc-200/80'>
        <nav
          className='max-w-300 flex flex-wrap items-center justify-between px-5 py-4 mx-auto'
          aria-label='Main'
        >
          <p className='font-mono text-lg font-medium tracking-tight text-zinc-900 hover:text-zinc-600 transition-colors'>
            <a href='#'>{PROFILE.name}</a>
          </p>
          <ul className='hidden md:flex items-center gap-8 font-sans text-[15px] font-medium text-zinc-600'>
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className='hover:text-zinc-950 transition-colors'>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={toggleMenu}
            className='md:hidden p-2 text-zinc-600 hover:text-zinc-950 cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-900 rounded-md'
            aria-label='Toggle menu'
            aria-expanded={isOpen}
            aria-controls='mobile-menu'
          >
            {isOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
          </button>
          <div
            id='mobile-menu'
            className={`w-full md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
              isOpen ? 'visible max-h-64 opacity-100 mt-4' : 'invisible max-h-0 opacity-0 mt-0'
            }`}
          >
            <ul className='bg-white pt-2 pb-4 space-y-2 font-sans text-base font-medium text-zinc-600'>
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={closeMenu}
                    className='block py-2 hover:text-zinc-950 transition-colors'
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>
      <section className='flex mx-auto text-center justify-center flex-col gap-6 px-4 py-20 max-w-225 font-sans'>
        <h1 className='text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-900 leading-[1.1]'>
          Full Stack Developer
        </h1>
        <p className='text-base sm:text-xl text-zinc-500 max-w-165 mx-auto leading-relaxed font-normal'>
          I build modern web applications with React, Node.js, and cloud technologies. Passionate
          about creating scalable solutions and exceptional user experiences.
        </p>
        <div className='flex flex-wrap justify-center items-center gap-4 mt-3 text-[15px] font-medium'>
          <a
            href='#projects'
            className='group inline-flex items-center gap-2 px-6 py-3.5 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer'
          >
            View my work
            <span
              aria-hidden='true'
              className='transition-transform duration-200 ease-out group-hover:translate-y-1'
            >
              ↓
            </span>
          </a>
          <a
            href='#contact'
            className='inline-flex items-center justify-center px-6 py-3.5 rounded-lg cursor-pointer border border-zinc-300 hover:bg-zinc-100 transition-colors text-zinc-800'
          >
            Get in touch
          </a>
        </div>
        <div className='flex justify-center items-center gap-4 mt-6'>
          <a
            href={PROFILE.github}
            target='_blank'
            rel='noopener noreferrer'
            className={socialLink}
            aria-label='GitHub'
          >
            <FaGithub size={28} />
          </a>
          {PROFILE.linkedin && (
            <a
              href={PROFILE.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              className={socialLink}
              aria-label='LinkedIn'
            >
              <FaLinkedin size={28} />
            </a>
          )}
          <a href={`mailto:${PROFILE.email}`} className={socialLink} aria-label='Email'>
            <HiOutlineMail size={28} />
          </a>
        </div>
      </section>
    </>
  );
};
