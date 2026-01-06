'use client';

import Icon from '@/components/ui/AppIcon';
import { useLanguage } from '@/contexts/LanguageContext';

interface Service {
  icon: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
}

const ServicesSection = () => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const services: Service[] = [
    {
      icon: 'ChatBubbleLeftRightIcon',
      titleAr: 'الاستشارات القانونية',
      titleEn: 'Legal Consultations',
      descriptionAr: 'تقديم رأي قانوني مكتوب وشفهي في مختلف الأنظمة.',
      descriptionEn: 'Providing written and oral legal opinions on various regulations.',
    },
    {
      icon: 'DocumentTextIcon',
      titleAr: 'صياغة ومراجعة العقود',
      titleEn: 'Contract Drafting and Review',
      descriptionAr: 'إعداد ومراجعة العقود بما يحفظ حقوق العميلة.',
      descriptionEn: 'Preparing and reviewing contracts to protect client rights.',
    },
    {
      icon: 'ScaleIcon',
      titleAr: 'التمثيل أمام المحاكم',
      titleEn: 'Court Representation',
      descriptionAr: 'مرافعة ومتابعة القضايا أمام الجهات القضائية.',
      descriptionEn: 'Pleading and following up on cases before judicial authorities.',
    },
    {
      icon: 'ShieldCheckIcon',
      titleAr: 'التوثيق والإنهاءات',
      titleEn: 'Documentation and Certifications',
      descriptionAr: 'إجراءات التوثيق، والإقرارات، والوكالات الشرعية.',
      descriptionEn: 'Authentication procedures, declarations, and legal agencies.',
    },
    {
      icon: 'HandRaisedIcon',
      titleAr: 'التحكيم والوساطة',
      titleEn: 'Arbitration and Mediation',
      descriptionAr: 'حل النزاعات بالطرق البديلة قبل الوصول للتقاضي.',
      descriptionEn: 'Resolving disputes through alternative methods before litigation.',
    },
  ];

  const content = {
    ar: {
      title: 'خدماتنا',
      subtitle: 'نقدم خدمات قانونية متخصصة للمرأة في المملكة',
    },
    en: {
      title: 'Our Services',
      subtitle: 'We provide specialized legal services for women in the Kingdom',
    },
  };

  const t = content[language];

  return (
    <section
      id="services"
      className="py-20 bg-surface"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-4 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-playfair font-bold text-3xl md:text-4xl lg:text-5xl text-primary mb-4">
            {t.title}
          </h2>
          <p className="font-inter text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-xl shadow-card hover:shadow-xl transition-all duration-300 border border-border hover:border-accent hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon with bronze accent */}
              <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 hover:scale-110">
                <Icon
                  name={service.icon as any}
                  size={32}
                  variant="solid"
                  className="text-accent"
                />
              </div>

              {/* Title */}
              <h3 className="font-playfair font-semibold text-xl text-primary mb-3">
                {language === 'ar' ? service.titleAr : service.titleEn}
              </h3>

              {/* Description */}
              <p className="font-inter text-sm text-text-secondary leading-relaxed">
                {language === 'ar' ? service.descriptionAr : service.descriptionEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;