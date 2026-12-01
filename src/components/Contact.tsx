import { MapPin } from 'lucide-react';
import { MdEmail } from 'react-icons/md';
import ContactForm from './Form/FormEmail';
import { FadeIn } from './Animate/FrameMotion';
import { PROFILE } from '../data/profile';

const SOCIALS = [
  { label: 'GitHub', href: PROFILE.github },
  { label: 'LinkedIn', href: PROFILE.linkedin },
].filter((social) => social.href);

export const Contact = () => {
  return (
    <FadeIn>
      <section id='contact' className='max-w-300 mx-auto px-4 py-16 md:py-24 font-sans'>
        <div className='text-center max-w-2xl mx-auto'>
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 leading-tight'>
            Get In Touch
          </h2>
          <p className='text-base sm:text-xl text-zinc-500 mt-4 leading-relaxed font-normal'>
            Have a project or a position in mind? Tell me about it and I&apos;ll get back to you.
          </p>
        </div>
        <div className='flex flex-col lg:flex-row justify-between gap-10 lg:gap-16 mt-12 md:mt-16 items-start'>
          <div className='w-full lg:max-w-md flex flex-col text-left'>
            <h3 className='text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900'>
              Let&apos;s Connect
            </h3>
            <p className='text-base sm:text-lg text-zinc-600 mt-4 leading-relaxed'>
              I&apos;m open to junior full stack roles and freelance projects. Whether you have a
              task in mind or just want to talk about web development, feel free to write.
            </p>
            <div className='flex flex-col gap-4 mt-8'>
              <a
                href={`mailto:${PROFILE.email}`}
                className='w-full border border-zinc-200/80 rounded-2xl p-4 flex items-center gap-4 hover:border-zinc-900 transition-colors bg-white shadow-sm'
              >
                <div className='p-3 bg-zinc-100 rounded-xl text-zinc-900 shrink-0'>
                  <MdEmail size={24} />
                </div>
                <div className='flex flex-col min-w-0'>
                  <span className='font-semibold tracking-tight text-sm text-zinc-900'>Email</span>
                  <span className='text-zinc-500 text-sm sm:text-base truncate'>
                    {PROFILE.email}
                  </span>
                </div>
              </a>
              <div className='w-full border border-zinc-200/80 rounded-2xl p-4 flex items-center gap-4 bg-white shadow-sm'>
                <div className='p-3 bg-zinc-100 rounded-xl text-zinc-900 shrink-0'>
                  <MapPin size={24} />
                </div>
                <div className='flex flex-col'>
                  <span className='font-semibold tracking-tight text-sm text-zinc-900'>
                    Location
                  </span>
                  <span className='text-zinc-500 text-sm sm:text-base'>{PROFILE.location}</span>
                </div>
              </div>
            </div>
            <div className='mt-8 sm:mt-10'>
              <p className='text-lg font-semibold tracking-tight text-zinc-900 mb-4'>
                Find me online
              </p>
              <div className='flex flex-wrap gap-2.5'>
                {SOCIALS.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='rounded-lg border border-zinc-300 bg-white px-4 py-2 font-mono text-[13px] font-medium text-zinc-800 hover:bg-zinc-900 hover:border-zinc-900 hover:text-white transition-colors text-center'
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className='w-full lg:flex-1'>
            <ContactForm />
          </div>
        </div>
      </section>
    </FadeIn>
  );
};
