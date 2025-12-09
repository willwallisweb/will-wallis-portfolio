import NavBar from '@/components/NavBar';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import CaseStudyLayout from '@/components/CaseStudyLayout';
import Footer from '@/components/Footer';
import BackToTopButton from '@/components/BackToTopButton';

export const metadata = {
  title: 'n8n Automation Case Study — Will Wallis',
  description: 'Designing automated workflows to eliminate manual data entry and centralize client context',
};

export default function N8NAutomationCase() {
  return (
    <main>
      <ScrollProgressBar />
      <NavBar />

      <CaseStudyLayout
        title="Automating client booking workflows with n8n"
        subtitle="Designing a workflow to connect form submissions directly to calendar events, eliminating manual data entry"
        role="Workflow Designer, Systems Thinker"
        timeframe="Personal Project"
        tools="n8n, Google Forms, Google Calendar, automation logic"
        highlights={[
          { label: 'Focus', value: 'Operational UX' },
          { label: 'Result', value: 'Zero manual data entry' },
          { label: 'Deliverable', value: 'n8n blueprint' },
        ]}
      >
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Project Snapshot</h2>
          <div className="stat-grid">
            <div className="stat-card">
              <p className="text-3xl font-semibold">4 tools</p>
              <p className="text-sm">Google Forms → Webhook → n8n → Google Calendar.</p>
            </div>
            <div className="stat-card">
              <p className="text-3xl font-semibold">End-to-end</p>
              <p className="text-sm">Covers handoff from client intake to confirmation emails.</p>
            </div>
            <div className="stat-card">
              <p className="text-3xl font-semibold">Edge cases</p>
              <p className="text-sm">Reschedules, missing info, and conflicting time slots.</p>
            </div>
          </div>
          <div className="callout">
            <p className="font-semibold text-lg mb-2">Design intent</p>
            <p>
              Automations are UX, too. My goal was to make the "invisible" workflow feel just as
              intentional as any front-stage interface.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Context & Problem</h2>
          <p>
            Coaches and consultants collect rich context via intake forms, yet they still copy/paste
            the same data into calendar events and follow-up emails. That repetitive work delays
            replies, introduces errors, and buries important insights inside inboxes.
          </p>
          <p>
            I mapped the manual workflow (form submission → inbox → calendar → email) and identified
            where automation could remove toil while preserving human touchpoints.
          </p>
          <ul>
            <li>Manual data entry = inconsistent event titles and missing notes</li>
            <li>Schedule conflicts surface late because calendars are checked last</li>
            <li>Confirmation emails lack personalization without the original context handy</li>
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Service Blueprint</h2>
          <p>
            Before touching n8n, I created a lightweight blueprint aligning front-stage and
            backstage steps. That artifact ensured every automated action supported a visible UX
            outcome (faster confirmations, richer prep notes, clearer next steps).
          </p>
          <div className="timeline">
            <div className="timeline-step">
              <h3 className="text-2xl font-semibold mb-2">1. Intake trigger</h3>
              <p>
                Google Form submission hits a webhook. I validate mandatory fields and normalize
                dates/time zones immediately to avoid corrupt data downstream.
              </p>
            </div>
            <div className="timeline-step">
              <h3 className="text-2xl font-semibold mb-2">2. Context packaging</h3>
              <p>
                Parsed fields are grouped into a structured payload (client bio, goals, logistics)
                so later steps can reference them without brittle string manipulation.
              </p>
            </div>
            <div className="timeline-step">
              <h3 className="text-2xl font-semibold mb-2">3. Calendar orchestration</h3>
              <p>
                I call Google Calendar, check conflicts, and generate descriptive event titles plus
                bullet-point agendas pulled directly from the form responses.
              </p>
            </div>
            <div className="timeline-step">
              <h3 className="text-2xl font-semibold mb-2">4. Human-friendly confirmation</h3>
              <p>
                Finally, n8n builds an email that reads conversationally, summarizes key details, and
                links to reschedule flows—all without manual editing.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Automation Logic</h2>
          <ul>
            <li>
              <strong>Trigger:</strong> Webhook waiting for new form submissions or Typeform
              responses.
            </li>
            <li>
              <strong>Data Parsing:</strong> Transform raw payloads, handle optional fields, and map
              values into standardized labels used in downstream steps.
            </li>
            <li>
              <strong>Calendar Event Creation:</strong> Generate titles like "Strategy Session —
              {'{client}'}" and include structured agendas inside the description.
            </li>
            <li>
              <strong>Confirmation Email:</strong> Send a templated but personalized note via Gmail
              API with next steps, prep materials, and reschedule links.
            </li>
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">UX Considerations</h2>
          <div className="stat-grid">
            <div className="stat-card">
              <p className="text-lg font-semibold">Error states</p>
              <p className="text-sm">
                Clear notifications route back to the form owner with actionable guidance if data is
                missing or dates conflict.
              </p>
            </div>
            <div className="stat-card">
              <p className="text-lg font-semibold">Context richness</p>
              <p className="text-sm">
                Event descriptions include goals, links, and pronouns so the coach can prep faster.
              </p>
            </div>
            <div className="stat-card">
              <p className="text-lg font-semibold">Human tone</p>
              <p className="text-sm">
                Confirmation emails feel conversational and reinforce next steps to build trust.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Outcomes & Learnings</h2>
          <ul>
            <li>Automation should centralize context, not just move data around faster.</li>
            <li>Edge cases (reschedules, deletions, missing info) need happy-path parity.</li>
            <li>
              Every automated touchpoint—event titles, emails, error alerts—is a UX surface that
              deserves intentional language.
            </li>
            <li>
              Documenting flows visually (blueprints, node diagrams) makes it easier for others to
              maintain or extend the system later.
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Reflection</h2>
          <p>
            This concept reinforced my love for systems thinking: identify friction, map the service
            end-to-end, and ensure the backstage work supports a great front-stage experience. The
            same mindset translates to AI workflows, knowledge ops, and product design.
          </p>
          <p>
            If I continued this project, I would add analytics on response times, surface booking
            trends, and design a mini dashboard so service providers can trust the automation at a
            glance.
          </p>
        </section>
      </CaseStudyLayout>

      <Footer />
      <BackToTopButton />
    </main>
  );
}
