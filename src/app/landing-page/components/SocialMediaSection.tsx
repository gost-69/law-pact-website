'use client';

import Icon from '@/components/ui/AppIcon';
import { useLanguage } from '@/contexts/LanguageContext';

const SocialMediaSection = () => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const content = {
    ar: {
      title: 'حساباتنا على مواقع التواصل',
      subtitle: 'تابعنا للحصول على آخر التحديثات والاستشارات القانونية',
    },
    en: {
      title: 'Follow Us on Social Media',
      subtitle: 'Follow us for the latest updates and legal consultations',
    },
  };

  const t = content[language];

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: 'BriefcaseIcon',
      color: 'bg-blue-600',
      hoverColor: 'hover:bg-blue-700',
      link: 'https://www.linkedin.com/in/شركة-لاو-باكت-للمحاماة-والاستشارات-القانونية-67a4053a0',
    },
    {
      name: 'TikTok',
      icon: 'MusicalNoteIcon',
      color: 'bg-black',
      hoverColor: 'hover:bg-gray-900',
      link: 'https://www.tiktok.com/@lawpact?_r=1&_t=ZS-921LInXeR3w',
    },
    {
      name: 'Snapchat',
      icon: 'SparklesIcon',
      color: 'bg-yellow-400',
      hoverColor: 'hover:bg-yellow-500',
      link: 'https://snapchat.com/t/dc7A5VnQ',
    },
    {
      name: 'YouTube',
      icon: 'PlayCircleIcon',
      color: 'bg-red-600',
      hoverColor: 'hover:bg-red-700',
      link: 'https://www.youtube.com/@lawpact',
    },
  ];

  return (
    <section
      id="social-media"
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

        {/* Social Media Icons Grid */}
        <div className="flex flex-wrap items-center justify-center gap-6 max-w-3xl mx-auto">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col items-center justify-center w-32 h-32 ${social.color} ${social.hoverColor} text-white rounded-2xl shadow-card hover:shadow-xl transition-all duration-300 hover:scale-110`}
            >
              <Icon
                name={social.icon as any}
                size={48}
                variant="solid"
                className="mb-2 group-hover:animate-bounce"
              />
              <span className="font-inter font-semibold text-sm">
                {social.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialMediaSection;