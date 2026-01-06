'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import { newsService, NewsItem } from '@/services/newsService';
import { supabase } from '@/lib/supabase';

const NewsSection = () => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [latestNews, setLatestNews] = useState<NewsItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch initial news data
  useEffect(() => {
    const fetchLatestNews = async () => {
      setLoading(true);
      setError(null);
      
      const news = await newsService?.getLatestNews();
      
      if (news) {
        setLatestNews(news);
      } else {
        setError('Failed to load news');
      }
      
      setLoading(false);
    };

    fetchLatestNews();

    // Set up real-time subscription for new news
    const newsSubscription = supabase?.channel('news-changes')?.on(
        'postgres_changes',
        {
          event: '*', // Listen to all events (INSERT, UPDATE, DELETE)
          schema: 'public',
          table: 'news',
        },
        async (payload) => {
          // Re-fetch latest news when any change occurs
          const updatedNews = await newsService?.getLatestNews();
          if (updatedNews) {
            setLatestNews(updatedNews);
          }
        }
      )?.subscribe();

    // Cleanup subscription on unmount
    return () => {
      newsSubscription?.unsubscribe();
    };
  }, []);

  const hasNews = latestNews !== null;

  const content = {
    ar: {
      title: 'آخر الأخبار',
      subtitle: 'تابع آخر المستجدات القانونية والتصريحات الرسمية.',
      noNews: 'لا تتوفر أخبار جديدة حالياً',
      clickToOpen: 'انقر لفتح الكتاب',
      latestNews: 'آخر خبر',
      close: 'إغلاق',
      loading: 'جاري التحميل...',
      error: 'حدث خطأ في تحميل الأخبار',
    },
    en: {
      title: 'Latest News',
      subtitle: 'Follow the latest legal updates and official statements.',
      noNews: 'No news available at the moment',
      clickToOpen: 'Click to open the book',
      latestNews: 'Latest News',
      close: 'Close',
      loading: 'Loading...',
      error: 'Error loading news',
    },
  };

  const t = content?.[language];

  const handleBookClick = () => {
    if (hasNews && !loading) {
      setIsBookOpen(!isBookOpen);
    }
  };

  return (
    <section
      id="news"
      className="py-20 bg-card"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-4 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-playfair font-bold text-3xl md:text-4xl lg:text-5xl text-primary mb-4">
            {t?.title}
          </h2>
          <p className="font-inter text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
            {t?.subtitle}
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="max-w-md mx-auto mb-8 p-4 bg-red-50 border border-red-200 rounded-lg text-center">
            <p className="text-red-600 font-inter text-sm">{t?.error}</p>
          </div>
        )}

        {/* Book Component */}
        <div className="flex justify-center items-center min-h-[500px]">
          <div className="relative w-full max-w-4xl perspective-1000">
            {/* Closed Book */}
            {!isBookOpen && (
              <div
                className={`
                  relative mx-auto w-full max-w-md h-96 
                  ${hasNews && !loading ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed'}
                  transition-all duration-700 ease-in-out
                  ${isBookOpen ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}
                `}
                onClick={handleBookClick}
              >
                {/* Book Cover */}
                <div className="relative w-full h-full bg-gradient-to-br from-amber-900 via-amber-800 to-amber-900 rounded-r-2xl shadow-2xl">
                  {/* Book Spine Shadow */}
                  <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-amber-950 to-transparent rounded-l-xl" />
                  
                  {/* Book Cover Design */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                    {/* Decorative Border */}
                    <div className="absolute inset-6 border-4 border-amber-400/30 rounded-lg" />
                    
                    {/* Book Icon/Title */}
                    <div className="relative z-10 text-center">
                      <svg
                        className="w-20 h-20 mx-auto mb-4 text-amber-200"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M19 2H6c-1.206 0-3 .799-3 3v14c0 2.201 1.794 3 3 3h15v-2H6.012C5.55 19.988 5 19.805 5 19c0-.101.009-.191.024-.273.112-.575.583-.717.988-.727H21V4a2 2 0 0 0-2-2zm0 9-2-1-2 1V4h4v7z" />
                      </svg>
                      
                      <h3 className="font-playfair font-bold text-2xl text-amber-100 mb-2">
                        {t?.title}
                      </h3>
                      
                      {loading ? (
                        <div className="flex flex-col items-center gap-2 mt-4">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-amber-200"></div>
                          <p className="font-inter text-sm text-amber-200/80">
                            {t?.loading}
                          </p>
                        </div>
                      ) : hasNews && latestNews ? (
                        <div className="mt-4 space-y-3">
                          <div className="px-4 py-2 bg-amber-700/50 rounded-lg">
                            <p className="font-inter text-xs text-amber-200/90 mb-1">
                              {t?.latestNews}:
                            </p>
                            <p className="font-playfair font-bold text-sm text-amber-100 line-clamp-2">
                              {latestNews?.title}
                            </p>
                          </div>
                          <p className="font-inter text-sm text-amber-200/80 animate-pulse">
                            {t?.clickToOpen}
                          </p>
                        </div>
                      ) : (
                        <p className="font-inter text-sm text-amber-200/60 mt-4">
                          {t?.noNews}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Book Pages Edge */}
                  <div className="absolute right-0 top-2 bottom-2 w-2 bg-white/90 rounded-r-lg">
                    <div className="absolute inset-0 bg-gradient-to-b from-gray-200 via-white to-gray-200" />
                  </div>
                </div>

                {/* Book Shadow */}
                <div className="absolute -bottom-2 left-2 right-2 h-4 bg-black/20 blur-lg rounded-full" />
              </div>
            )}

            {/* Open Book */}
            {isBookOpen && hasNews && latestNews && (
              <div className="relative mx-auto w-full animate-fade-in-up">
                <div className="flex flex-col md:flex-row gap-0 bg-surface rounded-2xl shadow-2xl overflow-hidden min-h-[600px]">
                  {/* Left Page */}
                  <div className="flex-1 p-8 md:p-12 bg-gradient-to-br from-amber-50 to-white border-r-2 border-amber-200/50">
                    <div className="h-full flex flex-col">
                      {/* News Image */}
                      {latestNews?.image && (
                        <div className="mb-6 rounded-lg overflow-hidden shadow-md">
                          <AppImage
                            src={latestNews?.image}
                            alt={latestNews?.title || 'News image'}
                            width={400}
                            height={300}
                            className="w-full h-64 object-cover"
                          />
                        </div>
                      )}
                      
                      {/* News Title */}
                      <h3 className="font-playfair font-bold text-2xl md:text-3xl text-primary mb-6">
                        {latestNews?.title || 'Untitled News'}
                      </h3>
                    </div>
                  </div>

                  {/* Right Page */}
                  <div className="flex-1 p-8 md:p-12 bg-gradient-to-bl from-amber-50 to-white">
                    <div className="h-full flex flex-col">
                      {/* News Content - Scrollable */}
                      <div className="flex-1 overflow-y-auto mb-6 pr-2 custom-scrollbar">
                        <p className="font-inter text-base leading-relaxed text-text-secondary whitespace-pre-line">
                          {latestNews?.content || 'No content available'}
                        </p>
                      </div>

                      {/* Close Button */}
                      <button
                        onClick={handleBookClick}
                        className="w-full px-4 py-2 bg-gray-200 hover:bg-gray-300 text-primary rounded-lg font-inter font-medium text-sm transition-colors duration-200"
                      >
                        {t?.close}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d4a574;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #b8935f;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
};

export default NewsSection;