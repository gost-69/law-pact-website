'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import { useLanguage } from '@/contexts/LanguageContext';

interface Testimonial {
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  testimonialAr: string;
  testimonialEn: string;
  rating: number;
  image: string;
  alt: string;
  caseTypeAr: string;
  caseTypeEn: string;
}

const TestimonialsSection = () => {
  const { language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const isRTL = language === 'ar';

  const testimonials: Testimonial[] = [
  {
    nameAr: 'أحمد المالكي',
    nameEn: 'Ahmed Al-Malki',
    roleAr: 'صاحب شركة',
    roleEn: 'Business Owner',
    testimonialAr: 'خدمة قانونية متميزة بكل المقاييس. تم حل قضيتي التجارية بسرعة واحترافية عالية. أنصح بشدة بالتعامل مع هذا المكتب للحصول على استشارات قانونية موثوقة.',
    testimonialEn: 'Outstanding legal service by all standards. My commercial case was resolved quickly and with high professionalism. I highly recommend dealing with this office for reliable legal consultations.',
    rating: 5,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_160622eef-1763294833723.png",
    alt: 'Middle-aged Arab businessman in white thobe and red checkered ghutra smiling confidently in modern office',
    caseTypeAr: 'قانون تجاري',
    caseTypeEn: 'Commercial Law'
  },
  {
    nameAr: 'فاطمة العتيبي',
    nameEn: 'Fatima Al-Otaibi',
    roleAr: 'موظفة',
    roleEn: 'Employee',
    testimonialAr: 'تعاملت مع المكتب في قضية عمالية وكانت التجربة رائعة. الاستشارة كانت واضحة والمتابعة مستمرة. شكراً لكم على الاهتمام والاحترافية.',
    testimonialEn: 'I dealt with the office on an employment case and the experience was wonderful. The consultation was clear and follow-up was continuous. Thank you for your care and professionalism.',
    rating: 5,
    image: "https://images.unsplash.com/photo-1697441138549-96e283b9afd7",
    alt: 'Young Arab woman in black abaya and hijab smiling warmly in professional office setting',
    caseTypeAr: 'نزاعات عمل',
    caseTypeEn: 'Employment Disputes'
  },
  {
    nameAr: 'خالد السعيد',
    nameEn: 'Khaled Al-Saeed',
    roleAr: 'مستثمر عقاري',
    roleEn: 'Real Estate Investor',
    testimonialAr: 'أفضل مكتب قانوني تعاملت معه. ساعدوني في حل نزاع عقاري معقد بطريقة سلسة ومهنية. الرسوم واضحة والخدمة ممتازة.',
    testimonialEn: 'The best legal office I have dealt with. They helped me resolve a complex real estate dispute smoothly and professionally. Fees are clear and service is excellent.',
    rating: 5,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fec87729-1763295737673.png",
    alt: 'Professional Arab man in navy blue suit and white shirt standing confidently in modern business environment',
    caseTypeAr: 'عقارات',
    caseTypeEn: 'Real Estate'
  }];


  const content = {
    ar: {
      title: 'آراء عملائنا',
      subtitle: 'نفخر بثقة عملائنا ورضاهم عن خدماتنا القانونية',
      prevButton: 'السابق',
      nextButton: 'التالي'
    },
    en: {
      title: 'Client Testimonials',
      subtitle: 'We pride ourselves on our clients\' trust and satisfaction with our legal services',
      prevButton: 'Previous',
      nextButton: 'Next'
    }
  };

  const t = content[language];
  const currentTestimonial = testimonials[currentIndex];

  const handlePrevious = () => {
    setCurrentIndex((prev) => prev === 0 ? testimonials.length - 1 : prev - 1);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => prev === testimonials.length - 1 ? 0 : prev + 1);
  };

  return (
    <section
      id="clients"
      className="py-20 bg-surface"
      dir={isRTL ? 'rtl' : 'ltr'}>

      <div className="container mx-auto px-4 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-playfair font-bold text-3xl md:text-4xl lg:text-5xl text-primary mb-4">
            {t.title}
          </h2>
          <p className="font-inter text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card p-8 md:p-12 rounded-2xl shadow-card border border-border">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              {/* Client Image */}
              <div className="flex-shrink-0">
                <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-accent/20">
                  <AppImage
                    src={currentTestimonial.image}
                    alt={currentTestimonial.alt}
                    className="w-full h-full object-cover" />

                </div>
              </div>

              {/* Testimonial Content */}
              <div className="flex-1 text-center md:text-start">
                {/* Rating Stars */}
                <div className="flex items-center justify-center md:justify-start gap-1 mb-4">
                  {[...Array(currentTestimonial.rating)].map((_, i) =>
                  <Icon
                    key={i}
                    name="StarIcon"
                    size={20}
                    variant="solid"
                    className="text-accent" />

                  )}
                </div>

                {/* Testimonial Text */}
                <p className="font-crimson text-lg text-text-primary leading-relaxed mb-6 italic">
                  "{language === 'ar' ? currentTestimonial.testimonialAr : currentTestimonial.testimonialEn}"
                </p>

                {/* Client Info */}
                <div className="space-y-1">
                  <h4 className="font-playfair font-semibold text-xl text-primary">
                    {language === 'ar' ? currentTestimonial.nameAr : currentTestimonial.nameEn}
                  </h4>
                  <p className="font-inter text-sm text-text-secondary">
                    {language === 'ar' ? currentTestimonial.roleAr : currentTestimonial.roleEn}
                  </p>
                  <div className="inline-flex items-center gap-2 bg-accent/10 px-3 py-1 rounded-full mt-2">
                    <Icon name="BriefcaseIcon" size={14} variant="solid" className="text-accent" />
                    <span className="font-inter text-xs text-accent font-medium">
                      {language === 'ar' ? currentTestimonial.caseTypeAr : currentTestimonial.caseTypeEn}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8 pt-8 border-t border-border">
              <button
                onClick={handlePrevious}
                className="w-12 h-12 bg-accent/10 hover:bg-accent/20 rounded-full flex items-center justify-center transition-colors duration-200"
                aria-label={t.prevButton}>

                <Icon
                  name={isRTL ? 'ChevronRightIcon' : 'ChevronLeftIcon'}
                  size={24}
                  variant="outline"
                  className="text-accent" />

              </button>

              {/* Dots Indicator */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) =>
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentIndex ? 'bg-accent w-8' : 'bg-border'}`
                  }
                  aria-label={`Go to testimonial ${index + 1}`} />

                )}
              </div>

              <button
                onClick={handleNext}
                className="w-12 h-12 bg-accent/10 hover:bg-accent/20 rounded-full flex items-center justify-center transition-colors duration-200"
                aria-label={t.nextButton}>

                <Icon
                  name={isRTL ? 'ChevronLeftIcon' : 'ChevronRightIcon'}
                  size={24}
                  variant="outline"
                  className="text-accent" />

              </button>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default TestimonialsSection;