'use client'

import { useState, useRef, useEffect } from 'react'
import { Search, X, Sparkles } from 'lucide-react'

interface SearchBarProps {
  onSearch?: (query: string) => void
  placeholder?: string
}

export default function SearchBar({ onSearch, placeholder = "Search articles..." }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (onSearch && query.trim()) {
      setIsAnimating(true)
      onSearch(query.trim())
      setTimeout(() => setIsAnimating(false), 1000)
    }
  }

  const handleClear = () => {
    setQuery('')
    if (onSearch) {
      onSearch('')
    }
    inputRef.current?.focus()
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)
    
    // Real-time search with debouncing
    if (onSearch) {
      onSearch(value.trim())
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && e.ctrlKey) {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <form onSubmit={handleSubmit} className="relative group">
      <div className={`relative transition-all duration-300 ${
        isFocused ? 'transform scale-105' : ''
      }`}>
        {/* Enhanced Input Container */}
        <div className={`relative bg-white/90 backdrop-blur-sm rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
          isFocused 
            ? 'border-pink-400 shadow-lg shadow-pink-500/25 bg-white' 
            : 'border-gray-200/50 hover:border-pink-300 shadow-sm hover:shadow-md'
        }`}>
          {/* Search Icon */}
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
            <div className={`transition-all duration-300 ${
              isAnimating ? 'animate-spin' : ''
            }`}>
              <Search className={`w-5 h-5 transition-colors duration-300 ${
                isFocused ? 'text-pink-500' : 'text-gray-400'
              }`} />
            </div>
          </div>

          {/* Enhanced Input */}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleInputChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className="w-full pl-12 pr-20 py-4 bg-transparent text-gray-900 placeholder-gray-500 focus:outline-none text-base font-medium"
          />

          {/* Clear Button */}
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-12 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200 rounded-full hover:bg-gray-100"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Enhanced Submit Button */}
          <button
            type="submit"
            disabled={!query.trim()}
            className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-xl transition-all duration-300 ${
              query.trim()
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:from-pink-600 hover:to-rose-600 hover:scale-110 shadow-lg hover:shadow-pink-500/30'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Animated Background Gradient */}
          <div className={`absolute inset-0 bg-gradient-to-r from-pink-500/5 via-rose-500/5 to-purple-500/5 transition-opacity duration-300 ${
            isFocused ? 'opacity-100' : 'opacity-0'
          }`}></div>
        </div>

        {/* Focus Ring Effect */}
        <div className={`absolute inset-0 rounded-2xl transition-all duration-300 ${
          isFocused 
            ? 'ring-4 ring-pink-400/20 scale-105' 
            : 'scale-100'
        }`}></div>

        {/* Floating Sparkles */}
        {isFocused && (
          <>
            <Sparkles className="absolute -top-2 -right-2 w-4 h-4 text-pink-400 animate-bounce opacity-70" />
            <Sparkles className="absolute -bottom-2 -left-2 w-3 h-3 text-rose-400 animate-pulse opacity-60" />
            <Sparkles className="absolute -top-1 left-1/3 w-2 h-2 text-purple-400 animate-ping opacity-50" />
          </>
        )}
      </div>

      {/* Search Suggestions/Hints */}
      {isFocused && !query && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm rounded-xl border border-gray-200/50 shadow-lg p-4 z-20 fade-in-up">
          <div className="text-sm text-gray-600">
            <p className="font-semibold text-gray-800 mb-2">💡 Search Tips:</p>
            <ul className="space-y-1">
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-pink-400 rounded-full"></span>
                <span>Try keywords like "love", "sacrifice", "strength"</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-rose-400 rounded-full"></span>
                <span>Search by author names or story titles</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                <span>Use <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Ctrl + /</kbd> to focus search</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Search Results Indicator */}
      {query && (
        <div className="absolute top-full left-0 right-0 mt-1 text-center">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-pink-100/80 backdrop-blur-sm text-pink-700 text-xs font-medium rounded-full border border-pink-200/50">
            <div className="w-2 h-2 bg-pink-500 rounded-full animate-pulse"></div>
            <span>Searching{isAnimating ? '...' : ''}</span>
          </div>
        </div>
      )}
    </form>
  )
}