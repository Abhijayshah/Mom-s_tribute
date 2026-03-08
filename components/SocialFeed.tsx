'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Instagram, Heart, MessageCircle, Share2, ExternalLink } from 'lucide-react'

interface SocialPost {
  id: string
  platform: 'instagram' | 'twitter' | 'facebook'
  content: string
  imageUrl: string
  likes: number
  comments: number
  timestamp: string
  url: string
  author: string
}

export default function SocialFeed() {
  const [posts, setPosts] = useState<SocialPost[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Mock social media posts
  const mockPosts: SocialPost[] = [
    {
      id: '1',
      platform: 'instagram',
      content: 'Beautiful story shared by @sarah_writes about her mother\'s unconditional love. The bond between a mother and child is truly magical ✨ #MothersLove #Inspiration',
      imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
      likes: 234,
      comments: 18,
      timestamp: '2024-05-10T10:30:00Z',
      url: 'https://instagram.com/p/example1',
      author: 'momstribute'
    },
    {
      id: '2',
      platform: 'instagram',
      content: 'Our community continues to grow! Thank you to all the amazing mothers sharing their stories 💕 Each story touches our hearts and reminds us of the power of maternal love.',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
      likes: 189,
      comments: 12,
      timestamp: '2024-05-09T15:45:00Z',
      url: 'https://instagram.com/p/example2',
      author: 'momstribute'
    },
    {
      id: '3',
      platform: 'instagram',
      content: 'Mental health awareness for mothers is so important. Thank you Dr. Lisa Chen for sharing your insights on maternal wellness 🧠💚 #MentalHealth #MotherhoodSupport',
      imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop',
      likes: 156,
      comments: 9,
      timestamp: '2024-05-08T09:20:00Z',
      url: 'https://instagram.com/p/example3',
      author: 'momstribute'
    },
    {
      id: '4',
      platform: 'instagram',
      content: 'Cooking with love, just like mom taught us 👩‍🍳❤️ Maria shares her heartwarming kitchen memories in our latest featured story.',
      imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
      likes: 201,
      comments: 15,
      timestamp: '2024-05-07T12:15:00Z',
      url: 'https://instagram.com/p/example4',
      author: 'momstribute'
    },
    {
      id: '5',
      platform: 'instagram',
      content: 'Working mothers are superheroes! 💪 Alexandra Kim\'s story about balancing career and motherhood resonates with so many of us. #WorkingMom #SuperMom',
      imageUrl: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=400&fit=crop',
      likes: 278,
      comments: 24,
      timestamp: '2024-05-06T14:30:00Z',
      url: 'https://instagram.com/p/example5',
      author: 'momstribute'
    },
    {
      id: '6',
      platform: 'instagram',
      content: 'Grandmother\'s wisdom spanning generations 👵💫 Rebecca Thompson beautifully captures the love that flows through families across time.',
      imageUrl: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=400&h=400&fit=crop',
      likes: 167,
      comments: 11,
      timestamp: '2024-05-05T16:45:00Z',
      url: 'https://instagram.com/p/example6',
      author: 'momstribute'
    }
  ]

  useEffect(() => {
    // Simulate API loading
    setTimeout(() => {
      setPosts(mockPosts)
      setIsLoading(false)
    }, 1500)
  }, [])

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date()
    const postTime = new Date(timestamp)
    const diffInHours = Math.floor((now.getTime() - postTime.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays}d ago`
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <div className="flex items-center justify-center space-x-3 mb-6">
          <Instagram className="w-8 h-8 text-pink-500" />
          <h3 className="text-2xl font-bold text-gray-900">Follow Our Journey</h3>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="aspect-square bg-gray-200 rounded-xl animate-pulse"></div>
          ))}
        </div>
        
        <div className="text-center mt-6">
          <div className="w-6 h-6 border-2 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-600 mt-2">Loading latest posts...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl">
            <Instagram className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Follow Our Journey</h3>
            <p className="text-gray-600">@momstribute on Instagram</p>
          </div>
        </div>
        
        <a
          href="https://instagram.com/momstribute"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary flex items-center space-x-2"
        >
          <Instagram className="w-4 h-4" />
          <span>Follow</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {posts.map((post, index) => (
          <div
            key={post.id}
            className={`group relative aspect-square rounded-xl overflow-hidden cursor-pointer hover-lift stagger-animation`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <Image
              src={post.imageUrl}
              alt="Instagram post"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex items-center space-x-6 text-white">
                  <div className="flex items-center space-x-2">
                    <Heart className="w-5 h-5" />
                    <span className="font-semibold">{post.likes}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MessageCircle className="w-5 h-5" />
                    <span className="font-semibold">{post.comments}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Platform indicator */}
            <div className="absolute top-2 right-2 p-1 bg-white/90 backdrop-blur-sm rounded-lg">
              <Instagram className="w-3 h-3 text-pink-500" />
            </div>
          </div>
        ))}
      </div>

      {/* Latest Post Highlight */}
      {posts.length > 0 && (
        <div className="border-t border-gray-200 pt-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Latest Post</h4>
          <div className="flex space-x-4">
            <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
              <Image
                src={posts[0].imageUrl}
                alt="Latest post"
                fill
                className="object-cover"
              />
            </div>
            
            <div className="flex-1">
              <p className="text-gray-700 text-sm leading-relaxed mb-3 line-clamp-3">
                {posts[0].content}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">{posts[0].likes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm">{posts[0].comments}</span>
                  </div>
                  <span className="text-sm">{formatTimeAgo(posts[0].timestamp)}</span>
                </div>
                
                <a
                  href={posts[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-600 hover:text-pink-700 transition-colors duration-200"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Statistics */}
      <div className="border-t border-gray-200 pt-6 mt-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-gray-900">1.2K</div>
            <div className="text-sm text-gray-600">Posts</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">25.6K</div>
            <div className="text-sm text-gray-600">Followers</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">847</div>
            <div className="text-sm text-gray-600">Following</div>
          </div>
        </div>
      </div>
    </div>
  )
} 