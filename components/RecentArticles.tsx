import Link from 'next/link'
import Image from 'next/image'
import { Clock, User, Heart, BookOpen, TrendingUp } from 'lucide-react'
import { Article } from '@/types'

interface RecentArticlesProps {
  articles: Article[]
  title?: string
  onLike?: (articleId: string) => void
  onView?: (articleId: string) => void
  likedArticles?: Set<string>
}

export default function RecentArticles({ 
  articles, 
  title = "Recent Articles", 
  onLike, 
  onView, 
  likedArticles = new Set() 
}: RecentArticlesProps) {
  const featuredArticle = articles[0]
  const otherArticles = articles.slice(1)

  return (
    <section id="stories" className="relative py-20 md:py-28 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50/30 via-white to-rose-50/20"></div>
      
      {/* Floating Background Elements */}
      <div className="absolute top-32 left-16 w-20 h-20 bg-gradient-to-br from-pink-200/30 to-rose-200/30 rounded-full blur-xl floating-animation"></div>
      <div className="absolute bottom-40 right-20 w-28 h-28 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-2xl animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Header */}
        <div className="text-center mb-16 slide-in-left">
          <div className="inline-block mb-4">
            <span className="px-6 py-3 bg-gradient-to-r from-pink-100 to-rose-100 text-pink-700 text-sm font-semibold rounded-full border border-pink-200/50 shadow-sm">
              📚 Latest Stories
            </span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 bg-clip-text text-transparent">
              {title}
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Heartwarming stories that celebrate the{' '}
            <span className="font-semibold text-pink-600">extraordinary</span> love of mothers
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Enhanced Main Content */}
          <div className="lg:w-2/3">
            {/* Featured Article */}
            {featuredArticle && (
              <div className="mb-12 fade-in-up">
                <div className="card-gradient p-2 hover-lift">
                  <article className="bg-white rounded-xl overflow-hidden">
                    <div className="relative h-64 md:h-80">
                      <Image
                        src={featuredArticle.imageUrl}
                        alt={featuredArticle.title}
                        fill
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                      
                      {/* Featured Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-semibold rounded-full shadow-lg">
                          <TrendingUp className="w-4 h-4 mr-2" />
                          Featured Story
                        </span>
                      </div>
                      
                      {/* Category Badge */}
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-pink-600 text-sm font-medium rounded-full">
                          {featuredArticle.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-8">
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 hover:text-pink-600 transition-colors duration-300">
                        {featuredArticle.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                        {featuredArticle.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-6 text-sm text-gray-500">
                          <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center">
                              <span className="text-white text-sm font-semibold">
                                {featuredArticle.authorName.charAt(0)}
                              </span>
                            </div>
                            <span className="font-medium">{featuredArticle.authorName}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{featuredArticle.readingTime} min read</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-gray-400 hover:text-pink-500 transition-colors duration-300 hover:scale-110 transform">
                            <Heart className="w-5 h-5" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-pink-500 transition-colors duration-300 hover:scale-110 transform">
                            <BookOpen className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                      
                      <Link 
                        href={`/articles/${featuredArticle.id}`}
                        className="btn-primary w-full sm:w-auto"
                      >
                        <span className="flex items-center justify-center space-x-2">
                          <span>Read Full Story</span>
                          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </span>
                      </Link>
                    </div>
                  </article>
                </div>
              </div>
            )}
            
            {/* Other Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {otherArticles.map((article, index) => (
                <article key={article.id} className={`card hover-lift stagger-animation`} style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="relative h-48 group">
                    <Image
                      src={article.imageUrl}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div className="absolute top-4 left-4">
                      <span className="inline-block px-3 py-1 bg-gradient-to-r from-pink-500/90 to-rose-500/90 backdrop-blur-sm text-white text-sm font-medium rounded-full">
                        {article.category}
                      </span>
                    </div>
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Link 
                        href={`/articles/${article.id}`}
                        className="bg-white/90 backdrop-blur-sm text-gray-900 px-6 py-3 rounded-full font-semibold transform scale-90 group-hover:scale-100 transition-transform duration-300 hover:bg-white"
                      >
                        Read Story
                      </Link>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-pink-600 transition-colors duration-300">
                      {article.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-semibold">
                              {article.authorName.charAt(0)}
                            </span>
                          </div>
                          <span className="font-medium">{article.authorName}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{article.readingTime} min</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        <button className="p-1 text-gray-400 hover:text-pink-500 transition-colors duration-300">
                          <Heart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          
          {/* Enhanced Sidebar */}
          <div className="lg:w-1/3">
            <div className="sticky top-32 space-y-8">
              {/* Author Profile Card */}
              <div className="card-gradient p-8 fade-in-up" style={{ animationDelay: '0.5s' }}>
                <div className="text-center">
                  <div className="relative inline-block mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center mx-auto shadow-lg">
                      <User className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✨</span>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Our Community
                  </h3>
                  <p className="text-pink-600 font-medium mb-4">
                    Celebrating motherhood together
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    We collect and share beautiful stories about mothers and the profound impact they have on our lives. Every story is a celebration of love, sacrifice, and strength.
                  </p>
                  
                  <button className="btn-secondary w-full group">
                    <span className="flex items-center justify-center space-x-2">
                      <Heart className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                      <span>Join Our Community</span>
                    </span>
                  </button>
                </div>
              </div>
              
              {/* Highlights Card */}
              <div className="card p-6 fade-in-up" style={{ animationDelay: '0.7s' }}>
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                  <span className="w-2 h-2 bg-pink-500 rounded-full animate-pulse"></span>
                  <span>Story Highlights</span>
                </h3>
                
                <ul className="space-y-4">
                  {[
                    { icon: '❤️', text: 'Personal stories of love and sacrifice', delay: '0.1s' },
                    { icon: '💚', text: 'Health and wellness insights', delay: '0.2s' },
                    { icon: '✨', text: 'Inspirational content for all', delay: '0.3s' },
                    { icon: '🌟', text: 'Community-driven submissions', delay: '0.4s' }
                  ].map((item, index) => (
                    <li key={index} className={`flex items-center space-x-3 p-3 rounded-xl hover:bg-pink-50/50 transition-all duration-300 hover:transform hover:translate-x-2 stagger-animation`} style={{ animationDelay: item.delay }}>
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-gray-600 text-sm">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Newsletter Signup */}
              <div className="card-gradient p-6 fade-in-up" style={{ animationDelay: '0.9s' }}>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Stay Connected 💌
                </h3>
                <p className="text-gray-600 text-sm mb-6">
                  Get the latest heartwarming stories delivered to your inbox every week.
                </p>
                
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-pink-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all duration-300"
                  />
                  <button className="btn-primary w-full">
                    Subscribe to Stories
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}