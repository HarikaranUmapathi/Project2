import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Footers() {
  return (
    <div className='py-6 mt-auto'>
      <div className='flex justify-between text-center flex-col md:flex-row '>
        <h1 className='text-2xl mt-4  pl-[5rem]'>Designed and Developed by Harikaran</h1>
        <h1 className='text-2xl mt-4 '>&copy;CopyRight 2025</h1>
        <div className='flex mt-4 gap-5 justify-center pr-[5rem]'>
          <a href="https://www.linkedin.com/in/harikaran-u-1994a130a?"><FaLinkedin className='text-2xl'/></a>
         <a href="https://github.com/HarikaranUmapathi?tab=repositories"> <FaGithub className='text-2xl'/> </a>
        </div>
      </div>
    </div>
  )
}
