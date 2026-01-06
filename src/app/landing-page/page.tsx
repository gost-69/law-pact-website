import type { Metadata } from 'next';
import { LanguageProvider } from '@/contexts/LanguageContext';
import LandingPageInteractive from './components/LandingPageInteractive';

export const metadata: Metadata = {
  title: 'Law Pact - Leading Saudi Female Legal Office | Premium Legal Services',
  description: 'Professional legal services in Saudi Arabia with complete confidentiality, transparent fees, and cultural sensitivity. Specialized in commercial law, family law, real estate, employment disputes, debt collection, and contracts.',
};

export default function LandingPage() {
  return (
    <LanguageProvider>
      <LandingPageInteractive />
    </LanguageProvider>
  );
}