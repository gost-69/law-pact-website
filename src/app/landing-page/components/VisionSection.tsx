'use client';

import Icon from '@/components/ui/AppIcon';
import { useLanguage } from '@/contexts/LanguageContext';

const VisionSection = () => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const visionData = {
    ar: [
      {
        icon: 'EyeIcon',
        title: 'رؤيتنا',
        description: 'أن نكون من روّاد العمل القانوني في المملكة؛ نرتقي بخدماتنا عبر منهجية احترافية تضع العدالة والموثوقية في مقدمة أولوياتنا.'
      },
      {
        icon: 'RocketLaunchIcon',
        title: 'رسالتنا',
        description: 'تقديم خدمات قانونية دقيقة، مبنية على خبرة عملية ومعرفة متخصصة، مع متابعة مستمرة وشفافية تامة في كل إجراء.'
      },
      {
        icon: 'SparklesIcon',
        title: 'قيمنا',
        description: 'النزاهة، السرية التامة، المهنية، الالتزام، وتحقيق مصالح العميل بأفضل السبل القانونية.'
      }
    ],
    en: [
      {
        icon: 'EyeIcon',
        title: 'Our Vision',
        description: 'To be among the pioneers of legal work in the Kingdom; we elevate our services through a professional methodology that places justice and reliability at the forefront of our priorities.'
      },
      {
        icon: 'RocketLaunchIcon',
        title: 'Our Mission',
        description: 'Providing precise legal services based on practical experience and specialized knowledge, with continuous follow-up and complete transparency in every procedure.'
      },
      {
        icon: 'SparklesIcon',
        title: 'Our Values',
        description: 'Integrity, complete confidentiality, professionalism, commitment, and achieving client interests through the best legal means.'
      }
    ]
  };

  const items = visionData[language];

  return (
    <section
      id="vision"
      className="py-16 bg-background relative overflow-hidden"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-4 lg:px-10">
        {/* Vision Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-card hover:shadow-xl transition-all duration-300 border border-border hover:border-accent hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Icon
                  name={item.icon as any}
                  size={28}
                  variant="solid"
                  className="text-accent"
                />
              </div>

              {/* Title */}
              <h3 className="font-playfair font-bold text-xl text-primary mb-3 text-center">
                {item.title}
              </h3>

              {/* Description */}
              <p className="font-inter text-sm text-text-secondary leading-relaxed text-center">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisionSection;