import './globals.css';

export const metadata = {
  title: 'Will Wallis — UX Designer & AI Evaluator',
  description: 'Portfolio of Will Wallis, a Digital Media Design graduate exploring AI UX, user research, and product thinking from London.',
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
