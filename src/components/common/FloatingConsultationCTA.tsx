'use client';


import Icon from '@/components/ui/AppIcon';
import { useLanguage } from '@/contexts/LanguageContext';

const FloatingConsultationCTA = () => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/966508003505', '_blank');
  };

  const content = {
    ar: {
      label: 'استشارة سريعة'
    },
    en: {
      label: 'Quick Consultation'
    }
  };

  const t = content?.[language];

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 left-6 z-40 px-6 py-3 bg-success text-success-foreground font-inter font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="relative">
        <Icon name="ChatBubbleLeftRightIcon" size={24} variant="solid" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full animate-pulse" />
      </div>
      <span>{t?.label}</span>
    </button>
  );
};

export default FloatingConsultationCTA;