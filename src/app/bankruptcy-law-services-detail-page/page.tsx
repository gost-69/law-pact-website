'use client';

import Icon from '@/components/ui/AppIcon';

interface BankruptcyLawPageProps {}

const BankruptcyLawPage: React.FC<BankruptcyLawPageProps> = () => {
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
                name="ExclamationTriangleIcon"
                size={32}
                variant="solid"
                className="text-accent"
              />
            </div>

            {/* Title */}
            <h1 className="font-playfair font-bold text-4xl md:text-5xl text-primary mb-4">
              دعاوى الإفلاس
            </h1>

            {/* Decorative Underline */}
            <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
          </div>

          {/* Content Section */}
          <div className="bg-card rounded-xl p-8 md:p-12 shadow-card border border-border">
            <p className="font-inter text-lg text-text-secondary leading-relaxed text-right mb-6">
              تقدم <span className="font-semibold text-primary">Law Pact</span> خدمات قانونية متخصصة في نظام الإفلاس السعودي، وتشمل إجراءات إعادة التنظيم المالي، التسوية الوقائية، والتصفية، إضافة إلى إعداد ورفع الطلبات الرسمية أمام المحاكم المختصة.
            </p>

            <p className="font-inter text-lg text-text-secondary leading-relaxed text-right mb-6">
              يعمل فريقنا على دراسة الوضع المالي والقانوني للعميل وتقديم الحلول التي تتوافق مع الأنظمة واللوائح التنفيذية، مع مراعاة حماية حقوق الدائنين والمدينين على حد سواء.
            </p>

            <p className="font-inter text-lg text-text-secondary leading-relaxed text-right">
              كما نتابع جميع مراحل إجراءات الإفلاس، بدءًا من تقديم الطلب، مرورًا بتعيين أمناء الإفلاس، وحتى إصدار الأحكام والقرارات النهائية، لضمان سير العملية بشكل قانوني ومنظم يحقق أفضل نتيجة ممكنة للعميل.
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

export default BankruptcyLawPage;