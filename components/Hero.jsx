'use client';

export default function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-24 md:pt-28 pb-16 md:pb-20">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <div className="text-sm font-semibold text-accent mb-4 uppercase tracking-wide">
              UX, AI & Emerging Tech
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Designing at the intersection of people, technology, and what's next.
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8 max-w-lg">
              I'm a working professional based in London with a background in Digital Media Design, focused on UX, AI evaluation, and product and operations thinking, with a continued interest in emerging technology. Alongside that, I create video and graphic content, from music visuals to branded promo work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="btn-primary"
              >
                View my work
              </button>
              <a
                href="/Will_Wallis_CV.pdf"
                className="btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="flex justify-center md:justify-end">
            <img
              src="/will-image.jpg"
              alt="Photo of Will Wallis"
              width={400}
              height={500}
              className="w-full max-w-sm rounded-2xl object-cover shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
