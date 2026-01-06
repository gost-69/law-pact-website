'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import { useLanguage } from '@/contexts/LanguageContext';
import { submitConsultation } from '@/services/consultationService';

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  caseType: string;
  description: string;
}

interface ContactSectionProps {
  scrollToContact: boolean;
}

const ContactSection = ({ scrollToContact }: ContactSectionProps) => {
  const { language } = useLanguage();
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    caseType: '',
    description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const isRTL = language === 'ar';

  useEffect(() => {
    if (scrollToContact) {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => {
          const firstInput = contactSection.querySelector('input');
          firstInput?.focus();
        }, 800);
      }
    }
  }, [scrollToContact]);

  const content = {
    ar: {
      title: 'تواصل معنا',
      subtitle: 'املأ النموذج وسنقوم بالتواصل معك في أقرب وقت',
      formTitle: 'نموذج الاستشارة',
      contactInfoTitle: 'بيانات التواصل',
      fullName: 'الاسم الكامل',
      phone: 'رقم الجوال',
      email: 'البريد الإلكتروني',
      caseType: 'نوع القضية',
      description: 'وصف مختصر للحالة',
      submit: 'إرسال الطلب',
      submitting: 'جاري الإرسال...',
      phone1Label: 'الجوال 1',
      phone2Label: 'الجوال 2',
      emailLabel: 'البريد الإلكتروني',
      whatsappButton: 'استشارة سريعة عبر واتساب',
      caseTypes: [
        'اختر نوع القضية',
        'القضايا الأسرية',
        'القضايا العمالية',
        'القضايا التجارية',
        'قضايا الشركات',
        'القضايا العقارية',
        'القضايا الجزائية',
      ],
      successMessage: 'تم استلام طلبك، وسنقوم بالتواصل معك في أقرب وقت.',
      errorMessage: 'حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.',
    },
    en: {
      title: 'Contact Us',
      subtitle: 'Fill out the form and we will contact you as soon as possible',
      formTitle: 'Consultation Form',
      contactInfoTitle: 'Contact Information',
      fullName: 'Full Name',
      phone: 'Mobile Number',
      email: 'Email Address',
      caseType: 'Case Type',
      description: 'Brief Case Description',
      submit: 'Submit Request',
      submitting: 'Submitting...',
      phone1Label: 'Mobile 1',
      phone2Label: 'Mobile 2',
      emailLabel: 'Email Address',
      whatsappButton: 'Quick WhatsApp Consultation',
      caseTypes: [
        'Select Case Type',
        'Family Cases',
        'Labor Cases',
        'Commercial Cases',
        'Corporate Cases',
        'Real Estate Cases',
        'Criminal Cases',
      ],
      successMessage: 'Your request has been received, and we will contact you as soon as possible.',
      errorMessage: 'An error occurred while sending. Please try again.',
    },
  };

  const t = content[language];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Submit to Supabase consultations table
      const result = await submitConsultation({
        full_name: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        case_type: formData.caseType,
        description: formData.description,
      });

      if (result.success) {
        setSubmitStatus('success');
        setFormData({
          fullName: '',
          phone: '',
          email: '',
          caseType: '',
          description: '',
        });
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus('idle'), 5000);
      }
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppClick = () => {
    const phoneNumber = '966508003505';
    const message = language === 'ar' ?'مرحباً، أرغب في حجز استشارة قانونية' :'Hello, I would like to book a legal consultation';
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <section
      id="contact"
      className="py-20 bg-surface"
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

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form - Firebase-ready */}
          <div>
            <h3 className="font-playfair font-semibold text-2xl text-primary mb-6">
              {t.formTitle}
            </h3>
            <form onSubmit={handleSubmit} className="bg-card p-8 rounded-2xl shadow-card border border-border space-y-6">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block font-inter font-medium text-primary mb-2">
                  {t.fullName} *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background text-text-primary"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block font-inter font-medium text-primary mb-2">
                  {t.phone} *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background text-text-primary"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block font-inter font-medium text-primary mb-2">
                  {t.email} *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background text-text-primary"
                />
              </div>

              {/* Case Type - Using exact practice areas */}
              <div>
                <label htmlFor="caseType" className="block font-inter font-medium text-primary mb-2">
                  {t.caseType} *
                </label>
                <select
                  id="caseType"
                  name="caseType"
                  value={formData.caseType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background text-text-primary"
                >
                  {t.caseTypes.map((type, index) => (
                    <option key={index} value={index === 0 ? '' : type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block font-inter font-medium text-primary mb-2">
                  {t.description} *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background text-text-primary resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-accent text-accent-foreground font-inter font-bold text-lg rounded-xl hover:bg-accent/90 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <>
                    <Icon name="ArrowPathIcon" size={24} variant="outline" className="animate-spin" />
                    {t.submitting}
                  </>
                ) : (
                  <>
                    <Icon name="PaperAirplaneIcon" size={24} variant="solid" />
                    {t.submit}
                  </>
                )}
              </button>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="p-4 bg-success/10 border border-success/20 rounded-xl flex items-center gap-3">
                  <Icon name="CheckCircleIcon" size={24} variant="solid" className="text-success flex-shrink-0" />
                  <p className="font-inter text-success">{t.successMessage}</p>
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="p-4 bg-error/10 border border-error/20 rounded-xl flex items-center gap-3">
                  <Icon name="XCircleIcon" size={24} variant="solid" className="text-error flex-shrink-0" />
                  <p className="font-inter text-error">{t.errorMessage}</p>
                </div>
              )}
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-playfair font-semibold text-2xl text-primary mb-6">
              {t.contactInfoTitle}
            </h3>
            <div className="bg-card p-8 rounded-2xl shadow-card border border-border space-y-6">
              {/* Phone 1 - 0508003505 */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon name="PhoneIcon" size={24} variant="solid" className="text-accent" />
                </div>
                <div className="flex items-center gap-3">
                  <p className="font-inter font-medium text-primary">{t.phone1Label}</p>
                  <a
                    href="https://wa.me/966508003505"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-success hover:text-success/80 transition-colors duration-200"
                    aria-label="WhatsApp Contact - 0508003505"
                  >
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="24" 
                      height="24" 
                      fill="currentColor" 
                      viewBox="0 0 16 16"
                    >
                      <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Phone 2 - 0501920415 */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon name="PhoneIcon" size={24} variant="solid" className="text-accent" />
                </div>
                <div className="flex items-center gap-3">
                  <p className="font-inter font-medium text-primary">{t.phone2Label}</p>
                  <a
                    href="https://wa.me/966501920415"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-success hover:text-success/80 transition-colors duration-200"
                    aria-label="WhatsApp Contact - 0501920415"
                  >
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="24" 
                      height="24" 
                      fill="currentColor" 
                      viewBox="0 0 16 16"
                    >
                      <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Email - lawpactcompany@gmail.com */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon name="EnvelopeIcon" size={24} variant="solid" className="text-accent" />
                </div>
                <div>
                  <p className="font-inter font-medium text-primary mb-1">{t.emailLabel}</p>
                  <p className="font-inter text-text-secondary break-all">lawpactcompany@gmail.com</p>
                </div>
              </div>

              {/* WhatsApp Button - 0508003505 */}
              <button
                onClick={handleWhatsAppClick}
                className="w-full mt-6 py-4 bg-success text-success-foreground font-inter font-bold text-lg rounded-xl hover:bg-success/90 transition-colors duration-200 flex items-center justify-center gap-3"
              >
                <Icon name="ChatBubbleLeftRightIcon" size={24} variant="solid" />
                {t.whatsappButton}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;