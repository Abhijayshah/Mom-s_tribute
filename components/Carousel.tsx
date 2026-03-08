'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Article } from '@/types'

interface CarouselProps {
  articles: Article[]
}

export default function Carousel({ articles }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const nextSlide = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentIndex((prevIndex) => 
      prevIndex === articles.length - 1 ? 0 : prevIndex + 1
    )
    setTimeout(() => setIsTransitioning(false), 500)
  }

  const prevSlide = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? articles.length - 1 : prevIndex - 1
    )
    setTimeout(() => setIsTransitioning(false), 500)
  }

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentIndex) return
    setIsTransitioning(true)
    setCurrentIndex(index)
    setTimeout(() => setIsTransitioning(false), 500)
  }

  useEffect(() => {
    if (!isAutoPlaying) return
    
    const autoNextSlide = () => {
      setCurrentIndex((prevIndex) => 
        prevIndex === articles.length - 1 ? 0 : prevIndex + 1
      )
    }
    const timer = setInterval(autoNextSlide, 5000)
    return () => clearInterval(timer)
  }, [articles.length, isAutoPlaying])

  if (!articles.length) return null

  return (
    <div className="relative h-[450px] md:h-[600px] lg:h-[700px] overflow-hidden rounded-3xl shadow-2xl">
      {/* Main Carousel Container */}
      <div className="relative h-full">
        {articles.map((article, index) => (
          <div
            key={article.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === currentIndex 
                ? 'opacity-100 scale-100' 
                : index === (currentIndex + 1) % articles.length
                ? 'opacity-0 scale-105 translate-x-full'
                : index === (currentIndex - 1 + articles.length) % articles.length
                ? 'opacity-0 scale-105 -translate-x-full'
                : 'opacity-0 scale-95'
            }`}
          >
            <div className="relative h-full group">
              {/* Enhanced Image with Parallax Effect */}
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  fill
                  className={`object-cover transition-transform duration-700 ${
                    index === currentIndex ? 'scale-100' : 'scale-110'
                  } group-hover:scale-105`}
                  priority={index === 0}
                />
              </div>
              
              {/* Enhanced Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent"></div>
              
              {/* Content Overlay */}
              <div className="absolute inset-0 flex items-end p-8 md:p-12 lg:p-16">
                <div className={`max-w-3xl transform transition-all duration-1000 ${
                  index === currentIndex 
                    ? 'translate-y-0 opacity-100' 
                    : 'translate-y-8 opacity-0'
                }`}>
                  {/* Category Badge */}
                  <div className="mb-4">
                    <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-pink-500/90 to-rose-500/90 backdrop-blur-sm text-white text-sm font-semibold rounded-full border border-white/20 shadow-lg hover:scale-105 transition-transform duration-300">
                      <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
                      {article.category}
                    </span>
                  </div>
                  
                  {/* Title */}
                  <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                    <span className="inline-block hover:text-pink-200 transition-colors duration-300">
                      {article.title}
                    </span>
                  </h2>
                  
                  {/* Excerpt */}
                  <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed opacity-90 max-w-2xl">
                    {article.excerpt}
                  </p>
                  
                  {/* Enhanced CTA */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <Link 
                      href={`/articles/${article.id}`} 
                      className="group relative inline-flex items-center space-x-3 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 border border-white/20 hover:border-white/40 hover:scale-105 hover:shadow-2xl"
                    >
                      <span>Read Full Story</span>
                      <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                      
                      {/* Hover Effect */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500/20 to-rose-500/20 scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                    </Link>
                    
                    {/* Author Info */}
                    <div className="flex items-center space-x-3 text-white/80">
                      <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-white">
                          {article.authorName.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium">{article.authorName}</p>
                        <p className="text-xs opacity-75">{article.readingTime} min read</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Navigation Controls */}
      <div className="absolute top-1/2 -translate-y-1/2 left-6 right-6 flex justify-between pointer-events-none">
        <button
          onClick={prevSlide}
          disabled={isTransitioning}
          className="group pointer-events-auto w-14 h-14 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white rounded-full transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed border border-white/20 hover:border-white/40"
        >
          <ChevronLeft className="w-6 h-6 mx-auto group-hover:-translate-x-0.5 transition-transform duration-300" />
        </button>
        
        <button
          onClick={nextSlide}
          disabled={isTransitioning}
          className="group pointer-events-auto w-14 h-14 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white rounded-full transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed border border-white/20 hover:border-white/40"
        >
          <ChevronRight className="w-6 h-6 mx-auto group-hover:translate-x-0.5 transition-transform duration-300" />
        </button>
      </div>

      {/* Enhanced Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center space-x-3">
        {articles.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            disabled={isTransitioning}
            className={`group transition-all duration-300 disabled:cursor-not-allowed ${
              index === currentIndex
                ? 'w-12 h-3 bg-white rounded-full'
                : 'w-3 h-3 bg-white/50 hover:bg-white/75 rounded-full hover:scale-125'
            }`}
          >
            <span className="sr-only">Go to slide {index + 1}</span>
          </button>
        ))}
      </div>

      {/* Auto-play Control */}
      <div className="absolute top-6 right-6">
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className="group w-12 h-12 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white rounded-full transition-all duration-300 hover:scale-110 border border-white/20 hover:border-white/40"
        >
          {isAutoPlaying ? (
            <Pause className="w-5 h-5 mx-auto group-hover:scale-110 transition-transform duration-300" />
          ) : (
            <Play className="w-5 h-5 mx-auto ml-0.5 group-hover:scale-110 transition-transform duration-300" />
          )}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
        <div 
          className="h-full bg-gradient-to-r from-pink-400 to-rose-500 transition-all duration-300"
          style={{ 
            width: `${((currentIndex + 1) / articles.length) * 100}%` 
          }}
        ></div>
      </div>

      {/* Loading Overlay */}
      {isTransitioning && (
        <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px] flex items-center justify-center z-10">
          <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  )
}