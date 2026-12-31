const skills = [
  {
    category: 'Version Control',
    title: 'Git & GitHub',
    description:
      'Version control keeps projects organized as they grow. I practice tracking changes with commits, branching for features, and sharing work through GitHub.',
    topics: ['Commits', 'Branches', 'Repositories'],
  },
  {
    category: 'Programming',
    title: 'C, C++, Java & Python',
    description:
      'C and C++ strengthen my logic and problem-solving. Java and Python help me practice object-oriented concepts and build small, structured programs.',
    topics: ['Problem solving', 'OOP', 'Core concepts'],
  },
  {
    category: 'Frontend',
    title: 'HTML, CSS & JavaScript',
    description:
      'I combine HTML for structure, CSS for responsive layouts, and JavaScript for interactivity to create clear, engaging web experiences.',
    topics: ['Responsive design', 'Layouts', 'Interactions'],
  },
  {
    category: 'Frontend Library',
    title: 'React',
    description:
      'I build interfaces from reusable components, work with props and state, and practice creating responsive pages that feel smooth to use.',
    topics: ['Components', 'Props & state', 'Reusable UI'],
  },
  {
    category: 'Backend Framework',
    title: 'Express.js',
    description:
      'With Express, I explore routes, middleware, and APIs that connect frontend requests to application logic and data.',
    topics: ['Routes', 'Middleware', 'REST APIs'],
  },
  {
    category: 'Java Backend',
    title: 'Spring Boot',
    description:
      'I’m learning how Spring Boot streamlines Java backend development through auto-configuration and structured application setup, including building REST endpoints.',
    topics: ['Java', 'REST APIs', 'Auto-configuration'],
  },
  {
    category: 'Databases',
    title: 'MySQL & MongoDB',
    description:
      'I practice storing and retrieving data with relational queries and flexible document collections, while learning how to keep application data organized.',
    topics: ['SQL queries', 'Documents', 'Data modeling'],
  },
];

export default function Skills() {
  return (
    <main className="mx-auto mt-16 max-w-7xl px-5 pb-20 sm:px-8">
      <header className="mb-10 text-white sm:mb-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
          My Skills
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Skills &amp; Technologies
        </h1>
      </header>

      <section
        aria-label="Skills and technologies"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
      >
        {skills.map(({ category, title, description, topics }) => (
          <article
            key={title}
            className="group relative flex min-h-80 flex-col overflow-hidden rounded-2xl border-2 border-transparent [background:linear-gradient(rgba(15,23,42,0.8),rgba(15,23,42,0.8))_padding-box,linear-gradient(135deg,#8b5cf6,#d946ef,#22d3ee)_border-box] p-6 text-white shadow-[0_10px_28px_rgba(139,92,246,0.22),0_4px_14px_rgba(217,70,239,0.12)] backdrop-blur-md transition-all duration-300 ease-out hover:shadow-[0_18px_40px_rgba(139,92,246,0.3),0_8px_24px_rgba(34,211,238,0.16)] hover:[transform:perspective(1000px)_rotateY(-4deg)_rotateX(3deg)_translateY(-6px)] motion-reduce:transform-none motion-reduce:transition-none sm:p-7"
          >
            {/* Top Gradient Accent Bar */}
            <div className="mb-7 h-1.5 w-14 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-300 group-hover:w-20" />

            {/* Category Badge */}
            <p className="mb-4 inline-block self-start rounded-full border border-violet-400/40 bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-200">
              {category}
            </p>

            {/* Title */}
            <h2 className="text-2xl font-bold tracking-tight">{title}</h2>

            {/* Description */}
            <p className="mt-4 flex-1 text-sm leading-7 text-slate-300 sm:text-base">
              {description}
            </p>

            {/* Topic Pills */}
            <ul className="mt-6 flex flex-wrap gap-2">
              {topics.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full border border-slate-600/80 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </main>
  );
}
