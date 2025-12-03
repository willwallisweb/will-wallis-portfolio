import ProjectCard from './ProjectCard';

export default function ProjectsSection() {
  const projects = [
  {
    tag: 'AI Evaluation',
    title: 'Evaluating AI systems for clarity, trust & usefulness',
    image: '/ai-placeholder-image.webp',
    description:
      'Freelance AI Evaluation & Quality Contributor assessing model outputs at scale. I reviewed responses for accuracy, clarity, compliance, reasoning quality, and alignment with real user intent—then used those insights to improve prompts, guidelines, and system behaviour.',
    bullets: [
      'Interpreting ambiguous instructions and user context',
      'Distinguishing between superficially good and genuinely robust reasoning',
      'Understanding trust, safety, and UX expectations in AI interactions',
    ],
    link: '/projects/ai-evaluation',
  },
  {
    tag: 'UX Research / Design',
    title: 'Silencio1 – Speculative AI wearable for private voice interaction',
    image: '/ai-placeholder-image.webp',
    description:
      'Research-led final year thesis exploring how people might interact with AI in public without sacrificing privacy or increasing screen time. I combined surveys, interviews, and forum analysis to understand attitudes towards voice assistants, privacy, and digital wellbeing.',
    bullets: [
      'Qualitative research synthesis and thematic analysis',
      'Persona creation, journey mapping, and scenario ideation',
      'Speculative design framing and early concept / prototype development',
    ],
    link: '/projects/silencio1'
  },
  {
    tag: 'Automation / Systems Thinking',
    title: 'Automating client booking workflows with n8n',
    image: '/ai-placeholder-image.webp',
    description:
      'Designed an automation concept that connects form submissions (Google Forms / Typeform) directly to calendar events (Google Calendar). The workflow structures form data, creates events with rich descriptions, and sends confirmation emails—removing manual data entry and reducing context loss.',
    bullets: [
      'Mapping manual processes into reliable automated workflows',
      'Defining triggers, actions, and data transformation logic',
      'Thinking through edge cases, error handling, and user feedback loops',
    ],
    link: '/projects/n8n-automation'
  },
];


  return (
    <section
      id="projects"
      className="section-container pt-16 md:pt-24 pb-20 md:pb-28"
    >
      <h2 className="section-heading">Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <ProjectCard
            key={idx}
            tag={project.tag}
            title={project.title}
            image={project.image}
            description={project.description}
            bullets={project.bullets}
            link = {project.link}
          />
        ))}
      </div>
    </section>
);

}