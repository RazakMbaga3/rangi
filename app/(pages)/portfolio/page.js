import PortfolioContent from '../../components/PortfolioContent';

export const metadata = {
  title: 'Portfolio - Gemini Designz',
  description: 'Explore our creative work and successful projects',
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      <PortfolioContent />
    </div>
  );
}
