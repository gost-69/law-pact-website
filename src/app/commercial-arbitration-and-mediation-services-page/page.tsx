'use client';

import Icon from '@/components/ui/AppIcon';

interface CommercialArbitrationPageProps {}

const CommercialArbitrationPage: React.FC<CommercialArbitrationPageProps> = () => {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Page Container */}
      <div className="container mx-auto px-4 lg:px-10 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            {/* Icon */}
            <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-6 mx-auto">
              <Icon
                name="ScaleIcon"
                size={32}
                variant="solid"
                className="text-accent"
              />
            </div>

            {/* Title */}
            <h1 className="font-playfair font-bold text-4xl md:text-5xl text-primary mb-4">
              التحكيم التجاري والوساطة
            </h1>

            {/* Decorative Underline */}
            <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
          </div>

          {/* Content Section */}
          <div className="bg-card rounded-xl p-8 md:p-12 shadow-card border border-border">
            <p className="font-inter text-lg text-text-secondary leading-relaxed text-right mb-6">
              توفر <span className="font-semibold text-primary">Law Pact</span> خدمات متقدمة في مجال التحكيم التجاري والوساطة وتسوية النزاعات، وذلك كبديل فعّال وسريع عن التقاضي التقليدي. وتشمل خدماتنا إعداد اتفاقيات التحكيم، دراسة بنود التحكيم في العقود القائمة، وتمثيل العملاء أمام هيئات التحكيم المحلية والدولية.
            </p>

            <p className="font-inter text-lg text-text-secondary leading-relaxed text-right mb-6">
              كما نعمل على إدارة عمليات الوساطة والتسوية الودية بين الأطراف، مع تقديم حلول مبتكرة تضمن الوصول إلى اتفاقات عادلة تُنهي النزاع بأقل وقت وتكلفة ممكنة، مع الحفاظ على العلاقات التجارية بين الأطراف.
            </p>

            <p className="font-inter text-lg text-text-secondary leading-relaxed text-right">
              ويتمتع فريق <span className="font-semibold text-primary">Law Pact</span> بخبرة واسعة في صياغة لوائح الدعوى والمذكرات القانونية الخاصة بنزاعات التحكيم، وضمان سير الإجراءات بما يتوافق مع الأنظمة السعودية والمعايير الدولية في حل النزاعات التجارية.
            </p>
          </div>

          {/* Back Button */}
          <div className="mt-12 text-center">
            <a
              href="/landing-page#cases"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-inter font-semibold rounded-lg hover:bg-accent/90 transition-colors duration-200"
            >
              <span>العودة إلى القضايا</span>
              <Icon
                name="ArrowRightIcon"
                size={20}
                variant="solid"
                className="text-accent-foreground"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommercialArbitrationPage;