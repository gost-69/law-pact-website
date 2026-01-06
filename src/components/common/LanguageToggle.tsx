'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import Icon from '@/components/ui/AppIcon';

interface LanguageToggleProps {
  className?: string;
}

const LanguageToggle = ({ className = '' }: LanguageToggleProps) => {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    const newLanguage = language === 'ar' ? 'en' : 'ar';
    setLanguage(newLanguage);
    document.documentElement.setAttribute('dir', newLanguage === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', newLanguage);
  };

  return (
    <button
      onClick={toggleLanguage}
      className={`fixed top-24 z-language-toggle bg-accent text-accent-foreground px-4 py-2 rounded-lg shadow-cta hover:shadow-lg transition-all duration-200 hover:scale-105 flex items-center gap-2 font-inter font-semibold ${
        language === 'ar' ? 'left-4 lg:left-10' : 'right-4 lg:right-10'
      } ${className}`}
      aria-label={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
    >
      <Icon name="LanguageIcon" size={20} variant="outline" />
      <span className="text-sm">{language === 'ar' ? 'EN' : 'عربي'}</span>
    </button>
  );
};

export default LanguageToggle;