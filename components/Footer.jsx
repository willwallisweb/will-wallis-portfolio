export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-neutral-600 dark:text-neutral-400 text-sm">
            © {currentYear} Will Wallis Web
          </div>
          <div className="text-neutral-500 dark:text-neutral-500 text-sm">
            Designed & Built by Will Wallis
          </div>
        </div>
      </div>
    </footer>
  );
}