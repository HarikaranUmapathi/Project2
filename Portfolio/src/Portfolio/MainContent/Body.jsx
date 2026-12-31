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
    <div className="grid w-full grid-cols-1 items-center gap-8 px-4 pt-[10%] md:grid-cols-[minmax(0,1fr)_300px] md:gap-8 md:pl-[13%] md:pr-[8%]">
      <div className="min-w-0">
        <h1 className="pb-8 text-4xl text-white">Hi There</h1>
        <h1 className="pb-[50px] text-4xl text-white">I'm <span className="text-sky-400">HARIKARAN</span></h1>
        <h1 className="mt-4 text-4xl text-white">
          {skills[currentSkillIndex]}
        </h1>
      </div>
      <div className="flex justify-center md:justify-end">
        <img src={Working} alt="Developer working at a computer" className="mt-8 h-[200px] w-[300px] object-contain md:mt-[100px]" />
      </div>
    </div>
  );
}
