'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Heart, Mail, Instagram, Twitter, Facebook, Youtube, Send, MapPin, Linkedin, Github } from 'lucide-react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [subscribed, setSubscribed] = useState(false)

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsSubscribing(true)
    
    // Simulate API call
    setTimeout(() => {
      setSubscribed(true)
      setIsSubscribing(false)
      setEmail('')
    }, 1500)
  }

  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/abhijayshah74/', label: 'Instagram', color: 'hover:text-pink-500' },
    { icon: Twitter, href: 'https://x.com/abhijayshah74', label: 'Twitter', color: 'hover:text-blue-500' },
    { icon: Facebook, href: 'https://www.facebook.com/abhijayshah74', label: 'Facebook', color: 'hover:text-blue-600' },
    { icon: Youtube, href: 'https://www.youtube.com/channel/UCX8i_v1eL9VuLWG1fKwEXhw', label: 'YouTube', color: 'hover:text-red-500' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/abhijayshah/', label: 'LinkedIn', color: 'hover:text-cyan-400' },
    { icon: Github, href: 'https://github.com/Abhijayshah', label: 'GitHub', color: 'hover:text-gray-200' },
  ]

  const connectLinks = [
    {
      title: 'YouTube Channel Co-Founder (catcatchcode : abhijayshah.online)',
      href: 'https://www.youtube.com/channel/UCX8i_v1eL9VuLWG1fKwEXhw',
    },
    { title: 'Unofficial Instagram', href: 'https://www.instagram.com/abhijayshah74/' },
    { title: 'LinkedIn', href: 'https://www.linkedin.com/in/abhijayshah/' },
    { title: 'Github', href: 'https://github.com/Abhijayshah' },
    { title: 'FaceBook', href: 'https://www.facebook.com/abhijayshah74' },
    { title: 'Twitter', href: 'https://x.com/abhijayshah74' },
    { title: 'Reddit', href: 'https://www.reddit.com/user/Zestyclose-Pass-9556/' },
    { title: 'Mastodon', href: 'https://mastodon.social/@Abhijayshah' },
    { title: 'My Work & Portfolio', href: 'https://abhijayshah.online/' },
    { title: 'Website (For Career(CAT))', href: 'https://catcatchcode.online/' },
    { title: 'Website (For Soul (Satsang))', href: 'https://satsangvachansatsangseva.online/' },
  ]

  const footerLinks = {
    'Explore': [
      { name: 'All Stories', href: '/' },
      { name: 'Featured', href: '/featured' },
      { name: 'Categories', href: '/#categories' },
      { name: 'Authors', href: '/authors' },
    ],
    'Categories': [
      { name: 'Stories', href: '/?category=stories' },
      { name: 'Health', href: '/?category=health' },
      { name: 'Inspiration', href: '/?category=inspiration' },
      { name: 'Lifestyle', href: '/?category=lifestyle' },
    ],
    'Community': [
      { name: 'Submit Story', href: '/submit' },
      { name: 'Join Newsletter', href: '#newsletter' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'About Us', href: '/about' },
    ],
    'Support': [
      { name: 'Help Center', href: '/help' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Cookie Policy', href: '/cookies' },
    ],
  }

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-pink-900 text-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-rose-500/10 rounded-full blur-3xl floating-animation"></div>
        <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-purple-500/10 rounded-full blur-2xl animate-bounce-slow"></div>
      </div>

      <div className="relative z-10">
        {/* Newsletter Section */}
        <div className="border-b border-gray-700/50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full mb-6 pulse-glow">
                <Mail className="w-8 h-8 text-white" />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Stay Connected with Our{' '}
                <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                  Community
                </span>
              </h2>
              
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Get the latest heartwarming stories, exclusive content, and inspiring updates delivered straight to your inbox every week.
              </p>

              {!subscribed ? (
                <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
                  <div className="flex gap-3">
                    <div className="flex-1 relative">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="w-full px-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubscribing}
                      className="px-6 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-semibold hover:from-pink-600 hover:to-rose-600 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-300 disabled:opacity-50 hover:scale-105 hover:shadow-lg"
                    >
                      {isSubscribing ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        <Send className="w-6 h-6" />
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="max-w-md mx-auto p-6 bg-green-500/20 border border-green-400/30 rounded-xl backdrop-blur-sm">
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">✓</span>
                    </div>
                    <span className="text-green-300 font-semibold">Thank you for subscribing!</span>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-center space-x-6 mt-8">
                <span className="text-gray-400 text-sm">Follow us on social media:</span>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2 bg-white/10 backdrop-blur-sm rounded-lg ${social.color} transition-all duration-300 hover:scale-110 hover:bg-white/20`}
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
              {/* Brand Section */}
              <div className="lg:col-span-2">
                <Link href="/" className="inline-flex items-center space-x-3 mb-6">
                  <div className="relative">
                    <Heart className="h-10 w-10 text-pink-500" />
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
                      <span className="text-xs">✨</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                      Mom&apos;s Tribute
                    </span>
                    <p className="text-sm text-gray-400 -mt-1">Celebrating Love</p>
                  </div>
                </Link>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  A heartfelt platform dedicated to celebrating mothers and the incredible impact they have on our lives. Share stories, find inspiration, and connect with a community that honors motherhood.
                </p>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-gray-400">
                    <MapPin className="w-4 h-4 text-pink-400" />
                    <span className="text-sm">Virtual Community Worldwide</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-400">
                    <Mail className="w-4 h-4 text-pink-400" />
                    <span className="text-sm">hello@momstribute.com</span>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="text-sm font-semibold text-pink-300 mb-3">📱 CONNECT WITH ME:</h3>
                  <ul className="space-y-2">
                    {connectLinks.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-gray-300 hover:text-pink-300 hover:underline transition-colors duration-300"
                        >
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer Links */}
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h3 className="text-lg font-semibold text-white mb-4">{category}</h3>
                  <ul className="space-y-3">
                    {links.map((link, index) => (
                      <li key={index}>
                        <Link
                          href={link.href}
                          className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm hover:underline"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700/50 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-6">
                <p className="text-gray-400 text-sm">
                  © 2026 Mom&apos;s Tribute. All rights reserved.
                </p>
                <div className="flex items-center space-x-1 text-gray-400 text-sm">
                  <span>Made with</span>
                  <Heart className="w-4 h-4 text-pink-500 animate-pulse" />
                  <span>for mothers everywhere - by abhijayshah.online</span>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2 text-gray-400 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>System Status: All Good</span>
                </div>
                
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-gray-400 ${social.color} transition-colors duration-300`}
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
} 