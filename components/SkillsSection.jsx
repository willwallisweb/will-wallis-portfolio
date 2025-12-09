export default function SkillsSection() {
const skillGroups = [
  {
    title: 'Research & Insight',
    skills: [
      'Planning and running user interviews & surveys',
      'Spotting behavioural patterns and usability issues',
      'Turning raw notes into themes, personas, and journeys',
      'Evaluating how people actually use and feel about AI',
    ],
  },
  {
    title: 'AI & Product Thinking',
    skills: [
      'Judging clarity, reasoning, and usefulness of AI responses',
      'Considering trust, privacy, and safety in AI-powered flows',
      'Translating findings into product decisions and test ideas',
    ],
  },
  {
    title: 'Technical & Tools',
    skills: [
      'Figma for flows, wireframes, and quick concepts',
      'n8n and no-/low-code automation for workflows',
      'HTML / CSS / Javascript',
      'IT support mindset: debugging, troubleshooting, setup',
    ],
  },
];



  return (
    <section id="skills" className="section-container">
      <h2 className="section-heading">Skills</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skillGroups.map((group, idx) => (
          <div
            key={idx}
            className="skill-card group rounded-2xl bg-gradient-to-br from-white via-white to-neutral-50/80 p-8 shadow-soft ring-1 ring-black/5 backdrop-blur-md transition-shadow duration-300 hover:shadow-card dark:from-white/10 dark:via-white/5 dark:to-transparent dark:ring-white/10"
          >
            <h3 className="font-bold text-neutral-900 dark:text-neutral-50 mb-6 text-lg">
              {group.title}
            </h3>
            <div className="space-y-3">
              {group.skills.map((skill, sidx) => (
                <div
                  key={sidx}
                  className="skill-item flex items-start gap-3 opacity-70 text-neutral-700 transition duration-500 ease-out group-hover:translate-x-1 group-hover:opacity-100 dark:text-neutral-300"
                  style={{ transitionDelay: `${sidx * 120}ms` }}
                >
                  <span className="text-accent font-bold mt-0.5">→</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
