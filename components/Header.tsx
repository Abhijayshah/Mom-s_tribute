'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, Heart, Sparkles } from 'lucide-react'
import SearchBar from './SearchBar'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'glass-morphism backdrop-blur-xl border-b border-white/20 shadow-xl' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Enhanced Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <Heart className="h-10 w-10 text-pink-600 group-hover:text-rose-500 transition-all duration-300 transform group-hover:scale-110" />
              <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-yellow-400 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 bg-clip-text text-transparent">
                Mom&apos;s Tribute
              </span>
              <span className="text-xs text-gray-500 -mt-1 group-hover:text-pink-400 transition-colors duration-300">
                Celebrating Love
              </span>
            </div>
          </Link>

          {/* Enhanced Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {['Home', 'Stories', 'Categories'].map((item, index) => (
              <Link 
                key={item}
                href={item === 'Home' ? '/' : `/#${item.toLowerCase()}`}
                className={`relative px-6 py-3 text-gray-700 hover:text-pink-600 font-medium transition-all duration-300 rounded-full hover:bg-pink-50/50 group slide-in-right`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="relative z-10">{item}</span>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400/20 to-rose-400/20 scale-0 group-hover:scale-100 transition-transform duration-300"></div>
              </Link>
            ))}
          </nav>

          {/* Enhanced Search Bar */}
          <div className="hidden lg:block slide-in-left">
            <SearchBar />
          </div>

          {/* Enhanced Mobile menu button */}
          <button
            className={`md:hidden relative p-3 rounded-xl transition-all duration-300 ${
              isMenuOpen 
                ? 'bg-pink-100 text-pink-600 rotate-90' 
                : 'hover:bg-gray-100 text-gray-600'
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="relative w-6 h-6">
              <Menu className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                isMenuOpen ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'
              }`} />
              <X className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                isMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'
              }`} />
            </div>
          </button>
        </div>

        {/* Enhanced Mobile Navigation */}
        <div className={`md:hidden transition-all duration-500 overflow-hidden ${
          isMenuOpen 
            ? 'max-h-96 opacity-100 pb-6' 
            : 'max-h-0 opacity-0 pb-0'
        }`}>
          <div className="glass-morphism rounded-2xl p-6 mt-4 border border-white/20">
            <div className="flex flex-col space-y-4">
              {['Home', 'Stories', 'Categories'].map((item, index) => (
                <Link 
                  key={item}
                  href={item === 'Home' ? '/' : `/#${item.toLowerCase()}`}
                  className={`text-gray-700 hover:text-pink-600 font-medium transition-all duration-300 p-3 rounded-xl hover:bg-pink-50/50 transform hover:translate-x-2 fade-in-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-pink-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span>{item}</span>
                  </span>
                </Link>
              ))}
              <div className="pt-4 border-t border-pink-100/50 fade-in-up" style={{ animationDelay: '0.4s' }}>
                <SearchBar />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-4 right-20 w-2 h-2 bg-pink-300 rounded-full animate-bounce-slow opacity-60"></div>
      <div className="absolute top-8 right-32 w-1 h-1 bg-rose-400 rounded-full floating-animation opacity-40"></div>
      <div className="absolute top-6 left-20 w-1.5 h-1.5 bg-purple-300 rounded-full animate-pulse opacity-50"></div>
    </header>
  )
}