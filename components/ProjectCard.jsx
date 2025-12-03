export default function ProjectCard({ tag, title, image, description, bullets, link }) {
  return (
    <div className="card-project flex flex-col h-full">
      {/* Image Placeholder */}
      <img
  src={image}
  alt={title}
  className="mb-6 rounded-xl object-cover aspect-[16/9] w-full dark:brightness-90 shadow-sm"
/>


      {/* Tag */}
      <div className="flex justify-start">
        <span className="mb-3 inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-xs md:text-[13px] font-medium text-accent leading-none">
          {tag}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold mb-3 text-neutral-900 dark:text-neutral-50">
        {title}
      </h3>

      {/* Description */}
      <p className="text-neutral-600 dark:text-neutral-400 mb-4 flex-grow leading-relaxed text-sm md:text-[15px]">
        {description}
      </p>

      {/* Bullets */}
      <ul className="list-disc list-inside space-y-1 mb-6 text-sm text-neutral-600 dark:text-neutral-400">
        {bullets.map((bullet, idx) => (
          <li key={idx}>{bullet}</li>
        ))}
      </ul>

      {/* CTA Button */}
      <a
        href={link}
     className="inline-block font-medium text-accent hover:underline transition-colors"
   >
     View case study →
   </a>
    </div>
  );
}
