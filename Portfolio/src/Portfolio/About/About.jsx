import { FaReact } from 'react-icons/fa';
import { BiLogoMongodb } from 'react-icons/bi';
import { FaJava } from 'react-icons/fa';
import CLang from '../Images/CLanguage.png';
import ProfileImage from '../Images/profile.jpeg';
import SlackLogo from '../Images/slack.png';
import JiraLogo from '../Images/jira.png';
import { SiHibernate, SiMysql, SiPostman, SiSpringboot } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { FaGithub } from 'react-icons/fa';

const cardClassName = 'group flex min-h-36 flex-col items-center justify-center gap-3 rounded-2xl border-2 border-transparent [background:linear-gradient(rgba(15,23,42,0.8),rgba(15,23,42,0.8))_padding-box,linear-gradient(135deg,#8b5cf6,#d946ef,#22d3ee)_border-box] p-5 text-white shadow-[0_10px_28px_rgba(139,92,246,0.22),0_4px_14px_rgba(217,70,239,0.12)] transition-all duration-300 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-[0_18px_40px_rgba(139,92,246,0.3),0_8px_24px_rgba(34,211,238,0.16)] motion-reduce:transition-none';
const iconClassName = 'text-6xl text-violet-300 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 motion-reduce:transition-none';

export default function Abouts() {
  return (
    <div>
      <section className='mx-auto grid max-w-7xl items-center gap-10 px-5 pt-24 sm:px-8 sm:pt-28 md:grid-cols-[minmax(0,1fr)_20rem] md:gap-14'>
        <div className='min-w-0 text-white'>
          <p className='mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-300'>A little about me</p>
          <h1 className='mb-6 text-3xl font-bold tracking-tight text-white sm:text-4xl'>Know Who I Am</h1>
          <div className='max-w-3xl space-y-4 text-base leading-8 text-slate-200 sm:text-lg'>
            <p>
              Hi everyone, I’m <span className='font-semibold text-sky-400'>Harikaran</span>, from Nadapai in Tamil Nadu.
            </p>
            <p>
              I completed my <span className='font-semibold text-sky-400'>B.E. in Computer Science and Engineering</span> in <span className='font-semibold text-sky-400'> 2022-2026</span> at <span className='font-semibold text-sky-400'>C. Abdul Hakeem College of Engineering and Technology</span> in <span className='font-semibold text-sky-400'>Melvisharam</span>.
            </p>
            <p>
              I completed my <span className='font-semibold text-sky-400'> 12th grade </span> in  <span className='font-semibold text-sky-400'>2021–2022 </span>at  <span className='font-semibold text-sky-400'>Vedavalli Vidyalaya Senior Secondary School </span> in  <span className='font-semibold text-sky-400'>Walajapet</span>.
            </p>

            <p>
              I completed my  <span className='font-semibold text-sky-400'>10th grade </span>in  <span className='font-semibold text-sky-400'>2019–2020 </span>at  <span className='font-semibold text-sky-400'>Queen Mary’s Higher Secondary School</span> in  <span className='font-semibold text-sky-400'>Katrambakkam.</span>
            </p>
          </div>
        </div>
        <div className='relative order-first mx-auto aspect-square w-64 sm:w-80 md:order-none md:w-full'>
          <div
            aria-hidden='true'
            className='absolute inset-0 z-0 animate-[spin_10s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#ec4899,#22d3ee,#8b5cf6)] shadow-[0_0_35px_rgba(139,92,246,0.5)] motion-reduce:animate-none'
          />
          <div className='absolute inset-[6px] z-10 overflow-hidden rounded-full border-[5px] border-[#242632] shadow-[0_18px_40px_rgba(0,0,0,0.4)] transition-transform duration-500 hover:[transform:perspective(900px)_rotateY(-8deg)_rotateX(4deg)_scale(1.03)] motion-reduce:transition-none'>
            <img
              src={ProfileImage}
              alt='Illustration of a young person'
              className='h-full w-full rounded-full object-cover object-[center_35%]'
            />
          </div>
        </div>
      </section>
      <div className='mx-auto mb-7 mt-16 max-w-6xl px-4 text-white sm:mt-20'>
        <h1 className='pb-8 text-center text-4xl text-white'>Professional Skillset</h1>
        <div className='grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4'>
          <div className={cardClassName}><FaReact className={iconClassName} /><span>React</span></div>
          <div className={cardClassName}><BiLogoMongodb className={iconClassName} /><span>MongoDB</span></div>
          <div className={cardClassName}><FaJava className={iconClassName} /><span>Java</span></div>
          <div className={cardClassName}><img src={CLang} alt='C and C++' className='h-16 w-16 object-contain transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 motion-reduce:transition-none' /><span>C / C++</span></div>
          <div className={cardClassName}><SiMysql className={iconClassName} /><span>MySQL</span></div>
          <div className={cardClassName}><SiSpringboot className={iconClassName} /><span>Spring Boot</span></div>
          <div className={cardClassName}><SiHibernate className={iconClassName} /><span>Hibernate</span></div>
        </div>
      </div>
        
      <h1 className='mt-16 text-center text-4xl text-white'>Tools | Use</h1>
      <div className='mx-auto mt-8 mb-12 grid max-w-6xl grid-cols-2 gap-5 px-4 sm:grid-cols-3 lg:grid-cols-5'>
        <div className={cardClassName}><SiPostman className={iconClassName} /><span>Postman</span></div>
        <div className={cardClassName}><VscVscode className={iconClassName} /><span>VS Code</span></div>
        <div className={cardClassName}><FaGithub className={iconClassName} /><span>GitHub</span></div>
        <div className={cardClassName}><img src={SlackLogo} alt='Slack' className='h-16 w-16 rounded-lg object-contain transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 motion-reduce:transition-none' /><span>Slack</span></div>
        <div className={cardClassName}><img src={JiraLogo} alt='Jira' className='h-16 w-16 rounded-lg object-contain transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 motion-reduce:transition-none' /><span>Jira</span></div>
      </div>
    </div>
  )
}
