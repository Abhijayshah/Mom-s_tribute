'use client'

import { useState, useEffect, useMemo } from 'react'
import Hero from '@/components/Hero'
import CategorySection from '@/components/CategorySection'
import RecentArticles from '@/components/RecentArticles'
import SearchBar from '@/components/SearchBar'
import Navigation from '@/components/Navigation'
import SocialFeed from '@/components/SocialFeed'
import Footer from '@/components/Footer'
import { Article, Category, FilterOptions } from '@/types'
import articlesData from '@/data/articles.json'

export default function Home() {
  const [articles, setArticles] = useState<Article[]>(articlesData.articles)
  const [filteredArticles, setFilteredArticles] = useState<Article[]>(articlesData.articles)
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [currentFilters, setCurrentFilters] = useState<FilterOptions>({})
  const [likedArticles, setLikedArticles] = useState<Set<string>>(new Set())
  const [isLoading, setIsLoading] = useState(false)

  const categories: Category[] = articlesData.categories
  const featuredArticles = articles.filter(article => article.featured)

  // Advanced filtering and sorting logic
  const processedArticles = useMemo(() => {
    let filtered = [...articles]

    // Apply search query
    if (searchQuery) {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    // Apply category filter
    if (selectedCategory) {
      filtered = filtered.filter(article => 
        article.category.toLowerCase() === selectedCategory.toLowerCase()
      )
    }

    // Apply advanced filters
    if (currentFilters.tag) {
      filtered = filtered.filter(article =>
        article.tags.some(tag => tag.toLowerCase().includes(currentFilters.tag!.toLowerCase()))
      )
    }

    if (currentFilters.author) {
      filtered = filtered.filter(article =>
        article.authorName.toLowerCase().includes(currentFilters.author!.toLowerCase())
      )
    }

    // Apply sorting
    const sortBy = currentFilters.sortBy || 'date'
    const sortOrder = currentFilters.sortOrder || 'desc'

    filtered.sort((a, b) => {
      let comparison = 0

      switch (sortBy) {
        case 'date':
          comparison = new Date(a.submissionDate).getTime() - new Date(b.submissionDate).getTime()
          break
        case 'views':
          comparison = a.views - b.views
          break
        case 'likes':
          comparison = a.likes - b.likes
          break
        case 'comments':
          comparison = a.comments - b.comments
          break
        default:
          comparison = 0
      }

      return sortOrder === 'asc' ? comparison : -comparison
    })

    return filtered
  }, [articles, searchQuery, selectedCategory, currentFilters])

  useEffect(() => {
    setIsLoading(true)
    // Simulate API delay
    const timer = setTimeout(() => {
      setFilteredArticles(processedArticles)
      setIsLoading(false)
    }, 300)

    return () => clearTimeout(timer)
  }, [processedArticles])

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(selectedCategory === categoryId ? '' : categoryId)
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleFilterChange = (filters: FilterOptions) => {
    setCurrentFilters(filters)
  }

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId)
  }

  // Backend-like functionality for likes
  const handleLikeArticle = (articleId: string) => {
    setLikedArticles(prev => {
      const newLiked = new Set(prev)
      if (newLiked.has(articleId)) {
        newLiked.delete(articleId)
        // Update article likes count
        setArticles(prevArticles =>
          prevArticles.map(article =>
            article.id === articleId
              ? { ...article, likes: article.likes - 1 }
              : article
          )
        )
      } else {
        newLiked.add(articleId)
        // Update article likes count
        setArticles(prevArticles =>
          prevArticles.map(article =>
            article.id === articleId
              ? { ...article, likes: article.likes + 1 }
              : article
          )
        )
      }
      return newLiked
    })
  }

  // Simulate view count increment
  const handleArticleView = (articleId: string) => {
    setArticles(prevArticles =>
      prevArticles.map(article =>
        article.id === articleId
          ? { ...article, views: article.views + 1 }
          : article
      )
    )
  }

  return (
    <div className="min-h-screen">
      <Hero featuredArticles={featuredArticles} />
      
      {/* Advanced Navigation */}
      <Navigation
        categories={categories}
        activeCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        onFilterChange={handleFilterChange}
        totalArticles={filteredArticles.length}
      />
      
      <CategorySection 
        categories={categories}
        onCategorySelect={handleCategorySelect}
        selectedCategory={selectedCategory}
      />
      
      {/* Search Section */}
      <section className="py-8 bg-gradient-to-br from-gray-50 to-pink-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SearchBar 
              onSearch={handleSearch} 
              placeholder="Search stories, authors, or topics..." 
            />
            {searchQuery && (
              <div className="mt-4 inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-pink-200/50">
                <span className="text-gray-600">
                  Showing results for: <span className="font-semibold text-pink-600">&quot;{searchQuery}&quot;</span>
                </span>
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                >
                  ✕
                </button>
              </div>
            )}
            {selectedCategory && (
              <div className="mt-2 inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-pink-200/50">
                <span className="text-gray-600">
                  Category: <span className="font-semibold text-pink-600">{selectedCategory}</span>
                </span>
                <button
                  onClick={() => setSelectedCategory('')}
                  className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                >
                  ✕
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
      
      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Articles Section */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="space-y-8">
                <div className="text-center py-12">
                  <div className="w-8 h-8 border-2 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading amazing stories...</p>
                </div>
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="bg-gray-200 rounded-2xl h-64 animate-pulse"></div>
                ))}
              </div>
            ) : (
              <RecentArticles 
                articles={filteredArticles} 
                title={selectedCategory ? `${selectedCategory} Articles` : "Recent Articles"}
                onLike={handleLikeArticle}
                onView={handleArticleView}
                likedArticles={likedArticles}
              />
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            {/* Social Media Feed */}
            <SocialFeed />

            {/* Trending Topics */}
            <div className="card p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <span className="w-2 h-2 bg-pink-500 rounded-full animate-pulse"></span>
                <span>Trending Topics</span>
              </h3>
              
              <div className="space-y-3">
                {['motherhood', 'love', 'family', 'inspiration', 'health', 'career'].map((tag, index) => (
                  <button
                    key={tag}
                    onClick={() => setCurrentFilters(prev => ({ ...prev, tag }))}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-300 hover:bg-pink-50 hover:text-pink-600 stagger-animation ${
                      currentFilters.tag === tag ? 'bg-pink-50 text-pink-600 font-semibold' : 'text-gray-600'
                    }`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Community Stats */}
            <div className="card-gradient p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Community Stats</h3>
              
              <div className="space-y-4">
                {[
                  { label: 'Stories Shared', value: '500+', color: 'text-pink-600' },
                  { label: 'Community Members', value: '25.6K', color: 'text-rose-600' },
                  { label: 'Hearts Given', value: '89.2K', color: 'text-purple-600' },
                  { label: 'Comments', value: '12.4K', color: 'text-blue-600' }
                ].map((stat, index) => (
                  <div key={stat.label} className={`flex items-center justify-between p-3 bg-white/50 rounded-xl stagger-animation`} style={{ animationDelay: `${index * 0.1}s` }}>
                    <span className="text-gray-700 text-sm">{stat.label}</span>
                    <span className={`font-bold text-lg ${stat.color}`}>{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
              
              <div className="space-y-3">
                <button className="btn-primary w-full">
                  Share Your Story
                </button>
                <button className="btn-secondary w-full">
                  Join Community
                </button>
                <button className="btn-secondary w-full">
                  Subscribe Newsletter
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}