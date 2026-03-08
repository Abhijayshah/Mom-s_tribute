'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Filter, SortAsc, SortDesc } from 'lucide-react'
import { Category, FilterOptions } from '@/types'

interface NavigationProps {
  categories: Category[]
  activeCategory?: string
  onCategoryChange: (categoryId: string) => void
  onFilterChange: (filters: FilterOptions) => void
  totalArticles: number
}

export default function Navigation({ 
  categories, 
  activeCategory, 
  onCategoryChange, 
  onFilterChange,
  totalArticles 
}: NavigationProps) {
  const [showFilters, setShowFilters] = useState(false)
  const [currentFilters, setCurrentFilters] = useState<FilterOptions>({})
  const [scrollPosition, setScrollPosition] = useState(0)

  const navigationItems = [
    { id: 'all', name: 'All Stories', icon: '🏠', color: 'gray' },
    ...categories
  ]

  // Smooth scroll for category navigation
  const scrollCategories = (direction: 'left' | 'right') => {
    const container = document.getElementById('category-nav')
    if (container) {
      const scrollAmount = 200
      const newPosition = direction === 'left' 
        ? container.scrollLeft - scrollAmount 
        : container.scrollLeft + scrollAmount
      container.scrollTo({ left: newPosition, behavior: 'smooth' })
    }
  }

  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    const newFilters = { ...currentFilters, [key]: value }
    setCurrentFilters(newFilters)
    onFilterChange(newFilters)
  }

  const clearFilters = () => {
    setCurrentFilters({})
    onFilterChange({})
  }

  return (
    <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Navigation */}
        <div className="relative flex items-center py-4">
          {/* Left Arrow */}
          <button
            onClick={() => scrollCategories('left')}
            className="absolute left-0 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>

          {/* Category Pills */}
          <div 
            id="category-nav"
            className="flex space-x-4 overflow-x-auto scrollbar-hide mx-12 scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {navigationItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => onCategoryChange(item.id === 'all' ? '' : item.id)}
                className={`flex-shrink-0 inline-flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 ${
                  (item.id === 'all' && !activeCategory) || activeCategory === item.id
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="whitespace-nowrap">{item.name}</span>
              </button>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scrollCategories('right')}
            className="absolute right-0 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-between py-3 border-t border-gray-100">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-600">
              {totalArticles} {totalArticles === 1 ? 'story' : 'stories'} found
            </span>
            
            {Object.keys(currentFilters).length > 0 && (
              <button
                onClick={clearFilters}
                className="text-sm text-pink-600 hover:text-pink-700 font-medium hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>

          <div className="flex items-center space-x-2">
            {/* Sort Options */}
            <select
              value={currentFilters.sortBy || 'date'}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            >
              <option value="date">Latest</option>
              <option value="views">Most Viewed</option>
              <option value="likes">Most Liked</option>
              <option value="comments">Most Discussed</option>
            </select>

            <button
              onClick={() => handleFilterChange('sortOrder', currentFilters.sortOrder === 'asc' ? 'desc' : 'asc')}
              className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              {currentFilters.sortOrder === 'asc' ? (
                <SortAsc className="w-4 h-4 text-gray-600" />
              ) : (
                <SortDesc className="w-4 h-4 text-gray-600" />
              )}
            </button>

            {/* Advanced Filters Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`inline-flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                showFilters
                  ? 'bg-pink-100 text-pink-700 border border-pink-200'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200'
              }`}
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Advanced Filters Panel */}
        {showFilters && (
          <div className="py-4 border-t border-gray-100 fade-in-up">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Tag Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags
                </label>
                <select
                  value={currentFilters.tag || ''}
                  onChange={(e) => handleFilterChange('tag', e.target.value)}
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                >
                  <option value="">All tags</option>
                  <option value="love">Love</option>
                  <option value="family">Family</option>
                  <option value="inspiration">Inspiration</option>
                  <option value="health">Health</option>
                  <option value="career">Career</option>
                  <option value="motherhood">Motherhood</option>
                </select>
              </div>

              {/* Author Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Author
                </label>
                <select
                  value={currentFilters.author || ''}
                  onChange={(e) => handleFilterChange('author', e.target.value)}
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                >
                  <option value="">All authors</option>
                  <option value="Sarah Johnson">Sarah Johnson</option>
                  <option value="Michael Chen">Michael Chen</option>
                  <option value="Dr. Emily Rodriguez">Dr. Emily Rodriguez</option>
                  <option value="Maria Gonzalez">Maria Gonzalez</option>
                </select>
              </div>

              {/* Reading Time Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reading Time
                </label>
                <select
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                >
                  <option value="">Any length</option>
                  <option value="quick">Quick read (1-3 min)</option>
                  <option value="medium">Medium (4-6 min)</option>
                  <option value="long">Long read (7+ min)</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Category indicators */}
      <div className="flex justify-center space-x-2 pb-2">
        {navigationItems.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === 0 ? 'bg-pink-400' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  )
} 