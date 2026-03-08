import Carousel from './Carousel'
import { Article } from '@/types'

interface HeroProps {
  featuredArticles: Article[]
}

export default function Hero({ featuredArticles }: HeroProps) {
  return (
    <section className="relative pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50/50 via-white to-rose-50/30"></div>
      <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-pink-200 to-rose-300 rounded-full blur-xl opacity-30 floating-animation"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-gradient-to-br from-purple-200 to-pink-300 rounded-full blur-2xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-gradient-to-br from-rose-200 to-pink-200 rounded-full blur-lg opacity-40 animate-bounce-slow"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-1/3 left-8 animate-spin-slow opacity-20">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <path d="M30 0L33.09 26.91L60 30L33.09 33.09L30 60L26.91 33.09L0 30L26.91 26.91L30 0Z" fill="url(#gradient1)"/>
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F472B6"/>
              <stop offset="100%" stopColor="#EC4899"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      <div className="absolute bottom-1/4 right-12 animate-pulse opacity-15">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="20" fill="url(#gradient2)"/>
          <defs>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DB2777"/>
              <stop offset="100%" stopColor="#BE185D"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block mb-4 slide-in-left">
            <span className="px-4 py-2 bg-gradient-to-r from-pink-100 to-rose-100 text-pink-700 text-sm font-semibold rounded-full border border-pink-200/50 shadow-sm">
              ✨ Celebrating Motherhood ✨
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 slide-in-right">
            Celebrating{' '}
            <span className="relative inline-block">
              <span className="hero-text text-shimmer">Mothers</span>
              <div className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-pink-200/60 via-rose-200/60 to-purple-200/60 rounded-full transform -rotate-1"></div>
            </span>
          </h1>
          
          <div className="max-w-4xl mx-auto fade-in-up" style={{ animationDelay: '0.3s' }}>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-8">
              A heartfelt collection of{' '}
              <span className="font-semibold text-pink-600">stories</span>,{' '}
              <span className="font-semibold text-rose-600">memories</span>, and{' '}
              <span className="font-semibold text-purple-600">tributes</span>{' '}
              to the incredible mothers who shape our lives
            </p>
            
            {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <button className="btn-primary group">
                <span className="flex items-center space-x-2">
                  <span>Explore Stories</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </button>
              
              <button className="btn-secondary group">
                <span className="flex items-center space-x-2">
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span>Share Your Story</span>
                </span>
              </button>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mb-12 fade-in-up" style={{ animationDelay: '0.5s' }}>
            {[
              { number: '500+', label: 'Stories Shared' },
              { number: '50K+', label: 'Hearts Touched' },
              { number: '25+', label: 'Countries' }
            ].map((stat, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-500 group-hover:text-gray-700 transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Carousel */}
        <div className="fade-in-up" style={{ animationDelay: '0.7s' }}>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-pink-400/20 via-rose-400/20 to-purple-400/20 rounded-3xl blur-2xl opacity-30"></div>
            <div className="relative hover-lift">
              <Carousel articles={featuredArticles} />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-16 fade-in-up" style={{ animationDelay: '1s' }}>
          <div className="flex flex-col items-center space-y-2 text-gray-400 hover:text-pink-500 transition-colors duration-300 cursor-pointer group">
            <span className="text-sm font-medium">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center group-hover:border-pink-500">
              <div className="w-1 h-3 bg-current rounded-full mt-2 animate-bounce group-hover:bg-pink-500"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full h-auto">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z" fill="url(#wave-gradient)"/>
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FDF2F8"/>
              <stop offset="50%" stopColor="#FFFFFF"/>
              <stop offset="100%" stopColor="#FEF7F0"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  )
}