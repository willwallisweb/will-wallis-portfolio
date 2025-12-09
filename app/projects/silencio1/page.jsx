import NavBar from '@/components/NavBar';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import CaseStudyLayout from '@/components/CaseStudyLayout';
import Footer from '@/components/Footer';
import BackToTopButton from '@/components/BackToTopButton';

export const metadata = {
  title: 'Silencio1 Case Study — Will Wallis',
  description: 'A speculative AI wearable exploring private voice interaction in public spaces',
};

export default function Silencio1Case() {
  return (
    <main>
      <ScrollProgressBar />
      <NavBar />

      <CaseStudyLayout
        title="Silencio1 – Speculative AI wearable for private voice interaction"
        subtitle="A research-led exploration of how people might interact with AI in public without sacrificing privacy or overusing screens"
        role="Researcher, Designer, Concept Developer"
        timeframe="Final Year Thesis Project"
        tools="Surveys, interviews, Figma, speculative design frameworks"
        highlights={[
          { label: 'Focus', value: 'Speculative UX' },
          { label: 'Theme', value: 'Trust & Privacy' },
          { label: 'Outcome', value: 'Concept narrative' },
        ]}
      >
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Project Snapshot</h2>
          <div className="stat-grid">
            <div className="stat-card">
              <p className="text-lg font-semibold">Research</p>
              <p className="text-sm">
                Surveys, interviews, and forum analysis to understand how people use AI in public.
              </p>
            </div>
            <div className="stat-card">
              <p className="text-lg font-semibold">Synthesis</p>
              <p className="text-sm">
                Personas + adoption matrix mapping privacy comfort against tech enthusiasm.
              </p>
            </div>
            <div className="stat-card">
              <p className="text-lg font-semibold">Concept</p>
              <p className="text-sm">
                Wearable "voice bubble" paired with an e-ink companion for discreet feedback.
              </p>
            </div>
          </div>
          <div className="callout">
            <p className="font-semibold text-lg mb-2">Provocation</p>
            <p>
              How might AI support people in public without forcing them to shout commands or stare
              at glowing screens all day?
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Context & Problem</h2>
          <p>
            Voice assistants thrive at home yet feel awkward in public. People worry about being
            overheard, judged, or constantly monitored. At the same time, they crave ways to reduce
            screen dependency. That tension—privacy versus convenience—became the core design brief.
          </p>
          <ul>
            <li>Privacy-conscious users mute microphones in public spaces.</li>
            <li>Screen-weary commuters want ambient computing without notification overload.</li>
            <li>Always-on wearables raise questions about consent, trust, and etiquette.</li>
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Research & Insights</h2>
          <div className="timeline">
            <div className="timeline-step">
              <h3 className="text-2xl font-semibold mb-2">Discovery</h3>
              <p>
                Surveys and interviews surfaced demand for a "whisper mode"—people wanted assistance
                without broadcasting their requests to strangers.
              </p>
            </div>
            <div className="timeline-step">
              <h3 className="text-2xl font-semibold mb-2">Forum listening</h3>
              <p>
                Privacy communities voiced distrust of invisible listening. I translated that into
                visible states and tactile feedback indicating when the wearable is active.
              </p>
            </div>
            <div className="timeline-step">
              <h3 className="text-2xl font-semibold mb-2">Persona framing</h3>
              <p>
                Three personas—privacy skeptic, convenience seeker, digital minimalist—helped stress
                test how each feature balanced trust versus utility.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Concept Development</h2>
          <p>
            Silencio1 pairs a directional audio wearable with an e-ink card. The wearable generates
            a localized sound field so users can whisper commands and hear discrete responses. The
            e-ink surface displays calm cues—timers, summaries, confirmations—without triggering
            screen fatigue or attention debt.
          </p>
          <div className="stat-grid">
            <div className="stat-card">
              <p className="text-lg font-semibold">Voice bubble</p>
              <p className="text-sm">
                Directional speakers + bone conduction isolate sound to the wearer.
              </p>
            </div>
            <div className="stat-card">
              <p className="text-lg font-semibold">Privacy cues</p>
              <p className="text-sm">
                Light halo and haptics show when the microphone or AI is active.
              </p>
            </div>
            <div className="stat-card">
              <p className="text-lg font-semibold">Screen alternative</p>
              <p className="text-sm">
                E-ink companion offers transcripts, navigation arrows, or reminders without
                distracting animations.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Critical Design Framing</h2>
          <p>
            The thesis positioned Silencio1 as a provocation, not just a product concept. Using
            speculative design frameworks, I questioned whether frictionless AI is desirable and how
            public norms might shift if silent conversations with machines become commonplace.
          </p>
          <ul>
            <li>Explored technological determinism versus social constructivism lenses.</li>
            <li>
              Mapped second-order effects: Does private AI reduce social interaction or protect it?
            </li>
            <li>Outlined policy prompts about consent, recording, and equitable access.</li>
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Outcomes & Learnings</h2>
          <ul>
            <li>Speculative design can surface latent anxieties earlier than usability tests.</li>
            <li>Balancing privacy and convenience requires tangible cues users can trust.</li>
            <li>Designing for public space demands cultural sensitivity, not just feature lists.</li>
            <li>Combining qualitative research with critical theory strengthens storytelling.</li>
          </ul>
          <div className="callout mt-10">
            <p className="font-semibold text-lg mb-2">Key takeaway</p>
            <p>
              Asking "should we" is as important as "can we." The concept helped stakeholders
              interrogate assumptions about ambient AI before committing to a roadmap.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Reflection</h2>
          <p>
            Silencio1 taught me to use research and storytelling to challenge default narratives
            about technology. That lens now informs my AI evaluation work, where I probe not only
            whether we can automate an interaction, but how it reshapes trust, etiquette, and human
            connection.
          </p>
        </section>
      </CaseStudyLayout>

      <Footer />
      <BackToTopButton />
    </main>
  );
}
