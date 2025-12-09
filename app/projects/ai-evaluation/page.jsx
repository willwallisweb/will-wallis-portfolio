import NavBar from '@/components/NavBar';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import CaseStudyLayout from '@/components/CaseStudyLayout';
import Footer from '@/components/Footer';
import BackToTopButton from '@/components/BackToTopButton';

export const metadata = {
  title: 'AI Evaluation Case Study — Will Wallis',
  description: 'How I evaluated AI systems for clarity, trust, and usefulness',
};

export default function AIEvaluationCase() {
  return (
    <main>
      <ScrollProgressBar />
      <NavBar />

      <CaseStudyLayout
        title="Evaluating AI systems for clarity, trust & usefulness"
        subtitle="Assessing model outputs at scale to improve reasoning quality, alignment, and user trust"
        role="AI Evaluation & Quality Contributor"
        timeframe="2024 – Present"
        tools="Proprietary evaluation platform, structured feedback frameworks"
        highlights={[
          { label: 'Focus', value: 'Reasoning Quality & Trust' },
          { label: 'Scope', value: '1K+ responses/month' },
          { label: 'Impact', value: 'Training data for safer AI' },
        ]}
      >
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Project Snapshot</h2>
          <div className="stat-grid">
            <div className="stat-card">
              <p className="text-3xl font-semibold">5+ teams</p>
              <p className="text-sm">Partnered across model training, UX research, and quality.</p>
            </div>
            <div className="stat-card">
              <p className="text-3xl font-semibold">Edge-case focus</p>
              <p className="text-sm">Crafted ambiguous prompts to stress-test reasoning.</p>
            </div>
            <div className="stat-card">
              <p className="text-3xl font-semibold">Feedback loops</p>
              <p className="text-sm">Structured scoring + narrative rationale for every verdict.</p>
            </div>
          </div>
          <div className="callout">
            <p className="font-semibold text-lg mb-2">Why it matters</p>
            <p>
              Evaluation is the UX lab for AI—my work ensures models feel transparent, safe, and
              genuinely useful before they reach real people.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Context & Problem</h2>
          <p>
            Language models are trained on vast amounts of data, but understanding what makes a
            response truly useful—versus superficially plausible—requires human judgment. Models can
            generate text that sounds confident but is factually incorrect, helpful-sounding but
            misaligned with the request, or technically correct yet hard to act on.
          </p>
          <p>
            The challenge is evaluating responses not just for correctness, but for clarity,
            reasoning transparency, safety, and genuine helpfulness. This demands a UX mindset:
            interpreting user intent, predicting edge cases, and articulating why a response succeeds
            or fails along multiple dimensions.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">My Role</h2>
          <p>
            I operate as a human-in-the-loop evaluator, blending UX research rigor with technical
            curiosity. Day to day, that includes:
          </p>
          <ul>
            <li>Interpreting complex prompts and latent requirements before models respond</li>
            <li>Scoring and annotating outputs for accuracy, reasoning clarity, tone, and safety</li>
            <li>Comparing multiple responses to articulate trade-offs and recommend a winner</li>
            <li>Designing adversarial prompts that expose brittle reasoning or lack of guardrails</li>
            <li>Translating observations into structured rubric updates and product feedback</li>
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Process</h2>
          <div className="timeline">
            <div className="timeline-step">
              <h3 className="text-2xl font-semibold mb-2">Decode intent</h3>
              <p>
                Many prompts are intentionally ambiguous. I highlight implicit needs, risks, and
                success criteria before judging the response so my scoring reflects real-world users.
              </p>
            </div>
            <div className="timeline-step">
              <h3 className="text-2xl font-semibold mb-2">Stress-test reasoning</h3>
              <p>
                I look for evidence of structured reasoning—step-by-step logic, sourcing, and
                acknowledgement of uncertainty—rather than surface-level confidence.
              </p>
            </div>
            <div className="timeline-step">
              <h3 className="text-2xl font-semibold mb-2">Evaluate trust & safety</h3>
              <p>
                I flag advice that could mislead, escalate harm, or overstep policy boundaries, then
                document mitigation ideas for model trainers.
              </p>
            </div>
            <div className="timeline-step">
              <h3 className="text-2xl font-semibold mb-2">Close the loop</h3>
              <p>
                Detailed rationales feed back into product and research teams so guidelines,
                heuristics, and future model checkpoints reflect human expectations.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Outcomes & Learnings</h2>
          <ul>
            <li>
              Trustworthy AI is about transparency, not just accuracy—models must show their work to
              earn confidence.
            </li>
            <li>
              Edge cases reveal weaknesses faster than happy paths, so adversarial thinking is now
              core to my UX practice.
            </li>
            <li>
              Writing great feedback is a design exercise: I distill messy intuition into structured,
              reusable heuristics teams can ship.
            </li>
            <li>
              Balancing throughput with depth is a craft—pattern spotting without losing nuance is
              what makes this work impactful.
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Reflection</h2>
          <p>
            This role has given me a front-row seat to how AI systems are shaped by human feedback.
            It has reinforced my ability to think like both a user and a system designer—anticipating
            where things go wrong, understanding what “good” really means, and translating
            observations into actionable guidance.
          </p>
          <p>
            Ultimately, great AI UX is about informed trust. I bring that lens to every project,
            whether I am evaluating models, designing workflows, or exploring speculative concepts.
          </p>
        </section>
      </CaseStudyLayout>

      <Footer />
      <BackToTopButton />
    </main>
  );
}
