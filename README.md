# Mother's Day Tribute Blog

A heartfelt collection of stories celebrating mothers everywhere. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

### ✅ Implemented Features

- **Home Page**
  - Hero section with carousel displaying featured tribute stories
  - Navigation arrows (next, previous) and auto-play
  - Explore by Category section with interactive cards
  - Recent Articles section with filtering capabilities
  - Responsive sidebar with author profile and highlights

- **Story Detail Pages**
  - Dynamic routing for individual articles (`/articles/:id`)
  - Full article content display
  - Article metadata (title, author, date, category, reading time)
  - Related articles suggestions
  - Responsive design

- **Search Functionality**
  - Client-side search filtering articles by title and excerpt
  - Real-time search results
  - Search state management

- **Category Filtering**
  - Interactive category cards
  - Dynamic article filtering by category
  - Visual feedback for selected categories

- **Responsive Design**
  - Mobile-first approach
  - Tablet and desktop optimized layouts
  - Touch-friendly navigation

- **Performance Features**
  - Next.js Image optimization
  - Static generation for fast loading
  - Efficient component structure

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Images**: Next.js Image component with Unsplash

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Abhijayshah/Mom-s_tribute.git
cd My-Mom-Blog-web-app-main
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Deployment

This Next.js application can be deployed to various platforms. Below are the recommended deployment options:

### 🚀 Deploy to Vercel (Recommended for Next.js)

Vercel is the fastest way to deploy Next.js applications with zero configuration.

#### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts, then deploy to production:
```bash
vercel --prod
```

#### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub (already done ✅)
2. Visit [vercel.com](https://vercel.com)
3. Sign in with GitHub
4. Click "Add New Project"
5. Import your repository: `Abhijayshah/Mom-s_tribute`
6. Vercel will auto-detect Next.js settings
7. Click "Deploy"

**Environment Variables** (if needed in future):
- Add environment variables in Vercel Dashboard → Project Settings → Environment Variables

### 🌐 Deploy to Netlify

1. Visit [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repository
4. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
5. Click "Deploy site"

### 📦 Deploy to Other Platforms

#### Railway
1. Visit [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Railway will auto-detect Next.js

#### Render
1. Visit [render.com](https://render.com)
2. New → Web Service
3. Connect your GitHub repository
4. Build command: `npm run build`
5. Start command: `npm start`

### 🐳 Docker Deployment

For self-hosting with Docker:

1. Uncomment `output: 'standalone'` in `next.config.js`
2. Create a Dockerfile (or use Next.js built-in Docker support)
3. Build and run:
```bash
docker build -t moms-tribute .
docker run -p 3000:3000 moms-tribute
```

## 📝 Deployment Checklist

Before deploying, ensure:

- ✅ `npm run build` completes successfully
- ✅ All dependencies are in `package.json`
- ✅ `.gitignore` excludes `node_modules`, `.next`, etc.
- ✅ Environment variables are configured (if any)
- ✅ Images use Next.js Image component with proper domains
- ✅ All links and routes are tested

## 🔗 Live Demo

Once deployed, your site will be available at:
- Vercel: `https://your-project.vercel.app`
- Netlify: `https://your-project.netlify.app`

## Project Structure

```
├── app/
│   ├── articles/[id]/page.tsx    # Article detail pages
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/                   # React components
├── data/
│   └── articles.json            # Article data
├── types/
│   └── index.ts                 # TypeScript types
├── public/                      # Static assets
└── next.config.js              # Next.js configuration
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.
