'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const HeroSection = () => {
  const { language } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const isRTL = language === 'ar';

  // Background slides - using uploaded Riyadh image and placeholder URLs for law office/courtroom
  const backgroundSlides = [
    '/assets/images/saifaldhaher-vAkHAP27QMk-unsplash-1763962583881.jpg', // Riyadh skyline (uploaded image)
    'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069', // Law office interior (no people)
    'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070' // Courtroom scene (no people)
  ];

  // Motivational captions cycling with slides
  const motivationalCaptions = {
    ar: [
      'نسعى لرفع صوت الحق وإعلاء قيمة العدالة',
      'نصنع الفرق عبر تمثيل قانوني مهني وموثوق',
      'نرافق عملاءنا بخطوات ثابتة نحو الحل الأمثل',
      'قانونياً… أنت لست وحدك، نحن معك في كل خطوة'
    ],
    en: [
      'We strive to raise the voice of justice and uphold the value of fairness',
      'We make a difference through professional and reliable legal representation',
      'We accompany our clients with steady steps towards the optimal solution',
      'Legally... you are not alone, we are with you every step of the way'
    ]
  };

  // Auto-advance slides every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundSlides?.length);
    }, 7000);

    return () => clearInterval(timer);
  }, []);

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ paddingTop: '120px' }}
    >
      {/* Animated Background Slider with Parallax & Zoom */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          transform: `translateY(${scrollY * 0.3}px)`
        }}
      >
        {backgroundSlides?.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1500 ${
              currentSlide === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('${image}')`,
                transform: currentSlide === index ? 'scale(1.1)' : 'scale(1)',
                transition: 'transform 25s ease-in-out'
              }}
            />

            {/* Gradient overlay with brand colors */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-primary/80 to-accent/25" />
          </div>
        ))}

        {/* Soft Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-72 h-72 bg-accent/8 rounded-full blur-3xl animate-float top-1/4 left-1/4" />
          <div className="absolute w-96 h-96 bg-primary/15 rounded-full blur-3xl animate-float-delayed top-1/2 right-1/4" />
        </div>
      </div>
      {/* Hero Content - Motivational Caption */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Motivational Caption with smooth fade */}
          <h1 className="font-playfair font-bold text-3xl md:text-5xl lg:text-6xl text-white mb-8 leading-tight animate-fade-in-up drop-shadow-lg">
            {language === 'ar' 
              ? motivationalCaptions?.ar?.[currentSlide % motivationalCaptions?.ar?.length]
              : motivationalCaptions?.en?.[currentSlide % motivationalCaptions?.en?.length]
            }
          </h1>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;