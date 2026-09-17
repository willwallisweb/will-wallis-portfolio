import './globals.css';

export const metadata = {
  title: 'Will Wallis, UX Designer & AI Evaluator',
  description: 'Portfolio of Will Wallis, working across AI UX, product thinking, and media creation from London.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head />
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
