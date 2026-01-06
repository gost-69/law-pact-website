'use client';

import { useLanguage } from '@/contexts/LanguageContext';

const AboutSection = () => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const content = {
    ar: {
      title: 'من نحن',
      description: 'مكتب لو باكت للمحاماة والاستشارات القانونية يقدم خدمات قانونية متخصصة في مختلف المجالات القضائية. نحرص على تقديم استشارات دقيقة ومتابعة مستمرة لضمان تحقيق أفضل النتائج لعملائنا.'
    },
    en: {
      title: 'About Us',
      description: 'Law Pact is a law firm providing specialized legal services in various judicial fields. We ensure accurate consultations and continuous follow-up to achieve the best results for our clients.'
    }
  };

  const t = content?.[language];

  return (
    <section
      id="about"
      className="py-16 bg-background"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-4 lg:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair font-bold text-3xl md:text-4xl text-primary mb-6">
            {t?.title}
          </h2>
          <p className="font-inter text-lg text-text-secondary leading-relaxed mb-6">
            {t?.description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;