'use client';

import Icon from '@/components/ui/AppIcon';

interface CommercialAndBankruptcyPageProps {}

const CommercialAndBankruptcyPage: React.FC<CommercialAndBankruptcyPageProps> = () => {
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
              القضايا التجارية والإفلاس
            </h1>

            {/* Decorative Underline */}
            <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
          </div>

          {/* Content Section */}
          <div className="bg-card rounded-xl p-8 md:p-12 shadow-card border border-border">
            <p className="font-inter text-lg text-text-secondary leading-relaxed text-right">
              نظرًا لتحول المملكة العربية السعودية إلى هدف من أهداف الاستثمار العالمي واستقطابها للعديد من الشركات العالمية وتشجيعها الشركات المحلية من خلال توفير البيئة المناسبة لممارسة الأعمال التجارية وفق رؤية 2030 المباركة التي تبنتها المملكة والتي تمخض عنها في هذا الوقت، لذلك قامت المملكة بإصدار وتحديث العديد من الأنظمة المتعلقة بتحقيق متطلبات المتعاملين عليها وهذه المواكبة تتطلب أن يكون لديك إطار قانوني يعمل على ذلك، وتقوم شركة <span className="font-semibold text-primary">Law Pact</span> للمحاماة بالتعاون مع العديد من الشركات العالمية والمحلية لتقديم الاستشارات والخدمات القضائية بأعلى معاييرها أمام الجهات المختصة، كما تعمل شركة <span className="font-semibold text-primary">Law Pact</span> للمحاماة والمستشارين في جميع الدعاوى التجارية بكافة أنواعها كما تتعامل شركة <span className="font-semibold text-primary">Law Pact</span> للمحاماة مع دعاوى الإفلاس التي يتم تطبيقها بتفاعل كبير في السنوات الأخيرة.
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

export default CommercialAndBankruptcyPage;