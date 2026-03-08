'use client'

import { useState } from 'react'
import { Category } from '@/types'

interface CategorySectionProps {
  categories: Category[]
  onCategorySelect?: (categoryId: string) => void
  selectedCategory?: string
}

export default function CategorySection({ 
  categories, 
  onCategorySelect, 
  selectedCategory 
}: CategorySectionProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  return (
    <section id="categories" className="relative py-20 md:py-28 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-pink-50/30 to-rose-50/50"></div>
      
      {/* Floating Background Elements */}
      <div className="absolute top-20 right-10 w-24 h-24 bg-gradient-to-br from-pink-300/20 to-rose-300/20 rounded-full blur-xl floating-animation"></div>
      <div className="absolute bottom-32 left-20 w-32 h-32 bg-gradient-to-br from-purple-300/15 to-pink-300/15 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-gradient-to-br from-rose-300/25 to-pink-300/25 rounded-full blur-lg animate-bounce-slow"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-block mb-6 slide-in-left">
            <span className="px-6 py-3 bg-gradient-to-r from-pink-100 to-rose-100 text-pink-700 text-sm font-semibold rounded-full border border-pink-200/50 shadow-sm">
              🎯 Find Your Perfect Story
            </span>
          </div>
          
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 slide-in-right">
            Explore by{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 bg-clip-text text-transparent">
                Category
              </span>
              <div className="absolute -bottom-2 left-0 right-0 h-2 bg-gradient-to-r from-pink-300/60 via-rose-300/60 to-purple-300/60 rounded-full transform rotate-1"></div>
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed fade-in-up" style={{ animationDelay: '0.3s' }}>
            Discover stories that{' '}
            <span className="font-semibold text-pink-600">resonate</span> with your{' '}
            <span className="font-semibold text-rose-600">heart</span> and{' '}
            <span className="font-semibold text-purple-600">soul</span>
          </p>
        </div>
        
        {/* Enhanced Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className={`fade-in-up`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <button
                onClick={() => onCategorySelect?.(category.id)}
                onMouseEnter={() => setHoveredCard(category.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`group relative w-full p-8 md:p-10 text-center transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 ${
                  selectedCategory === category.id 
                    ? 'card-gradient ring-2 ring-pink-400/50 shadow-2xl scale-105' 
                    : 'card hover:shadow-2xl'
                } ${hoveredCard === category.id ? 'z-10' : 'z-0'}`}
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br transition-opacity duration-500 ${
                    selectedCategory === category.id || hoveredCard === category.id
                      ? 'opacity-100'
                      : 'opacity-0'
                  } ${
                    category.id === 'stories' 
                      ? 'from-pink-400/10 to-rose-400/10'
                      : category.id === 'health'
                      ? 'from-green-400/10 to-emerald-400/10'
                      : 'from-purple-400/10 to-pink-400/10'
                  }`}></div>
                  
                  {/* Decorative Elements */}
                  <div className={`absolute top-4 right-4 w-16 h-16 rounded-full blur-xl transition-opacity duration-500 ${
                    hoveredCard === category.id ? 'opacity-30' : 'opacity-0'
                  } ${
                    category.id === 'stories' 
                      ? 'bg-pink-300'
                      : category.id === 'health'
                      ? 'bg-green-300'
                      : 'bg-purple-300'
                  }`}></div>
                </div>

                {/* Icon Container */}
                <div className="relative mb-6">
                  <div className={`inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-12 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-br from-pink-400 to-rose-500 shadow-lg'
                      : 'bg-gradient-to-br from-gray-100 to-gray-200 group-hover:from-pink-400 group-hover:to-rose-500'
                  }`}>
                    <span className={`text-3xl md:text-4xl transition-all duration-300 ${
                      selectedCategory === category.id ? 'scale-110' : 'group-hover:scale-110'
                    }`}>
                      {category.icon}
                    </span>
                  </div>
                  
                  {/* Pulsing Ring */}
                  <div className={`absolute inset-0 rounded-full transition-all duration-500 ${
                    selectedCategory === category.id || hoveredCard === category.id
                      ? 'ring-4 ring-pink-400/30 animate-pulse'
                      : ''
                  }`}></div>
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className={`text-2xl md:text-3xl font-bold mb-4 transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'text-pink-600'
                      : 'text-gray-900 group-hover:text-pink-600'
                  }`}>
                    {category.name}
                  </h3>
                  
                  <p className={`text-gray-600 leading-relaxed transition-all duration-300 ${
                    hoveredCard === category.id ? 'text-gray-700' : ''
                  }`}>
                    {category.description}
                  </p>
                  
                  {/* Selection Indicator */}
                  {selectedCategory === category.id && (
                    <div className="mt-4 flex items-center justify-center space-x-2 text-pink-600 animate-fade-in-up">
                      <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"></div>
                      <span className="text-sm font-semibold">Selected</span>
                      <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    </div>
                  )}
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 rounded-2xl transition-opacity duration-500 ${
                  hoveredCard === category.id 
                    ? 'opacity-100 shadow-2xl shadow-pink-500/25' 
                    : 'opacity-0'
                }`}></div>

                {/* Click Ripple Effect */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-r from-pink-400/20 to-rose-400/20 scale-0 group-active:scale-100 transition-transform duration-300 rounded-2xl`}></div>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Enhanced Bottom Section */}
        <div className="text-center mt-16 md:mt-20">
          <div className="fade-in-up" style={{ animationDelay: '0.8s' }}>
            <p className="text-lg text-gray-600 mb-8">
              Can't find what you're looking for?{' '}
              <span className="font-semibold text-pink-600">We're always adding new categories!</span>
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="btn-secondary group">
                <span className="flex items-center space-x-2">
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>Suggest a Category</span>
                </span>
              </button>
              
              <button className="btn-primary group">
                <span className="flex items-center space-x-2">
                  <svg className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <span>Browse All Stories</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative SVG */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full h-auto">
          <path d="M0 120L60 112.5C120 105 240 90 360 82.5C480 75 600 75 720 80C840 85 960 95 1080 97.5C1200 100 1320 95 1380 92.5L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z" fill="url(#category-wave-gradient)"/>
          <defs>
            <linearGradient id="category-wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF"/>
              <stop offset="50%" stopColor="#FDF2F8"/>
              <stop offset="100%" stopColor="#FFFFFF"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  )
}