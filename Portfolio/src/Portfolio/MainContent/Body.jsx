import { useEffect, useState } from "react";
import Working from '../Images/Body-Image.png';

const skills = ["MERN STACK DEVELOPER", "JAVA DEVELOPER"];

export default function Body() {
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSkillIndex((prevIndex) =>
        prevIndex === skills.length - 1 ? 0 : prevIndex + 1
      );
    }, 2000); // 2-second delay

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 pb-12 pt-20 sm:px-8 sm:pt-24 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)] md:gap-8 lg:pt-[10%]">
      <div className="min-w-0 text-center md:text-left">
        <h1 className="pb-6 text-3xl text-white sm:text-4xl">Hi There</h1>
        <h1 className="pb-8 text-3xl text-white sm:pb-[50px] sm:text-4xl">I'm <span className="text-sky-400">HARIKARAN</span></h1>
        <h1 className="mt-4 text-3xl text-white sm:text-4xl">
          {skills[currentSkillIndex]}
        </h1>
      </div>
      <div className="flex justify-center md:justify-end">
        <img src={Working} alt="Developer working at a computer" className="mt-4 h-auto w-full max-w-[300px] object-contain md:mt-0" />
      </div>
    </div>
  );
}
