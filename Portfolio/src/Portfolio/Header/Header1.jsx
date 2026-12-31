import { FaHome } from 'react-icons/fa';
import { BsFillPersonFill } from 'react-icons/bs';
import { AiOutlineFundProjectionScreen } from 'react-icons/ai';
import { FaFile } from 'react-icons/fa';
import { FaPenNib } from 'react-icons/fa';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import BgImage from '../Images/BackgroundImages.png';
import { useState } from 'react';

export default function Headerport() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { to: '/', label: 'Home', Icon: FaHome },
    { to: '/about', label: 'About', Icon: BsFillPersonFill },
    { to: '/project', label: 'Project', Icon: AiOutlineFundProjectionScreen },
    { to: '/hari', label: 'Resume', Icon: FaFile },
    { to: '/blog', label: 'Blog', Icon: FaPenNib },
  ];

  return (
    <header
      className='relative z-50 bg-cover bg-center'
      style={{ backgroundImage: `url(${BgImage})` }}
    >
      <div className='mx-auto flex min-h-20 max-w-7xl items-center justify-between px-5 sm:px-8'>
        <Link to='/' onClick={() => setIsOpen(false)} aria-label='Go to home'>
          <span className='bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-3xl font-bold text-transparent'>
            Hello
          </span>
        </Link>
        <button
          type='button'
          className='inline-flex h-11 w-11 items-center justify-center rounded-lg text-2xl text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 lg:hidden'
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls='primary-navigation'
        >
          {isOpen ? <FaTimes aria-hidden='true' /> : <FaBars aria-hidden='true' />}
        </button>
        <nav
          id='primary-navigation'
          aria-label='Main navigation'
          className={`${isOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-t border-white/10 bg-slate-950/95 p-4 shadow-xl backdrop-blur-md lg:static lg:flex lg:flex-row lg:items-center lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          {navItems.map(({ to, label, Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setIsOpen(false)}
              className='flex items-center gap-3 rounded-lg px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300 lg:px-3 lg:py-2'
            >
              <Icon aria-hidden='true' className='shrink-0 text-xl' />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
