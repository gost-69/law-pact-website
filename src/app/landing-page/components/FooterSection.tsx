'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import AppImage from '@/components/ui/AppImage';

const FooterSection = () => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const content = {
    ar: {
      copyrightArabic: 'جميع الحقوق محفوظة لـ لو باكت للمحاماة والاستشارات القانونية.',
      copyrightEnglish: '© Law Pact for Law and Legal Consultations. All rights reserved.',
    },
    en: {
      copyrightArabic: 'All rights reserved to Law Pact for Law and Legal Consultations.',
      copyrightEnglish: '© Law Pact for Law and Legal Consultations. All rights reserved.',
    },
  };

  const t = content?.[language];

  return (
    <footer
      className="bg-primary border-t border-accent/30 py-12"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-4 lg:px-10">
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <div className="w-32 h-auto">
            <AppImage
              src="/assets/images/Screenshot_2025-11-24_at_12.54.02_AM-1763957882626.png"
              alt="Law Pact Logo"
              className="w-full h-auto object-contain"
            />
          </div>

          {/* Copyright Text */}
          <div className="text-center space-y-2">
            <p className="font-inter text-base text-primary-foreground">
              {t?.copyrightArabic}
            </p>
            <p className="font-inter text-sm text-primary-foreground/80">
              {t?.copyrightEnglish}
            </p>
          </div>

          {/* Year */}
          <p className="font-inter text-sm text-primary-foreground/60">
            2025
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;