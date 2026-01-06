'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { useLanguage } from '@/contexts/LanguageContext';

interface FAQ {
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
}

const FAQSection = () => {
  const { language } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isRTL = language === 'ar';

  const faqs: FAQ[] = [
    {
      questionAr: 'ما هي تكلفة الاستشارة القانونية؟',
      questionEn: 'What is the cost of legal consultation?',
      answerAr: 'تختلف تكلفة الاستشارة حسب نوع القضية ومدى تعقيدها. الاستشارة الأولية مجانية لمدة 15 دقيقة، وبعدها يتم تحديد الرسوم بشكل شفاف بناءً على متطلبات القضية.',
      answerEn: 'Consultation costs vary depending on the case type and complexity. The initial consultation is free for 15 minutes, after which fees are transparently determined based on case requirements.'
    },
    {
      questionAr: 'كم من الوقت تستغرق القضايا القانونية؟',
      questionEn: 'How long do legal cases take?',
      answerAr: 'مدة القضية تعتمد على نوعها وتعقيدها. القضايا البسيطة قد تستغرق من شهر إلى ثلاثة أشهر، بينما القضايا المعقدة قد تمتد لعدة أشهر. نحرص على إبقائك على اطلاع دائم بتقدم قضيتك.',
      answerEn: 'Case duration depends on its type and complexity. Simple cases may take one to three months, while complex cases may extend for several months. We ensure you are always updated on your case progress.'
    },
    {
      questionAr: 'هل تقدمون خدمات قانونية للشركات؟',
      questionEn: 'Do you provide legal services for companies?',
      answerAr: 'نعم، نقدم خدمات قانونية شاملة للشركات تشمل تأسيس الشركات، صياغة العقود التجارية، حل النزاعات التجارية، والاستشارات القانونية المستمرة.',
      answerEn: 'Yes, we provide comprehensive legal services for companies including company formation, commercial contract drafting, business dispute resolution, and ongoing legal consultations.'
    },
    {
      questionAr: 'كيف يتم ضمان سرية المعلومات؟',
      questionEn: 'How is information confidentiality guaranteed?',
      answerAr: 'نلتزم بأعلى معايير السرية المهنية. جميع المعلومات محمية بموجب قوانين السرية المهنية للمحامين ولن يتم مشاركتها مع أي طرف ثالث دون موافقتك الخطية.',
      answerEn: 'We adhere to the highest standards of professional confidentiality. All information is protected under lawyer-client confidentiality laws and will not be shared with any third party without your written consent.'
    },
    {
      questionAr: 'هل يمكن الحصول على استشارة عن بعد؟',
      questionEn: 'Can I get remote consultation?',
      answerAr: 'نعم، نوفر استشارات قانونية عن بعد عبر الهاتف أو الفيديو أو واتساب حسب تفضيلك. هذا يوفر لك الوقت والجهد مع الحفاظ على نفس مستوى الجودة.',
      answerEn: 'Yes, we provide remote legal consultations via phone, video, or WhatsApp according to your preference. This saves you time and effort while maintaining the same quality level.'
    },
    {
      questionAr: 'ماذا أحتاج لتحضيره للاستشارة الأولى؟',
      questionEn: 'What do I need to prepare for the initial consultation?',
      answerAr: 'يفضل إحضار جميع المستندات المتعلقة بقضيتك مثل العقود، المراسلات، الإيصالات، وأي وثائق أخرى ذات صلة. هذا يساعدنا على فهم قضيتك بشكل أفضل وتقديم المشورة المناسبة.',
      answerEn: 'It is preferable to bring all documents related to your case such as contracts, correspondence, receipts, and any other relevant documents. This helps us better understand your case and provide appropriate advice.'
    }
  ];

  const content = {
    ar: {
      title: 'الأسئلة الشائعة',
      subtitle: 'إجابات على أكثر الأسئلة شيوعاً حول خدماتنا القانونية'
    },
    en: {
      title: 'Frequently Asked Questions',
      subtitle: 'Answers to the most common questions about our legal services'
    }
  };

  const t = content[language];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className="py-20 bg-background"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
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

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-card rounded-xl shadow-card border border-border overflow-hidden transition-all duration-200 hover:shadow-lg"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-start hover:bg-surface/50 transition-colors duration-200"
              >
                <span className="font-inter font-semibold text-lg text-primary flex-1">
                  {language === 'ar' ? faq.questionAr : faq.questionEn}
                </span>
                <div className={`w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`}>
                  <Icon
                    name="ChevronDownIcon"
                    size={20}
                    variant="outline"
                    className="text-accent"
                  />
                </div>
              </button>
              
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-5 pt-2">
                  <p className="font-inter text-base text-text-secondary leading-relaxed">
                    {language === 'ar' ? faq.answerAr : faq.answerEn}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;