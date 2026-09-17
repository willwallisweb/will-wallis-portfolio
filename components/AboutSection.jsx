import AboutScrollVisual from './AboutScrollVisual';

export default function AboutSection() {
  const interests = [
    'AI, UX, and Human–AI Interaction',
    'User Research and Synthesis',
    'Product Discovery and Strategy',
    'Operations and Automation',
    'Privacy, Trust, and Emerging Tech',
    'Video and Graphic Media Creation',
  ];

  return (
    <section id="about" className="section-container">
      <h2 className="section-heading">About</h2>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <div className="max-w-3xl space-y-6 mb-12 text-justify leading-relaxed">
            <p>
              <strong>I have a background in Digital Media Design with a strong focus on Human–Computer Interaction and user-centred design. </strong>
              My background trained me to think critically about how people actually use technology;
              what they expect, where they get stuck, and how systems can earn (or lose) their trust.
              Whether I’m designing interfaces, evaluating AI behaviour, or improving workflows,
              I always start with the same questions:
              <em> Who is this for, and what problem are we solving for them?</em>
            </p>

            <p className="mt-6">
              Over the past year, I’ve worked as an <strong>AI Evaluation & Quality Contributor</strong>,
              analysing AI outputs at scale. I’ve assessed clarity, reasoning quality, factual grounding,
              safety, and alignment with real user intent. I’ve designed edge-case prompts to expose model
              weaknesses, compared system behaviours, and built a strong instinct for what makes AI interactions
              feel reliable, helpful, and human-centred.
              It’s part research, part critical thinking, and part product sense, all skills I love using.
            </p>

            <p className="mt-6">
              My final-year thesis explored <strong>trust and privacy in AI-enabled mobile devices</strong>,
              leading to a speculative concept called <strong>Silencio1</strong>, a wearable that enables
              private AI interaction in public spaces. This project involved surveys, interviews,
              and deep qualitative research. It taught me not just how to gather insights,
              but how to interpret them and turn them into meaningful design decisions.
            </p>

            <p className="mt-6">
              Across everything I do, I’m drawn to roles where <strong>people, product thinking, and AI meet</strong>,
              whether that’s in UX, AI evaluation, product, operations, or emerging tech more broadly. I’m motivated by
              understanding how users think and building systems that work <em>with</em> them, not against them. I'm
              currently working professionally while continuing to build in this space, with the aim of moving further
              into it over time.
            </p>

            <p className="mt-6">
              Alongside that, I also create <strong>video and graphic content</strong>, from music visuals and
              visualisers to branded promo and event work. You can see examples of that on my{' '}
              <a href="/media" className="text-accent font-medium hover:underline">Media page</a>.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50 uppercase tracking-wide mb-4">What I enjoy working on</h3>
            <div className="flex flex-wrap gap-3">
              {interests.map((interest, idx) => (
                <span
                  key={idx}
                  className="inline-block rounded-full bg-neutral-100 px-4 py-2 text-sm text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>

        <AboutScrollVisual />
      </div>
    </section>
  );
}
