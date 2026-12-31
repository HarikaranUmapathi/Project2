import resume1 from "../Images/Resume1.pdf";


function Resume(){
    return(
        <div className="flex justify-center items-center h-screen">
           <a
             href={resume1}
             download="Harikaran-Resume.pdf"
             className="inline-flex items-center justify-center rounded-lg border-2 border-violet-400 bg-violet-600 px-8 py-4 text-lg font-semibold text-white shadow-[0_6px_0_#4c1d95,0_10px_16px_rgba(0,0,0,0.25)] transition-all duration-150 ease-out hover:-translate-y-1 hover:bg-violet-500 hover:shadow-[0_8px_0_#4c1d95,0_12px_18px_rgba(0,0,0,0.25)] active:translate-y-1 active:shadow-[0_2px_0_#4c1d95,0_4px_8px_rgba(0,0,0,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
           >
             Download Resume
           </a>
            
        </div>
    )
}

export default Resume;

