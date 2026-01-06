'use client';

import Icon from '@/components/ui/AppIcon';

interface LaborAndEmploymentPageProps {}

const LaborAndEmploymentPage: React.FC<LaborAndEmploymentPageProps> = () => {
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
                name="BriefcaseIcon"
                size={32}
                variant="solid"
                className="text-accent"
              />
            </div>

            {/* Title */}
            <h1 className="font-playfair font-bold text-4xl md:text-5xl text-primary mb-4">
              قانون العمل والعمال
            </h1>

            {/* Decorative Underline */}
            <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
          </div>

          {/* Content Section */}
          <div className="bg-card rounded-xl p-8 md:p-12 shadow-card border border-border">
            <p className="font-inter text-lg text-text-secondary leading-relaxed text-right mb-6">
              تقدم <span className="font-semibold text-primary">Law Pact</span> خدمات قانونية متكاملة في مجال العمل والعلاقات العمالية، وتشمل تمثيل أصحاب العمل والموظفين في جميع المنازعات العمالية أمام الجهات القضائية المختصة.
            </p>

            <p className="font-inter text-lg text-text-secondary leading-relaxed text-right mb-6">
              وتشمل خدماتنا إعداد وصياغة عقود العمل، ولوائح تنظيم العمل الداخلية، وإنهاء الخدمات وفق الأنظمة، وتمثيل العملاء في قضايا الفصل والتعويضات والمطالبات المالية.
            </p>

            <p className="font-inter text-lg text-text-secondary leading-relaxed text-right mb-6">
              كما نعمل على تقديم استشارات وقائية تساعد المنشآت على تطبيق أنظمة العمل وتلافي المخالفات، وضمان بيئة عمل سليمة ومتوافقة مع المعايير القانونية المعمول بها في المملكة العربية السعودية.
            </p>

            <p className="font-inter text-lg text-text-secondary leading-relaxed text-right">
              وتمتاز خدمتنا بالدقة والالتزام الكامل بحماية حقوق الأطراف وضمان سير الإجراءات القانونية بالشكل الصحيح.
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

export default LaborAndEmploymentPage;