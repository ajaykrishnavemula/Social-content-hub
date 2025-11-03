# 🔄 Next.js Migration Guide

This guide will help you convert this React CDN application to a production-ready Next.js application.

## 📋 Table of Contents

1. [Why Migrate to Next.js?](#why-migrate-to-nextjs)
2. [Prerequisites](#prerequisites)
3. [Step-by-Step Migration](#step-by-step-migration)
4. [Key Differences](#key-differences)
5. [Deployment](#deployment)

## 🎯 Why Migrate to Next.js?

### Current Setup (React with CDN)
```
✅ No installation required
✅ Works immediately in browser
✅ Easy to understand
✅ Perfect for learning

❌ No server-side rendering
❌ No automatic code splitting
❌ No image optimization
❌ No API routes
❌ Slower initial load
❌ Not SEO-friendly
```

### With Next.js
```
✅ Server-side rendering (SSR)
✅ Static site generation (SSG)
✅ Automatic code splitting
✅ Image optimization
✅ File-based routing
✅ API routes
✅ TypeScript support
✅ Fast refresh
✅ Production optimizations
✅ SEO-friendly
✅ One-click deployment
```

## 📦 Prerequisites

### Install Node.js and npm

**macOS (using Homebrew)**:
```bash
brew install node
```

**Windows**:
Download from [nodejs.org](https://nodejs.org/)

**Linux (Ubuntu/Debian)**:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

Verify installation:
```bash
node --version  # Should show v18.x or higher
npm --version   # Should show 9.x or higher
```

## 🚀 Step-by-Step Migration

### Step 1: Create Next.js Project

```bash
# Navigate to your projects directory
cd consolidated-projects

# Create new Next.js app
npx create-next-app@latest social-content-hub-nextjs

# When prompted, choose:
✔ Would you like to use TypeScript? › Yes
✔ Would you like to use ESLint? › Yes
✔ Would you like to use Tailwind CSS? › Yes
✔ Would you like to use `src/` directory? › No
✔ Would you like to use App Router? › Yes
✔ Would you like to customize the default import alias? › No

# Navigate into the project
cd social-content-hub-nextjs
```

### Step 2: Project Structure

Next.js uses this structure:
```
social-content-hub-nextjs/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── profiles/
│   │   └── page.tsx        # Profiles page
│   ├── stories/
│   │   └── page.tsx        # Stories page
│   └── globals.css         # Global styles
├── components/
│   ├── common/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── SearchBar.tsx
│   ├── profiles/
│   │   └── ProfileCard.tsx
│   └── stories/
│       └── StoryCard.tsx
├── hooks/
│   ├── useFetch.ts
│   ├── useDebounce.ts
│   └── useLocalStorage.ts
├── lib/
│   └── utils.ts
├── public/
│   └── images/
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

### Step 3: Convert Components

#### Before (React CDN):
```javascript
// components.jsx
const ProfileCard = ({ profile }) => {
    return (
        <Card>
            <h3>{profile.name}</h3>
            {/* ... */}
        </Card>
    );
};
```

#### After (Next.js):
```typescript
// components/profiles/ProfileCard.tsx
'use client';

import { Card } from '@/components/common/Card';

interface Profile {
    id: number;
    name: string;
    title: string;
    // ... other fields
}

interface ProfileCardProps {
    profile: Profile;
}

export const ProfileCard = ({ profile }: ProfileCardProps) => {
    return (
        <Card>
            <h3>{profile.name}</h3>
            {/* ... */}
        </Card>
    );
};
```

### Step 4: Convert Custom Hooks

#### Before:
```javascript
// In index.html
const useFetch = (url, options = {}) => {
    // ...
};
```

#### After:
```typescript
// hooks/useFetch.ts
'use client';

import { useState, useEffect } from 'react';

interface UseFetchOptions {
    skip?: boolean;
}

interface UseFetchReturn<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
}

export function useFetch<T>(
    url: string,
    options: UseFetchOptions = {}
): UseFetchReturn<T> {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    useEffect(() => {
        if (options.skip) {
            setLoading(false);
            return;
        }
        
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await fetch(url);
                if (!response.ok) throw new Error('Network error');
                const json = await response.json();
                setData(json);
                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Unknown error');
            } finally {
                setLoading(false);
            }
        };
        
        fetchData();
    }, [url, options.skip]);
    
    return { data, loading, error };
}
```

### Step 5: Create Pages with App Router

#### Home Page:
```typescript
// app/page.tsx
import Link from 'next/link';

export default function Home() {
    return (
        <main className="min-h-screen p-8">
            <h1 className="text-4xl font-bold mb-8">Social Content Hub</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link href="/profiles" className="card p-6 hover:shadow-lg">
                    <h2 className="text-2xl font-bold mb-2">👤 Profiles</h2>
                    <p>Browse user profiles</p>
                </Link>
                
                <Link href="/stories" className="card p-6 hover:shadow-lg">
                    <h2 className="text-2xl font-bold mb-2">📖 Stories</h2>
                    <p>Read and react to stories</p>
                </Link>
                
                {/* More links */}
            </div>
        </main>
    );
}
```

#### Profiles Page:
```typescript
// app/profiles/page.tsx
'use client';

import { useState } from 'react';
import { ProfileCard } from '@/components/profiles/ProfileCard';
import { SearchBar } from '@/components/common/SearchBar';

export default function ProfilesPage() {
    const [searchQuery, setSearchQuery] = useState('');
    
    // Your logic here
    
    return (
        <div className="container mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6">Profiles</h1>
            
            <SearchBar
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search profiles..."
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {/* Render profiles */}
            </div>
        </div>
    );
}
```

### Step 6: Add API Routes (Optional)

```typescript
// app/api/profiles/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
    const profiles = [
        // Your profile data
    ];
    
    return NextResponse.json(profiles);
}
```

### Step 7: Update Tailwind Config

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#f0f9ff',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                },
                secondary: {
                    500: '#8b5cf6',
                    600: '#7c3aed',
                }
            },
        },
    },
    plugins: [],
};

export default config;
```

### Step 8: Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

## 🔑 Key Differences

### 1. File Extensions
- `.jsx` → `.tsx` (TypeScript)
- `.js` → `.ts` (TypeScript)

### 2. Imports
```typescript
// Before (CDN)
// No imports needed, everything in global scope

// After (Next.js)
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
```

### 3. Client Components
```typescript
// Add 'use client' directive for interactive components
'use client';

import { useState } from 'react';

export function MyComponent() {
    const [count, setCount] = useState(0);
    // ...
}
```

### 4. Server Components (Default)
```typescript
// No 'use client' needed for static components
export function StaticComponent() {
    return <div>This renders on the server</div>;
}
```

### 5. Image Optimization
```typescript
// Before
<img src="/image.jpg" alt="Description" />

// After
import Image from 'next/image';

<Image
    src="/image.jpg"
    alt="Description"
    width={500}
    height={300}
    priority
/>
```

### 6. Navigation
```typescript
// Before
<a href="/profiles">Profiles</a>

// After
import Link from 'next/link';

<Link href="/profiles">Profiles</Link>
```

### 7. Environment Variables
```bash
# .env.local
NEXT_PUBLIC_API_URL=https://api.example.com
```

```typescript
// Usage
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
```

## 📦 Package.json Scripts

```json
{
    "scripts": {
        "dev": "next dev",
        "build": "next build",
        "start": "next start",
        "lint": "next lint"
    }
}
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Click "Deploy"
   - Done! Your app is live

### Other Platforms

- **Netlify**: Similar to Vercel
- **AWS Amplify**: Enterprise solution
- **Railway**: Simple deployment
- **DigitalOcean**: Full control

## 📊 Performance Comparison

| Metric | React CDN | Next.js |
|--------|-----------|---------|
| Initial Load | ~2-3s | ~0.5-1s |
| Time to Interactive | ~3-4s | ~1-2s |
| SEO Score | 60-70 | 95-100 |
| Lighthouse Score | 70-80 | 90-100 |
| Bundle Size | Large | Optimized |
| Code Splitting | Manual | Automatic |

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Learn Course](https://nextjs.org/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vercel Deployment Guide](https://vercel.com/docs)

## ✅ Migration Checklist

- [ ] Install Node.js and npm
- [ ] Create Next.js project
- [ ] Convert components to TypeScript
- [ ] Add 'use client' directives
- [ ] Convert custom hooks
- [ ] Set up file-based routing
- [ ] Update Tailwind config
- [ ] Add API routes (if needed)
- [ ] Test all features
- [ ] Optimize images
- [ ] Add metadata for SEO
- [ ] Deploy to Vercel
- [ ] Set up custom domain

## 🤔 Common Issues

### Issue: "use client" errors
**Solution**: Add 'use client' directive to components using hooks or browser APIs

### Issue: Image optimization errors
**Solution**: Use Next.js Image component with proper width/height

### Issue: localStorage not defined
**Solution**: Check if window is defined before using:
```typescript
if (typeof window !== 'undefined') {
    localStorage.setItem('key', 'value');
}
```

## 💡 Pro Tips

1. **Start Small**: Migrate one feature at a time
2. **Use TypeScript**: Catch errors early
3. **Server Components**: Use by default, add 'use client' only when needed
4. **Image Optimization**: Always use Next.js Image component
5. **API Routes**: Keep backend logic in Next.js
6. **Environment Variables**: Use .env.local for secrets
7. **Testing**: Add tests before migrating
8. **Documentation**: Keep README updated

## 🎉 Conclusion

Migrating to Next.js provides:
- ⚡ Better performance
- 🔍 Improved SEO
- 🚀 Easier deployment
- 📦 Automatic optimizations
- 🛠️ Better developer experience

The migration is straightforward and the benefits are significant!

---

**Need Help?** Check the [Next.js Discord](https://discord.gg/nextjs) or [GitHub Discussions](https://github.com/vercel/next.js/discussions)