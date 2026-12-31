import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Footers() {
  return (
    <footer className='mt-auto w-full py-6 text-white'>
      <div className='mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center sm:px-8 md:flex-row md:text-left'>
        <p className='text-base sm:text-lg'>Designed and Developed by Harikaran</p>
        <p className='text-base sm:text-lg'>&copy; Copyright 2025</p>
        <div className='flex items-center justify-center gap-5'>
          <a href="https://www.linkedin.com/in/harikaran-u-1994a130a?"><FaLinkedin className='text-2xl'/></a>
         <a href="https://github.com/HarikaranUmapathi?tab=repositories"> <FaGithub className='text-2xl'/> </a>
        </div>
      </div>
    </footer>
  )
}
