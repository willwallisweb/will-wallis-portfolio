export default function ContactSection() {
  return (
    <section id="contact" className="section-container pt-16 md:pt-20 pb-24 md:pb-28"
>

      <div className="max-w-2xl mx-auto text-center">
        <h2 className="section-heading">Let's talk</h2>
        
        <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-12 leading-relaxed">
          I'm always interested in junior UX roles, AI product work, AI evaluation opportunities, or tech positions where user insight and structured thinking matter. If my work resonates with you, I'd love to connect.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:willwallisweb@gmail.com"
            className="btn-primary"
          >
            Email me
          </a>
          <a
            href="https://www.linkedin.com/in/will-wallis-web"
            className="btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}