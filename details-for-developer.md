# 📚 Mom's Tribute Blog - Developer Documentation

> **Last Updated:** March 8, 2026  
> **Version:** 1.0.0  
> **Documentation Maintainer:** Development Team

---

## 📋 Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [File Structure](#3-file-structure)
4. [Key Components](#4-key-components)
5. [Routing Structure](#5-routing-structure)
6. [API Endpoints](#6-api-endpoints)
7. [Styling System](#7-styling-system)
8. [State Management](#8-state-management)
9. [Environment Variables](#9-environment-variables)
10. [Scripts & Commands](#10-scripts--commands)
11. [Dependencies](#11-dependencies)
12. [Deployment](#12-deployment)
13. [Data Structure](#13-data-structure)
14. [Performance Optimizations](#14-performance-optimizations)
15. [Future Enhancements](#15-future-enhancements)

---

## 1. PROJECT OVERVIEW

### Project Name
**Mom's Tribute Blog** (mothers-day-blog)

### Description
A heartfelt, feature-rich blog platform celebrating mothers worldwide through stories, articles, and community-submitted content. The platform showcases personal tributes, health information, inspirational stories, and lifestyle content related to motherhood.

### Main Purpose
- Provide a safe, beautiful space for sharing maternal stories and tributes
- Build a community around celebrating motherhood
- Offer categorized content covering various aspects of motherhood
- Enable easy discovery through search and filtering capabilities

### Target Audience
- Individuals wanting to honor their mothers
- People seeking inspirational motherhood stories
- Writers and content creators focused on family topics
- Communities celebrating maternal figures

### Key Features
- ✅ Responsive carousel showcasing featured articles
- ✅ Advanced search and filtering system
- ✅ Category-based navigation
- ✅ Dynamic article pages with related content
- ✅ Real-time client-side filtering
- ✅ Social media integration display
- ✅ Newsletter subscription
- ✅ Smooth animations and transitions
- ✅ Mobile-first responsive design

---

## 2. TECH STACK

### Frontend Framework
- **Next.js 14.0.4** - React framework with App Router
- **React 18** - UI library (client-side rendering)
- **TypeScript 5** - Type safety and better DX

### Styling
- **Tailwind CSS 3.3.0** - Utility-first CSS framework
- **PostCSS 8** - CSS transformation
- **Autoprefixer 10.0.1** - Automatic vendor prefixes
- **Custom CSS Animations** - Enhanced UI/UX
- **Google Fonts** - Inter (body), Playfair Display (headings)

### UI Components & Icons
- **lucide-react 0.294.0** - Modern icon library (Tree-shakeable)
- Icons used: Heart, Search, Menu, Clock, User, Calendar, Arrow icons, etc.

### Backend/Data
- **Static JSON Data** - Article data stored in `/data/articles.json`
- **No Database** - Currently file-based (future: API integration planned)
- **Next.js Image Optimization** - Automatic image optimization

### Build Tools
- **SWC** - Fast Rust-based compiler (Next.js built-in)
- **Turbopack** - Next-generation bundler (dev mode)
- **Webpack** - Production bundler

### Package Manager
- **npm** - Default package manager

### Deployment
- **Vercel** - Primary deployment platform (optimized for Next.js)
- **GitHub** - Version control and CI/CD source
- Compatible with: Netlify, Railway, Render, Docker

### Development Tools
- **ESLint 8** - Code linting (eslint-config-next)
- **TypeScript Compiler** - Type checking
- **Next.js Dev Server** - Hot module replacement

---

## 3. FILE STRUCTURE

```
My-Mom-Blog-web-app-main/
│
├── app/                                    # Next.js 14 App Router directory
│   ├── articles/
│   │   └── [id]/
│   │       └── page.tsx                    # Dynamic article detail pages [Server Component]
│   ├── globals.css                         # Global styles, Tailwind imports, custom animations
│   ├── layout.tsx                          # Root layout wrapper (includes Header, metadata)
│   └── page.tsx                            # Home page [Client Component - 'use client']
│
├── components/                             # Reusable React components
│   ├── Carousel.tsx                        # Featured articles carousel with auto-play
│   ├── CategorySection.tsx                 # Interactive category cards with hover effects
│   ├── Footer.tsx                          # Full footer with newsletter, social links
│   ├── Header.tsx                          # Fixed header with navigation and search
│   ├── Hero.tsx                            # Hero section with gradient backgrounds
│   ├── Navigation.tsx                      # Sticky category navigation with filters
│   ├── RecentArticles.tsx                  # Article grid/list with featured article
│   ├── SearchBar.tsx                       # Search input with real-time filtering
│   └── SocialFeed.tsx                      # Mock social media feed display
│
├── data/                                   # Static data files
│   └── articles.json                       # All article content, categories, metadata
│
├── types/                                  # TypeScript type definitions
│   └── index.ts                            # All interfaces and types (Article, Category, etc.)
│
├── public/                                 # Static assets (images, fonts, icons)
│   └── [static files]                      # Served at root level
│
├── .env.example                            # Environment variables template
├── .gitignore                              # Git ignore rules (node_modules, .next, etc.)
├── next.config.js                          # Next.js configuration (images, build settings)
├── next-env.d.ts                           # Next.js TypeScript declarations
├── package.json                            # Dependencies and scripts
├── postcss.config.js                       # PostCSS plugins (Tailwind, Autoprefixer)
├── README.md                               # Project documentation (setup, deployment)
├── tailwind.config.js                      # Tailwind CSS customization (colors, plugins)
├── tsconfig.json                           # TypeScript compiler configuration
├── vercel.json                             # Vercel deployment settings
└── details-for-developer.md                # This comprehensive developer guide
```

### Directory Explanations

#### `/app` Directory
The core of Next.js 14 App Router. Each `page.tsx` becomes a route automatically.
- **Server Components by default** (better performance, smaller bundle)
- **Client Components** marked with `'use client'` directive (for interactivity)

#### `/components` Directory
All reusable UI components. Each is a self-contained React functional component with TypeScript props.

#### `/data` Directory
Currently stores static JSON data. Will be replaced with API calls in future versions.

#### `/types` Directory
Centralized TypeScript type definitions for type safety across the application.

---

## 4. KEY COMPONENTS

### 4.1 Header Component
**File:** `components/Header.tsx`  
**Type:** Client Component (`'use client'`)

**Purpose:**  
Fixed navigation header with branding, menu items, search bar, and mobile menu toggle.

**Props:** None (self-contained)

**Features:**
- Sticky header with scroll-based styling
- Glass morphism effect when scrolled
- Responsive mobile hamburger menu
- Integrated SearchBar component
- Smooth animations and transitions
- Logo with Heart and Sparkles icons

**State:**
```typescript
const [isMenuOpen, setIsMenuOpen] = useState(false)  // Mobile menu toggle
const [isScrolled, setIsScrolled] = useState(false)  // Scroll detection
```

**Dependencies:**
- `lucide-react`: Menu, X, Heart, Sparkles icons
- `next/link`: Client-side navigation
- `SearchBar` component

---

### 4.2 Hero Component
**File:** `components/Hero.tsx`  
**Type:** Client Component

**Purpose:**  
Main landing section with headline, CTA buttons, statistics, and featured articles carousel.

**Props:**
```typescript
interface HeroProps {
  featuredArticles: Article[]  // Array of featured articles to display
}
```

**Features:**
- Animated gradient backgrounds
- Floating decorative SVG elements
- Dynamic statistics display (500+ Stories, 50K+ Hearts, 25+ Countries)
- Integrated Carousel component
- CTA buttons with hover effects
- Shimmer text effect on "Mothers"

**Dependencies:**
- `Carousel` component
- `Article` type from `/types`

---

### 4.3 Carousel Component
**File:** `components/Carousel.tsx`  
**Type:** Client Component

**Purpose:**  
Auto-playing carousel showcasing featured articles with navigation controls.

**Props:**
```typescript
interface CarouselProps {
  articles: Article[]  // Featured articles to display in carousel
}
```

**Features:**
- Auto-play with 5-second interval
- Manual navigation (previous/next buttons)
- Dot indicators with click navigation
- Play/Pause toggle
- Smooth CSS transitions
- Image parallax effect on hover
- Gradient overlays for text readability
- Responsive design (450px mobile, 600px tablet, 700px desktop)

**State:**
```typescript
const [currentIndex, setCurrentIndex] = useState(0)        // Current slide index
const [isAutoPlaying, setIsAutoPlaying] = useState(true)   // Auto-play toggle
const [isTransitioning, setIsTransitioning] = useState(false)  // Prevent rapid clicks
```

**Key Functions:**
- `nextSlide()`: Navigate to next slide
- `prevSlide()`: Navigate to previous slide
- `goToSlide(index)`: Jump to specific slide
- `useEffect`: Auto-play timer management

---

### 4.4 CategorySection Component
**File:** `components/CategorySection.tsx`  
**Type:** Client Component

**Purpose:**  
Interactive category cards for filtering articles by category.

**Props:**
```typescript
interface CategorySectionProps {
  categories: Category[]                         // Available categories
  onCategorySelect?: (categoryId: string) => void  // Callback when category selected
  selectedCategory?: string                       // Currently selected category ID
}
```

**Features:**
- Interactive hover effects
- Visual feedback for selected category
- Gradient backgrounds per category
- Icon display for each category
- Smooth transitions and animations
- Staggered fade-in animations

**State:**
```typescript
const [hoveredCard, setHoveredCard] = useState<string | null>(null)
```

**Category Colors:**
- Stories: Pink/Rose gradient
- Health: Green/Emerald gradient
- Inspiration: Purple/Pink gradient

---

### 4.5 RecentArticles Component
**File:** `components/RecentArticles.tsx`  
**Type:** Client Component

**Purpose:**  
Displays article grid with featured article highlight and metadata.

**Props:**
```typescript
interface RecentArticlesProps {
  articles: Article[]                   // Articles to display
  title?: string                        // Section title (default: "Recent Articles")
  onLike?: (articleId: string) => void  // Like handler
  onView?: (articleId: string) => void  // View tracker
  likedArticles?: Set<string>           // Set of liked article IDs
}
```

**Features:**
- Featured article with prominent display
- Article grid layout (responsive)
- Article metadata display (author, date, reading time, views, likes, comments)
- Author avatars
- Category badges
- Interactive like/share buttons
- Truncated excerpts with "line-clamp"
- Hover effects and transitions

**Layout:**
- Featured article: Full-width, large image
- Other articles: Grid (1 column mobile, 2-3 columns desktop)
- Sidebar: Author profile, highlights, trending tags

---

### 4.6 SearchBar Component
**File:** `components/SearchBar.tsx`  
**Type:** Client Component

**Purpose:**  
Search input with real-time filtering and keyboard shortcuts.

**Props:**
```typescript
interface SearchBarProps {
  onSearch?: (query: string) => void     // Search callback (debounced)
  placeholder?: string                   // Input placeholder text
}
```

**Features:**
- Real-time search (no submit required)
- Debounced search execution
- Clear button (X icon)
- Focus state styling
- Keyboard shortcut: `Ctrl + /` to focus
- Glass morphism design
- Search icon animation
- Accessibility features

**State:**
```typescript
const [query, setQuery] = useState('')
const [isFocused, setIsFocused] = useState(false)
const [isAnimating, setIsAnimating] = useState(false)
```

---

### 4.7 Navigation Component
**File:** `components/Navigation.tsx`  
**Type:** Client Component

**Purpose:**  
Sticky category navigation bar with horizontal scrolling and filter options.

**Props:**
```typescript
interface NavigationProps {
  categories: Category[]                          // Available categories
  activeCategory?: string                         // Currently active category
  onCategoryChange: (categoryId: string) => void  // Category change handler
  onFilterChange: (filters: FilterOptions) => void  // Filter change handler
  totalArticles: number                           // Total article count
}
```

**Features:**
- Sticky positioning below header (`top-20`)
- Horizontal scroll with arrow buttons
- Smooth scroll behavior
- Filter dropdown (sort by date, views, likes, comments)
- Active category highlighting
- Pill-style category buttons
- Glass morphism background

**State:**
```typescript
const [showFilters, setShowFilters] = useState(false)
const [currentFilters, setCurrentFilters] = useState<FilterOptions>({})
```

---

### 4.8 Footer Component
**File:** `components/Footer.tsx`  
**Type:** Client Component

**Purpose:**  
Comprehensive footer with newsletter, links, social media, and legal information.

**Props:** None

**Features:**
- Newsletter subscription form (simulated API call)
- Social media links (Instagram, Twitter, Facebook, YouTube)
- Multiple link sections (Explore, Categories, Community, Support)
- Contact information display
- Animated background elements
- Copyright notice
- Gradient background

**State:**
```typescript
const [email, setEmail] = useState('')
const [isSubscribing, setIsSubscribing] = useState(false)
const [subscribed, setSubscribed] = useState(false)
```

**Link Sections:**
- **Explore**: All Stories, Featured, Categories, Authors
- **Categories**: Stories, Health, Inspiration, Lifestyle
- **Community**: Submit Story, Newsletter, Contact, About
- **Support**: Help Center, Privacy Policy, Terms, Cookies

---

### 4.9 SocialFeed Component
**File:** `components/SocialFeed.tsx`  
**Type:** Client Component

**Purpose:**  
Display mock social media posts from the platform's Instagram account.

**Props:** None (uses internal mock data)

**Features:**
- Mock Instagram post grid
- Post metadata (likes, comments, timestamps)
- External link to social media
- Loading state simulation
- Responsive grid layout
- Hover effects on posts

**State:**
```typescript
const [posts, setPosts] = useState<SocialPost[]>([])
const [isLoading, setIsLoading] = useState(true)
```

**Data Structure:**
```typescript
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
```

---

## 5. ROUTING STRUCTURE

### Next.js 14 App Router

Next.js 14 uses file-system-based routing in the `/app` directory.

### Available Routes

#### 5.1 Home Page
- **Route:** `/`
- **File:** `app/page.tsx`
- **Type:** Client Component (`'use client'`)
- **Description:** Main landing page with all sections
- **Sections:**
  - Header (fixed)
  - Hero with Carousel
  - Category Section
  - Recent Articles
  - Social Feed
  - Footer

**Features:**
- Advanced filtering logic (search, category, tags, author)
- State management (articles, filters, likes)
- Real-time client-side filtering
- Article sorting (date, views, likes, comments)

---

#### 5.2 Article Detail Pages
- **Route:** `/articles/[id]`
- **File:** `app/articles/[id]/page.tsx`
- **Type:** Server Component (default)
- **Dynamic Parameter:** `id` (article ID from JSON data)

**Props:**
```typescript
interface ArticlePageProps {
  params: {
    id: string  // Dynamic route parameter
  }
}
```

**Features:**
- Full article content display
- Hero image with overlay
- Article metadata (author, date, reading time)
- Back to home link
- Related articles section (same category, max 3)
- Responsive typography
- 404 handling with `notFound()`

**Data Fetching:**
```typescript
const article = articlesData.articles.find(a => a.id === params.id)
if (!article) {
  notFound()  // Shows Next.js 404 page
}
```

---

### Dynamic Routes Explanation

**Pattern:** `[id]` - Square brackets indicate a dynamic segment  
**Example URLs:**
- `/articles/1` → Article with ID "1"
- `/articles/2` → Article with ID "2"
- `/articles/999` → 404 if not found

### Route Behavior

- **Static Generation:** Article pages are statically generated at build time
- **404 Handling:** Invalid IDs automatically show 404 page
- **SEO-Friendly:** Each article gets its own URL

### Future Routes (Planned)

```
/featured              # Featured articles only
/authors               # Author directory
/authors/[id]          # Author profile pages
/submit                # Story submission form
/contact               # Contact page
/about                 # About page
/privacy               # Privacy policy
/terms                 # Terms of service
```

---

## 6. API ENDPOINTS

### Current State: No API Endpoints

This project currently uses **static JSON data** stored in `/data/articles.json`. All data is bundled at build time.

### Data Access Pattern

```typescript
// Import static JSON data
import articlesData from '@/data/articles.json'

// Access articles array
const articles = articlesData.articles  // Article[]

// Access categories array
const categories = articlesData.categories  // Category[]
```

### Future API Integration (Planned)

When migrating to a backend API, the following endpoints are recommended:

#### 6.1 Articles API

**GET** `/api/articles`
- **Description:** Fetch all articles with optional filtering
- **Query Parameters:**
  - `category` (string): Filter by category ID
  - `tag` (string): Filter by tag
  - `author` (string): Filter by author name
  - `search` (string): Search query
  - `sortBy` (string): 'date' | 'views' | 'likes' | 'comments'
  - `sortOrder` (string): 'asc' | 'desc'
  - `limit` (number): Results per page
  - `offset` (number): Pagination offset
- **Response:**
```typescript
{
  articles: Article[],
  total: number,
  page: number,
  hasMore: boolean
}
```

**GET** `/api/articles/[id]`
- **Description:** Fetch single article by ID
- **Response:** `Article` object or 404

**POST** `/api/articles`
- **Description:** Submit new article (requires auth)
- **Body:** Article data
- **Response:** Created article with ID

**PUT** `/api/articles/[id]`
- **Description:** Update article (requires auth)
- **Body:** Updated article data

**DELETE** `/api/articles/[id]`
- **Description:** Delete article (requires admin auth)

---

#### 6.2 Categories API

**GET** `/api/categories`
- **Description:** Fetch all categories
- **Response:** `Category[]`

---

#### 6.3 Newsletter API

**POST** `/api/newsletter/subscribe`
- **Description:** Subscribe to newsletter
- **Body:**
```typescript
{
  email: string
}
```
- **Response:**
```typescript
{
  success: boolean,
  message: string
}
```

---

#### 6.4 Engagement API

**POST** `/api/articles/[id]/like`
- **Description:** Like an article
- **Response:** Updated like count

**POST** `/api/articles/[id]/view`
- **Description:** Track article view
- **Response:** Updated view count

**POST** `/api/articles/[id]/comment`
- **Description:** Add comment to article
- **Body:** Comment data

---

### Authentication Requirements (Future)

- **Public Endpoints:** GET articles, GET categories
- **Authenticated Endpoints:** POST articles, POST comments, POST likes
- **Admin Endpoints:** PUT articles, DELETE articles

**Recommended Auth:** NextAuth.js with JWT tokens

---

## 7. STYLING SYSTEM

### Framework: Tailwind CSS 3.3.0

Utility-first CSS framework with custom configuration and extensions.

### Configuration File
**File:** `tailwind.config.js`

```javascript
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        pink: {
          50: '#fdf2f8',
          // ... full pink color palette
          900: '#831843',
        },
      },
    },
  },
  plugins: [],
}
```

### Global Styles
**File:** `app/globals.css`

#### Imports
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
@import url('https://fonts.googleapis.com/css2?family=Inter...');
```

#### Base Styles
```css
@layer base {
  html {
    scroll-behavior: smooth;  /* Smooth scrolling for anchor links */
  }
  
  body {
    @apply bg-gradient-to-br from-gray-50 via-white to-pink-50 text-gray-900;
    font-family: 'Inter', sans-serif;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Playfair Display', serif;  /* Elegant headings */
  }
}
```

---

### Custom Component Classes

#### Buttons

**Primary Button** (`.btn-primary`):
```css
.btn-primary {
  @apply relative bg-gradient-to-r from-pink-600 to-rose-600 
         hover:from-pink-700 hover:to-rose-700 
         text-white font-semibold py-3 px-8 rounded-full 
         transition-all duration-300 transform hover:scale-105 
         hover:shadow-lg overflow-hidden;
}
```
- Gradient background (pink to rose)
- Hover shimmer effect (pseudo-element)
- Scale transform on hover
- Rounded pill shape

**Secondary Button** (`.btn-secondary`):
```css
.btn-secondary {
  @apply relative bg-white/80 backdrop-blur-sm hover:bg-white 
         text-gray-900 font-semibold py-3 px-8 rounded-full 
         border border-gray-200/50 
         transition-all duration-300 transform hover:scale-105 
         hover:shadow-lg hover:border-pink-200;
}
```
- Glass morphism effect
- Border color change on hover
- Maintains scale animation

---

#### Cards

**Standard Card** (`.card`):
```css
.card {
  @apply bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm 
         hover:shadow-xl transition-all duration-500 overflow-hidden 
         border border-white/20 transform hover:-translate-y-2;
}
```
- Subtle backdrop blur
- Lift animation on hover
- Smooth shadow transition

**Gradient Card** (`.card-gradient`):
```css
.card-gradient {
  @apply bg-gradient-to-br from-white to-pink-50/30 rounded-2xl 
         shadow-sm hover:shadow-xl transition-all duration-500 
         overflow-hidden border border-pink-100/50 
         transform hover:-translate-y-2 hover:scale-105;
}
```
- Gradient background
- Dual transform (translate + scale)

---

#### Text Styles

**Hero Text** (`.hero-text`):
```css
.hero-text {
  @apply bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 
         bg-clip-text text-transparent;
}
```
- Triple-color gradient
- Text clipping for gradient effect

**Glass Morphism** (`.glass-morphism`):
```css
.glass-morphism {
  @apply bg-white/10 backdrop-blur-xl border border-white/20;
}
```
- Used for header and overlays
- Semi-transparent with blur

---

### Custom Animations

#### Defined in `globals.css`:

```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes floating {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}
```

#### Animation Classes:

```css
.fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
}

.slide-in-right {
  animation: slideInRight 0.8s ease-out forwards;
}

.slide-in-left {
  animation: slideInLeft 0.8s ease-out forwards;
}

.floating-animation {
  animation: floating 6s ease-in-out infinite;
}

.text-shimmer {
  background: linear-gradient(90deg, ...);
  background-size: 1000px 100%;
  animation: shimmer 3s linear infinite;
}
```

---

### Typography

**Fonts:**
- **Body Text:** Inter (Google Fonts) - weights 300-900
- **Headings:** Playfair Display (Google Fonts) - weights 400-900

**Usage:**
```tsx
<h1 className="text-5xl md:text-7xl font-bold">
  {/* Uses Playfair Display automatically */}
</h1>

<p className="text-lg text-gray-600">
  {/* Uses Inter by default */}
</p>
```

---

### Responsive Breakpoints

Tailwind's default breakpoints (used throughout):

```css
/* Mobile First */
sm: 640px   /* Small tablets */
md: 768px   /* Tablets */
lg: 1024px  /* Small laptops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Large screens */
```

**Usage Example:**
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* 1 column mobile, 2 tablet, 3 desktop */}
</div>
```

---

### Color Palette

**Extended Pink Shades** (defined in tailwind.config.js):
- `pink-50` → `pink-900`: Full spectrum for consistent theming

**Gradient Combinations:**
- `from-pink-600 to-rose-600`: Primary buttons, highlights
- `from-pink-200 to-rose-300`: Decorative elements
- `from-pink-600 via-rose-600 to-purple-600`: Hero text

---

### Utility Extensions

**Custom Utilities:**
```css
.scrollbar-hide {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
```
Usage: Horizontal category navigation

---

### Design Principles

1. **Glass Morphism:** Subtle transparency with backdrop blur
2. **Gradient Overlays:** Enhance readability on images
3. **Smooth Transitions:** All interactions use 300-500ms duration
4. **Micro-animations:** Enhance user feedback (hover, click, scroll)
5. **Consistent Spacing:** 4px/8px base unit system
6. **Shadow Hierarchy:** `shadow-sm` → `shadow-xl` for depth

---

## 8. STATE MANAGEMENT

### Approach: React Hooks + Component State

No external state management library (Redux, Zustand, etc.) is used. State is managed with **React's built-in hooks**.

### Home Page State (`app/page.tsx`)

**Primary State:**
```typescript
const [articles, setArticles] = useState<Article[]>(articlesData.articles)
const [filteredArticles, setFilteredArticles] = useState<Article[]>(articlesData.articles)
const [selectedCategory, setSelectedCategory] = useState<string>('')
const [searchQuery, setSearchQuery] = useState<string>('')
const [currentFilters, setCurrentFilters] = useState<FilterOptions>({})
const [likedArticles, setLikedArticles] = useState<Set<string>>(new Set())
const [isLoading, setIsLoading] = useState(false)
```

**Derived State (useMemo):**
```typescript
const processedArticles = useMemo(() => {
  // Complex filtering logic
  // 1. Apply search query
  // 2. Apply category filter
  // 3. Apply advanced filters (tag, author)
  // 4. Apply sorting (date, views, likes, comments)
  return filtered
}, [articles, searchQuery, selectedCategory, currentFilters])
```

**Why useMemo?**
- Prevents unnecessary recalculations
- Filtering/sorting only runs when dependencies change
- Improves performance with large article lists

---

### Component State Pattern

**Local vs Lifted State:**

- **Local State:** Component-specific UI state (hover, focus, open/closed)
- **Lifted State:** Shared state passed as props from parent

**Example - SearchBar:**
```typescript
// Local state (internal UI)
const [isFocused, setIsFocused] = useState(false)

// Callback to parent (lifted state)
onSearch?.(query)  // Parent manages search results
```

---

### State Update Patterns

**Filtering Logic:**
```typescript
useEffect(() => {
  setIsLoading(true)
  const timer = setTimeout(() => {
    setFilteredArticles(processedArticles)
    setIsLoading(false)
  }, 300)
  return () => clearTimeout(timer)
}, [processedArticles])
```
- Debounced updates (300ms delay)
- Loading state for UX feedback
- Cleanup to prevent memory leaks

---

### Event Handlers

**Category Selection:**
```typescript
const handleCategorySelect = (categoryId: string) => {
  setSelectedCategory(categoryId === 'all' ? '' : categoryId)
}
```

**Search Input:**
```typescript
const handleSearch = (query: string) => {
  setSearchQuery(query)
  // Triggers processedArticles recalculation via useMemo
}
```

**Like Toggle:**
```typescript
const handleLike = (articleId: string) => {
  setLikedArticles(prev => {
    const newSet = new Set(prev)
    if (newSet.has(articleId)) {
      newSet.delete(articleId)
    } else {
      newSet.add(articleId)
    }
    return newSet
  })
}
```

---

### Future State Management

When the application grows, consider:

1. **Context API** - For global state (theme, user preferences)
2. **Zustand** - Lightweight state management (if Redux feels heavy)
3. **React Query** - Server state management (caching, async data)

**Recommended for:**
- User authentication state
- Shopping cart (if e-commerce features added)
- Global notifications/toasts

---

## 9. ENVIRONMENT VARIABLES

### Current State: No Environment Variables Required

The application currently runs without environment variables since it uses static data.

### Environment Variables Template
**File:** `.env.example` (created for future use)

```bash
# Site Configuration
# NEXT_PUBLIC_SITE_URL=https://your-domain.com
# NEXT_PUBLIC_SITE_NAME=Mom's Tribute Blog

# Analytics (Optional)
# NEXT_PUBLIC_GA_TRACKING_ID=

# API Keys (if needed in future)
# API_KEY=
```

---

### Future Environment Variables

When integrating external services, add these to `.env.local`:

#### API Configuration
```bash
NEXT_PUBLIC_API_URL=https://api.example.com
API_SECRET_KEY=your_secret_key_here
```

#### Database
```bash
DATABASE_URL=postgresql://user:password@localhost:5432/moms_blog
```

#### Authentication (NextAuth.js)
```bash
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_random_secret_here
GOOGLE_CLIENT_ID=your_google_oauth_id
GOOGLE_CLIENT_SECRET=your_google_oauth_secret
```

#### Email Service (Newsletter)
```bash
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_email@example.com
SMTP_PASSWORD=your_email_password
```

#### Image Hosting (if not using Unsplash)
```bash
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

#### Analytics
```bash
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
```

---

### Variable Naming Conventions

**`NEXT_PUBLIC_*` Prefix:**
- Exposed to browser (client-side)
- Use for public API URLs, analytics IDs
- **Never store secrets with this prefix**

**No Prefix:**
- Server-side only
- Use for API secrets, database credentials
- Not accessible in browser

---

### Loading Environment Variables

**Next.js automatically loads:**
1. `.env.local` (highest priority, gitignored)
2. `.env.development` (development mode)
3. `.env.production` (production mode)
4. `.env` (fallback)

**Usage:**
```typescript
// Client-side (must have NEXT_PUBLIC_ prefix)
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

// Server-side only (API routes, getServerSideProps)
const apiKey = process.env.API_SECRET_KEY
```

---

### Security Best Practices

1. ✅ Never commit `.env.local` to git (already in `.gitignore`)
2. ✅ Use `.env.example` as template without actual values
3. ✅ Rotate secrets regularly
4. ✅ Use different credentials for dev/staging/production
5. ✅ Store production secrets in deployment platform (Vercel, Netlify)

---

## 10. SCRIPTS & COMMANDS

### npm Scripts
**Defined in:** `package.json`

#### Development

```bash
npm run dev
```
- **Purpose:** Start Next.js development server with hot reload
- **Port:** http://localhost:3000 (default)
- **Custom Port:** `npm run dev -- -p 3001`
- **Features:**
  - Fast Refresh (instant updates)
  - Error overlay
  - TypeScript type checking
  - Turbopack bundler (faster than Webpack in dev mode)

#### Production Build

```bash
npm run build
```
- **Purpose:** Create optimized production build
- **Output Directory:** `.next/`
- **Process:**
  1. TypeScript compilation
  2. ESLint checking
  3. Page optimization
  4. Static generation for pages
  5. Bundle minification
  6. Image optimization setup
- **Typical Duration:** 30-60 seconds
- **Bundle Size:** ~115 kB (First Load JS)

#### Production Server

```bash
npm run start
```
- **Purpose:** Start production server (requires build first)
- **Port:** http://localhost:3000
- **Usage:**
  ```bash
  npm run build
  npm run start
  ```
- **Note:** Only for testing production build locally, not for deployment

#### Code Linting

```bash
npm run lint
```
- **Purpose:** Run ESLint with Next.js configuration
- **Checks:** JavaScript/TypeScript code quality and best practices
- **Configuration:** `eslint-config-next` (Next.js optimized rules)
- **Auto-fix:** `npm run lint -- --fix`

---

### Additional Useful Commands

#### Type Checking
```bash
npx tsc --noEmit
```
- **Purpose:** Run TypeScript type checking without compilation
- **Usage:** Verify type safety before commit

#### Format Code (if Prettier is installed)
```bash
npx prettier --write .
```
- **Purpose:** Format all files consistently

#### Clean Build Cache
```bash
rm -rf .next
npm run build
```
- **Purpose:** Delete build cache and rebuild fresh
- **Use When:** Experiencing weird build issues

#### Analyze Bundle Size
```bash
npm run build -- --experimental-debug-bundle-size
```
- **Purpose:** See detailed bundle size analysis

#### Update Dependencies
```bash
npm update
```
- **Purpose:** Update all packages to latest minor/patch versions

#### Check Outdated Packages
```bash
npm outdated
```
- **Purpose:** List packages with newer versions available

---

### Git Commands

#### Commit Current Changes
```bash
git add .
git commit -m "Your commit message"
git push origin main
```

#### Create New Branch
```bash
git checkout -b feature/new-feature-name
```

---

### Deployment Commands

#### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

---

### Performance Profiling

#### Lighthouse Audit
```bash
# Install globally
npm install -g lighthouse

# Run audit
lighthouse http://localhost:3000 --view
```

---

### Database Commands (Future)

When database is integrated:

```bash
# Run Prisma migrations
npx prisma migrate dev

# Generate Prisma client
npx prisma generate

# Open Prisma Studio
npx prisma studio
```

---

## 11. DEPENDENCIES

### Production Dependencies

**File:** `package.json` → `dependencies`

#### Core Framework
```json
"next": "14.0.4"
```
- React framework for production
- Includes React 18 (canary)
- Server-side rendering (SSR)
- Static generation (SSG)
- API routes
- Image optimization
- Font optimization

#### React Library
```json
"react": "^18"
"react-dom": "^18"
```
- Core UI library
- Version 18+ features: Concurrent rendering, automatic batching, transitions

#### Icons
```json
"lucide-react": "^0.294.0"
```
- Modern, customizable icon library
- Tree-shakeable (only imports used icons)
- TypeScript support
- Used Icons:
  - `Heart`, `Sparkles` (Logo)
  - `Search`, `X` (Search bar)
  - `Menu`, `X` (Mobile menu)
  - `Clock`, `User`, `Calendar` (Metadata)
  - `ArrowLeft`, `ChevronLeft`, `ChevronRight` (Navigation)
  - `Instagram`, `Twitter`, `Facebook`, `Youtube` (Social)
  - `Mail`, `Send`, `Phone`, `MapPin` (Contact)
  - `TrendingUp`, `BookOpen`, `Filter`, `Sort` (UI)

**Why lucide-react over react-icons?**
- Smaller bundle size
- Better TypeScript support
- Consistent design system
- Active maintenance

---

### Development Dependencies

**File:** `package.json` → `devDependencies`

#### TypeScript
```json
"typescript": "^5"
"@types/node": "^20"
"@types/react": "^18"
"@types/react-dom": "^18"
```
- Static type checking
- IntelliSense in IDEs
- Compile-time error detection

#### Styling Tools
```json
"tailwindcss": "^3.3.0"
"postcss": "^8"
"autoprefixer": "^10.0.1"
```
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS transformation tool
- **Autoprefixer**: Automatic vendor prefixes for browser compatibility

#### Code Quality
```json
"eslint": "^8"
"eslint-config-next": "14.0.4"
```
- **ESLint**: JavaScript/TypeScript linter
- **eslint-config-next**: Next.js optimized linting rules

---

### Dependency Rationale

#### Why Next.js?
- ✅ Built-in routing (no react-router needed)
- ✅ Image optimization (smaller, faster images)
- ✅ Font optimization (loading performance)
- ✅ SEO-friendly (server-side rendering)
- ✅ Easy deployment (Vercel integration)
- ✅ TypeScript support out of the box

#### Why Tailwind CSS?
- ✅ Rapid development (no custom CSS files)
- ✅ Consistent design system
- ✅ Responsive utilities built-in
- ✅ Purges unused CSS (tiny production bundle)
- ✅ Easy customization (tailwind.config.js)

#### Why TypeScript?
- ✅ Catch errors before runtime
- ✅ Better IDE autocomplete
- ✅ Self-documenting code (interfaces/types)
- ✅ Easier refactoring
- ✅ Industry standard for large projects

---

### Peer Dependencies

**Automatically Installed:**
- React and React-DOM (required by Next.js)

---

### External Dependencies (CDN/APIs)

#### Google Fonts
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap');
```
- Loaded via CSS (not npm package)
- Fonts: Inter, Playfair Display

#### Unsplash Images
```typescript
imageUrl: "https://images.unsplash.com/..."
```
- External image hosting
- No API key required for hotlinking (for now)
- **Future:** Consider Cloudinary or self-hosted images

---

### Upgrading Dependencies

#### Check for Updates
```bash
npm outdated
```

#### Update All (Minor/Patch)
```bash
npm update
```

#### Update Major Versions (Manually)
```bash
npm install next@latest
npm install react@latest react-dom@latest
```

**⚠️ Warning:** Test thoroughly after major updates

---

### Security Audits

#### Check for Vulnerabilities
```bash
npm audit
```

#### Auto-fix (Non-Breaking)
```bash
npm audit fix
```

#### Force Fix (May Break)
```bash
npm audit fix --force
```

---

### Bundle Size Impact

**Largest Dependencies:**
1. `next` (~26.7 kB + 53.3 kB chunks)
2. `react` + `react-dom` (included in Next.js bundle)
3. `lucide-react` (~2-3 kB per icon, tree-shaken)
4. `tailwindcss` (development only, not in production bundle)

**Total First Load JS:** ~115 kB (excellent for modern web apps)

---

## 12. DEPLOYMENT

### Deployment Platforms

#### Primary: Vercel (Recommended)

**Why Vercel?**
- ✅ Built by Next.js creators (perfect optimization)
- ✅ Zero configuration required
- ✅ Automatic SSL certificates
- ✅ Global CDN (edge network)
- ✅ Instant rollbacks
- ✅ Preview deployments for PRs
- ✅ Free tier for personal projects

**Deployment Steps:**

1. **Via Vercel Dashboard (Easiest)**
   ```bash
   # 1. Push code to GitHub (already done)
   # 2. Visit https://vercel.com
   # 3. Sign in with GitHub
   # 4. Click "Add New Project"
   # 5. Import "Abhijayshah/Mom-s_tribute"
   # 6. Click "Deploy" (auto-detects Next.js)
   # 7. Live in ~2 minutes!
   ```

2. **Via Vercel CLI**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Login
   vercel login
   
   # Deploy to preview
   vercel
   
   # Deploy to production
   vercel --prod
   ```

**Vercel Configuration:**
- **File:** `vercel.json` (already created)
- **Settings:** Auto-detected from `next.config.js`
- **Build Command:** `npm run build` (automatic)
- **Output Directory:** `.next` (automatic)

---

#### Alternative: Netlify

**Steps:**
1. Visit https://netlify.com
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub → Select repository
4. **Build Settings:**
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Click "Deploy site"

**Netlify Configuration:** (optional `netlify.toml`)
```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"
```

---

#### Alternative: Railway

1. Visit https://railway.app
2. Click "New Project" → "Deploy from GitHub repo"
3. Select repository
4. Railway auto-detects Next.js
5. Click "Deploy"

---

#### Alternative: Render

1. Visit https://render.com
2. New → Web Service
3. Connect GitHub repository
4. **Settings:**
   - Build Command: `npm run build`
   - Start Command: `npm start`
5. Click "Create Web Service"

---

### Environment Variables in Production

**Configure in Deployment Platform:**

**Vercel:**
1. Project Settings → Environment Variables
2. Add variables (name and value)
3. Select environment (Production, Preview, Development)

**For all platforms:**
- Never commit `.env.local` to git
- Add secrets via platform dashboard
- Use different values for production vs development

---

### Build Configuration

**File:** `next.config.js`

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
  // Production optimizations
  swcMinify: true,
  reactStrictMode: true,
  // Optional: Enable output standalone for Docker/self-hosting
  // output: 'standalone',
}

module.exports = nextConfig
```

**Configuration Highlights:**
- **remotePatterns**: Allows Next.js Image component to optimize Unsplash images
- **swcMinify**: Uses SWC (Rust-based) for faster minification
- **reactStrictMode**: Enables React strict mode for better error detection

---

### Custom Domain Setup

**On Vercel/Netlify:**
1. Go to Project Settings → Domains
2. Add custom domain (e.g., `moms-tribute.com`)
3. Update DNS records at domain registrar:
   - **A Record**: Point to platform IP
   - **CNAME**: `your-project.vercel.app` or `your-project.netlify.app`
4. SSL certificate auto-generated (Let's Encrypt)

**DNS Records Example:**
```
Type    Name    Value
A       @       76.76.21.21
CNAME   www     your-project.vercel.app
```

---

### Continuous Deployment

**Automatic Deployments:**
- **Push to `main` branch** → Deploys to production
- **Push to feature branch** → Creates preview deployment
- **Pull Request** → Preview deployment with unique URL

**Rollback:**
- Vercel: Click previous deployment → "Promote to Production"
- Netlify: Deploys → Select old deploy → "Publish deploy"

---

### Performance After Deployment

**Expected Metrics:**
- **Lighthouse Score:** 90+ (100 for Performance)
- **First Contentful Paint (FCP):** < 1.0s
- **Largest Contentful Paint (LCP):** < 1.5s
- **Time to Interactive (TTI):** < 2.0s
- **Total Blocking Time (TBT):** < 100ms

**Optimizations Applied:**
- Static generation (pre-rendered at build time)
- Image optimization (Next.js Image component)
- Font optimization (Google Fonts with `font-display: swap`)
- Code splitting (automatic per route)
- Lazy loading (images and components)

---

### Docker Deployment (Optional)

For self-hosting on VPS or cloud providers:

**Dockerfile:** (create this file)
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/next.config.js ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]
```

**Build & Run:**
```bash
docker build -t moms-tribute .
docker run -p 3000:3000 moms-tribute
```

---

### Pre-Deployment Checklist

- [ ] `npm run build` succeeds locally
- [ ] All images load correctly
- [ ] Links work (internal and external)
- [ ] Mobile responsiveness verified
- [ ] SEO metadata present (titles, descriptions)
- [ ] Analytics configured (if using)
- [ ] Environment variables set on platform
- [ ] Custom domain DNS configured (if applicable)
- [ ] SSL certificate active (automatic on Vercel/Netlify)
- [ ] Test deployment on preview URL before production

---

## 13. DATA STRUCTURE

### Storage: Static JSON File

**File:** `data/articles.json`

This file contains all article data and category definitions. It's imported directly into components at build time.

### Schema Overview

```typescript
{
  "articles": Article[],      // All blog articles
  "categories": Category[]    // Available categories
}
```

---

### Article Interface

**TypeScript Definition:** `types/index.ts`

```typescript
export interface Article {
  id: string;                    // Unique identifier (e.g., "1", "2")
  title: string;                 // Article headline
  excerpt: string;               // Short summary (displayed in cards)
  fullContent: string;           // Complete article text (multi-paragraph)
  authorName: string;            // Author's full name
  authorBio: string;             // Brief author description
  authorImage: string;           // Author avatar URL (Unsplash)
  submissionDate: string;        // ISO date string (e.g., "2024-05-10")
  category: string;              // Category name (e.g., "Stories")
  tags: string[];                // Array of tag keywords
  readingTime: number;           // Estimated minutes to read
  imageUrl: string;              // Featured image URL (Unsplash)
  featured?: boolean;            // Optional: Show in carousel
  views: number;                 // View count (static for now)
  likes: number;                 // Like count (static for now)
  comments: number;              // Comment count (static for now)
}
```

**Example:**
```json
{
  "id": "1",
  "title": "A Mother's Unconditional Love",
  "excerpt": "The story of how my mother's endless support shaped who I am today...",
  "fullContent": "My mother has always been the cornerstone of our family...\n\nGrowing up, I watched her juggle multiple responsibilities...",
  "authorName": "Sarah Johnson",
  "authorBio": "Sarah is a freelance writer and mother of two...",
  "authorImage": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
  "submissionDate": "2024-05-10",
  "category": "Stories",
  "tags": ["love", "family", "inspiration", "motherhood"],
  "readingTime": 4,
  "imageUrl": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=600&fit=crop",
  "featured": true,
  "views": 1250,
  "likes": 89,
  "comments": 23
}
```

---

### Category Interface

```typescript
export interface Category {
  id: string;          // Unique identifier (e.g., "stories")
  name: string;        // Display name (e.g., "Stories")
  description: string; // Category description
  icon: string;        // Emoji or icon character
  color: string;       // Theme color (e.g., "pink")
}
```

**Example:**
```json
{
  "id": "stories",
  "name": "Stories",
  "description": "Personal stories and heartfelt tributes to mothers",
  "icon": "📖",
  "color": "pink"
}
```

---

### Additional Interfaces (Future Use)

#### Author
```typescript
export interface Author {
  id: string;
  name: string;
  bio: string;
  image: string;
  socialLinks: {
    instagram?: string;
    twitter?: string;
    facebook?: string;
    linkedin?: string;
  };
}
```

#### Comment
```typescript
export interface Comment {
  id: string;
  articleId: string;          // Foreign key to Article
  authorName: string;
  authorEmail: string;
  content: string;
  timestamp: string;
  likes: number;
  replies?: Comment[];        // Nested comments
}
```

#### Newsletter
```typescript
export interface Newsletter {
  email: string;
  subscribedAt: string;
  isActive: boolean;
}
```

#### SocialPost
```typescript
export interface SocialPost {
  id: string;
  platform: 'instagram' | 'twitter' | 'facebook';
  content: string;
  imageUrl?: string;
  likes: number;
  timestamp: string;
  url: string;                // External link to social post
}
```

---

### Filter Options

```typescript
export interface FilterOptions {
  category?: string;
  tag?: string;
  author?: string;
  sortBy?: 'date' | 'views' | 'likes' | 'comments';
  sortOrder?: 'asc' | 'desc';
}
```

---

### Data Access Patterns

#### Import and Use
```typescript
import articlesData from '@/data/articles.json'

// Access all articles
const articles = articlesData.articles

// Access categories
const categories = articlesData.categories

// Find single article
const article = articlesData.articles.find(a => a.id === '1')

// Filter by category
const storyArticles = articlesData.articles.filter(
  a => a.category === 'Stories'
)

// Get featured articles
const featured = articlesData.articles.filter(a => a.featured)
```

---

### Data Validation

**Current:** No runtime validation (TypeScript compile-time only)

**Future:** Consider adding runtime validation with:
- **Zod**: Schema validation
- **Yup**: Object schema validator
- **Joi**: Data validation library

**Example with Zod:**
```typescript
import { z } from 'zod'

const ArticleSchema = z.object({
  id: z.string(),
  title: z.string().min(1).max(200),
  excerpt: z.string().min(1).max(500),
  // ... rest of schema
})

const validatedArticle = ArticleSchema.parse(rawArticleData)
```

---

### Migration to Database (Future)

**Recommended Stack:**
- **Database:** PostgreSQL (relational) or MongoDB (NoSQL)
- **ORM:** Prisma (TypeScript-native)
- **Hosting:** Supabase (free tier) or PlanetScale

**Prisma Schema Example:**
```prisma
model Article {
  id             String   @id @default(cuid())
  title          String
  excerpt        String
  fullContent    String
  authorName     String
  category       String
  tags           String[]
  featured       Boolean  @default(false)
  views          Int      @default(0)
  likes          Int      @default(0)
  comments       Comment[]
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
}

model Comment {
  id          String   @id @default(cuid())
  content     String
  articleId   String
  article     Article  @relation(fields: [articleId], references: [id])
  authorName  String
  createdAt   DateTime @default(now())
}
```

---

## 14. PERFORMANCE OPTIMIZATIONS

### Built-in Next.js Optimizations

#### 1. Static Generation (SSG)
- Home page and article pages are pre-rendered at build time
- No server requests needed for initial page load
- Lightning-fast Time to First Byte (TTFB)

#### 2. Image Optimization
```tsx
import Image from 'next/image'

<Image
  src={article.imageUrl}
  alt={article.title}
  fill
  className="object-cover"
  priority={index === 0}  // Preload first image
/>
```
- Automatic WebP/AVIF conversion
- Responsive image srcset generation
- Lazy loading by default
- Blur placeholder support

#### 3. Font Optimization
```typescript
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })
```
- Self-hosted Google Fonts (no external request)
- Font subsetting (only Latin characters)
- Automatic `font-display: swap`

#### 4. Code Splitting
- Automatic route-based splitting
- Dynamic imports for heavy components
- Tree-shaking unused code

---

### Custom Performance Optimizations

#### 1. useMemo for Expensive Calculations
```typescript
const processedArticles = useMemo(() => {
  // Complex filtering and sorting
  return filtered
}, [articles, searchQuery, selectedCategory, currentFilters])
```
- Prevents unnecessary recalculations
- Only recomputes when dependencies change

#### 2. Debounced Search
```typescript
useEffect(() => {
  const timer = setTimeout(() => {
    setFilteredArticles(processedArticles)
  }, 300)
  return () => clearTimeout(timer)
}, [processedArticles])
```
- 300ms delay before updating results
- Reduces re-renders during typing

#### 3. Transition States
```typescript
const [isTransitioning, setIsTransitioning] = useState(false)

const nextSlide = () => {
  if (isTransitioning) return  // Prevent rapid clicks
  setIsTransitioning(true)
  // ... slide logic
  setTimeout(() => setIsTransitioning(false), 500)
}
```
- Prevents animation interruptions
- Better UX during transitions

---

### CSS Performance

#### 1. Tailwind Purge
- Production build removes unused CSS
- Final CSS bundle: ~10-20 KB (vs. ~3 MB unpurged)

#### 2. CSS-in-JS Avoided
- No runtime style generation
- Faster initial load
- Better caching

#### 3. Hardware Acceleration
```css
transform: translateY(-2px);  /* Uses GPU */
transition: transform 0.3s;   /* Smooth animation */
```
- Uses CSS transforms instead of position properties
- Triggers GPU acceleration

---

### Bundle Size Optimization

#### Current Bundle Sizes
```
Route (app)                Size    First Load JS
┌ ○ /                      21.5 kB    115 kB
├ ○ /_not-found            875 B      82.7 kB
└ λ /articles/[id]         187 B      93.8 kB
```

**Total First Load:** 115 kB (excellent)

#### Import Optimization
```typescript
// ✅ Good: Named imports (tree-shakeable)
import { Heart, Search, Menu } from 'lucide-react'

// ❌ Bad: Default import (larger bundle)
import * as Icons from 'lucide-react'
```

---

### Loading States

```typescript
const [isLoading, setIsLoading] = useState(false)

{isLoading ? (
  <LoadingSpinner />
) : (
  <ArticleGrid articles={filteredArticles} />
)}
```
- Provides user feedback during operations
- Prevents layout shift

---

### Future Optimizations

#### 1. React Server Components (Full Adoption)
- Pre-render more components on server
- Smaller client-side bundle

#### 2. Streaming SSR
```typescript
import { Suspense } from 'react'

<Suspense fallback={<Loading />}>
  <DynamicComponent />
</Suspense>
```
- Stream HTML as it's generated
- Faster perceived load time

#### 3. Edge Caching
- Deploy to Vercel Edge Network
- Serve content from closest region

#### 4. Progressive Web App (PWA)
- Offline support
- Install to home screen
- Background sync

---

### Performance Monitoring

**Recommended Tools:**
1. **Vercel Analytics** (built-in)
2. **Google Lighthouse** (audit tool)
3. **Web Vitals** (Core Web Vitals tracking)

**Key Metrics to Track:**
- Lighthouse Performance Score: Target 90+
- First Contentful Paint (FCP): < 1.0s
- Largest Contentful Paint (LCP): < 1.5s
- Cumulative Layout Shift (CLS): < 0.1
- Time to Interactive (TTI): < 2.0s

---

## 15. FUTURE ENHANCEMENTS

### Planned Features

#### Phase 1: Backend Integration (Q2 2026)
- [ ] Migrate from JSON to PostgreSQL/MongoDB
- [ ] Build REST API or GraphQL endpoints
- [ ] Implement user authentication (NextAuth.js)
- [ ] Enable user registrations and logins
- [ ] Add admin dashboard for content management

#### Phase 2: Interactivity (Q3 2026)
- [ ] Real like/unlike functionality
- [ ] Comment system with nested replies
- [ ] User profiles with avatars
- [ ] Bookmark/save articles
- [ ] Share to social media (Web Share API)
- [ ] Article recommendations algorithm

#### Phase 3: Content Creation (Q4 2026)
- [ ] Story submission form (authenticated users)
- [ ] Rich text editor (TipTap or Slate)
- [ ] Image upload (Cloudinary integration)
- [ ] Draft/publish workflow
- [ ] Moderation queue for admins

#### Phase 4: Community (Q1 2027)
- [ ] Follow authors
- [ ] User activity feeds
- [ ] Notifications system
- [ ] Email newsletters (automated)
- [ ] Social sharing integration (Open Graph)

#### Phase 5: Analytics & SEO (Q2 2027)
- [ ] Google Analytics 4 integration
- [ ] Search engine optimization (metadata, sitemaps)
- [ ] Dynamic Open Graph images
- [ ] Article view tracking
- [ ] Popular articles dashboard

---

### Technical Improvements

#### Performance
- [ ] Implement React Server Components fully
- [ ] Add service worker for offline support (PWA)
- [ ] Image CDN migration (Cloudinary/ImgIX)
- [ ] Optimize CSS (critical CSS inlining)
- [ ] Implement edge caching strategies

#### Developer Experience
- [ ] Add Storybook for component documentation
- [ ] Set up automated testing (Jest + React Testing Library)
- [ ] E2E testing with Playwright or Cypress
- [ ] GitHub Actions CI/CD pipeline
- [ ] Automated code formatting (Prettier + Husky)

#### Security
- [ ] Rate limiting on API routes
- [ ] CSRF protection
- [ ] XSS sanitization for user content
- [ ] Content Security Policy (CSP) headers
- [ ] Regular dependency audits

---

### Accessibility Improvements

- [ ] Full WCAG 2.1 AA compliance
- [ ] Keyboard navigation testing
- [ ] Screen reader optimization
- [ ] Focus management improvements
- [ ] ARIA labels and roles audit

---

### Internationalization (i18n)

- [ ] Multi-language support
- [ ] RTL (Right-to-Left) language support
- [ ] Date/time localization
- [ ] Currency formatting (if e-commerce added)

**Recommended Library:** `next-intl` or `next-i18next`

---

### Mobile App (Future Consideration)

- [ ] React Native app (iOS/Android)
- [ ] Shared API backend
- [ ] Push notifications
- [ ] Offline reading mode

---

### Monetization Options (If Applicable)

- [ ] Google AdSense integration
- [ ] Sponsored content system
- [ ] Premium membership tier
- [ ] Donation/support buttons (Stripe/PayPal)

---

## 📝 CONTRIBUTING TO THIS DOCUMENTATION

### How to Update This Documentation

1. **When adding new features:**
   - Document in relevant section
   - Update file structure if files added
   - Add new component details to [Key Components](#4-key-components)

2. **When changing dependencies:**
   - Update [Dependencies](#11-dependencies) section
   - Note reason for change

3. **When updating deployment:**
   - Update [Deployment](#12-deployment) section
   - Document new environment variables

4. **Version updates:**
   - Update version number at top of doc
   - Update "Last Updated" timestamp

---

## 🔗 ADDITIONAL RESOURCES

### Official Documentation
- [Next.js 14 Docs](https://nextjs.org/docs)
- [React 18 Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Learning Resources
- [Next.js Learn Course](https://nextjs.org/learn) - Official interactive tutorial
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Tailwind Components](https://tailwindui.com/) - Pre-built components

### Tools & Utilities
- [Lucide Icons Search](https://lucide.dev/icons)
- [Unsplash](https://unsplash.com/) - Free images
- [JSON Formatter](https://jsonformatter.org/) - Validate JSON data

---

## 📧 CONTACT & SUPPORT

**Project Repository:** [GitHub - Mom's Tribute](https://github.com/Abhijayshah/Mom-s_tribute)

**For Questions:**
- Open a GitHub issue for bugs
- Create a discussion for feature requests
- Check existing issues before creating new ones

---

## 📄 LICENSE

This project is open source and available under the **MIT License**.

---

**Document End**

*Last Manual Review: March 8, 2026*  
*Next Review Due: June 8, 2026 (3 months)*
