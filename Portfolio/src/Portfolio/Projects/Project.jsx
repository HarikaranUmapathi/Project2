import IMG from '../Images/IMG.png';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    name: 'Amazon',
    description: 'An Amazon clone built with React where you can search for products.',
    href: 'https://github.com/HarikaranUmapathi/Project',
  },
  {
    name: 'FlipKart',
    description: 'A Flipkart-inspired website built with HTML, CSS, and JavaScript.',
    href: 'https://github.com/HarikaranUmapathi/Project2',
  },
  {
    name: 'Earthquake Map',
    description: 'A React app for viewing earthquake locations from recent days on a map.',
    href: '#',
  },
  {
    name: 'Neat Starter',
    description: 'A starter website built with React and Tailwind CSS.',
    href: 'https://github.com/HarikaranUmapathi/Projects',
  },
  {
    name: 'NINE',
    description: 'A website built with React and Tailwind CSS.',
    href: '#',
  },
  {
    name: 'Portfolio',
    description: 'A personal portfolio built with React and Tailwind CSS.',
    href: 'https://github.com/HarikaranUmapathi/Project2',
  },
];

export default function Project() {
  return (
    <main className='mx-auto max-w-7xl px-5 pb-20 pt-24 text-white sm:px-8 sm:pt-28'>
      <header className='mb-10 text-center sm:mb-12'>
        <p className='mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-300'>
          Selected work
        </p>
        <h1 className='text-3xl font-bold tracking-tight sm:text-4xl'>
          My Recent <span className='bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent'>Works</span>
        </h1>
        <p className='mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg'>
          A few of the projects I’ve been working on recently.
        </p>
      </header>

      <section
        aria-label='Recent projects'
        className='grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3'
      >
        {projects.map(({ name, description, href }) => (
          <article
            key={name}
            className='group rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 p-[2px] shadow-[0_10px_28px_rgba(139,92,246,0.22),0_4px_14px_rgba(217,70,239,0.12)] transition-all duration-300 ease-out hover:shadow-[0_20px_44px_rgba(139,92,246,0.32),0_8px_24px_rgba(34,211,238,0.18)] hover:[transform:perspective(1000px)_rotateY(-4deg)_rotateX(3deg)_translateY(-8px)] motion-reduce:transform-none motion-reduce:transition-none'
          >
            <div className='flex h-full min-h-[27rem] flex-col rounded-[15px] bg-slate-950/90 p-5 sm:p-6'>
              <div className='mb-5 flex h-44 items-center justify-center overflow-hidden rounded-xl bg-slate-900/80'>
                <img
                  src={IMG}
                  alt={`${name} project preview`}
                  className='h-full w-full object-contain p-5 transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none'
                />
              </div>
              <h2 className='text-2xl font-bold tracking-tight'>{name}</h2>
              <p className='mt-3 flex-1 leading-7 text-slate-300'>{description}</p>
              <a
                href={href}
                className='mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-violet-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300'
              >
                <FaGithub aria-hidden='true' className='text-xl' />
                GitHub
              </a>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
