import NavBar from '@/components/NavBar';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import MediaSection from '@/components/MediaSection';
import Footer from '@/components/Footer';
import BackToTopButton from '@/components/BackToTopButton';

export const metadata = {
  title: 'Media — Will Wallis',
  description: 'Video and graphic work by Will Wallis.',
};

export default function MediaPage() {
  return (
    <main id="main-content" className="pt-16">
      <ScrollProgressBar />
      <NavBar />
      <MediaSection />
      <Footer />
      <BackToTopButton />
    </main>
  );
}
