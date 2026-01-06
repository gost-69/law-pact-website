'use client';

import Icon from '@/components/ui/AppIcon';
import { useLanguage } from '@/contexts/LanguageContext';

const LocationSection = () => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const content = {
    ar: {
      title: 'موقعنا',
      locationName: 'LAW PACT',
      location: 'الرياض – حي السويدي',
      caption: 'مكتب لو باكت للمحاماة والاستشارات القانونية – الرياض، حي السويدي.',
      getDirections: 'احصل على الاتجاهات',
    },
    en: {
      title: 'Our Location',
      locationName: 'LAW PACT',
      location: 'Riyadh - Al Suwaidi District',
      caption: 'Law Pact for Law and Legal Consultations - Riyadh, Al Suwaidi District.',
      getDirections: 'Get Directions',
    },
  };

  const t = content?.[language];

  const handleDirectionsClick = () => {
    window.open('https://maps.app.goo.gl/RfhpmSjXuZzrC26D9?g_st=ipc', '_blank');
  };

  return (
    <section
      id="location"
      className="py-20 bg-background"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-4 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-playfair font-bold text-3xl md:text-4xl lg:text-5xl text-primary mb-4">
            {t?.title}
          </h2>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Map Container */}
          <div className="relative overflow-hidden rounded-2xl shadow-card">
            <div className="relative h-[400px] lg:h-[500px]">
              <iframe
                width="100%"
                height="100%"
                loading="lazy"
                title="Law Pact Office Location - Riyadh, Al Suwaidi"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.2!2d46.7!3d24.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQyJzAwLjAiTiA0NsKwNDInMDAuMCJF!5e0!3m2!1sen!2ssa!4v1234567890123!5m2!1sen!2ssa"
                className="border-0"
                style={{ filter: 'grayscale(0) contrast(1.1)' }}
              />
            </div>
          </div>

          {/* Location Details Card */}
          <div className="mt-8 bg-card p-8 rounded-2xl shadow-card border border-border">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Icon name="MapPinIcon" size={32} variant="solid" className="text-accent" />
                <h3 className="font-playfair font-semibold text-2xl text-primary">
                  {t?.location}
                </h3>
              </div>
              <p className="font-inter text-base text-text-secondary mb-6">
                {t?.caption}
              </p>
              <button
                onClick={handleDirectionsClick}
                className="px-8 py-4 bg-accent text-accent-foreground font-inter font-bold text-lg rounded-xl shadow-cta hover:shadow-bronze-glow transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 mx-auto"
              >
                <Icon name="MapPinIcon" size={24} variant="solid" />
                {t?.getDirections}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;