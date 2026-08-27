# FitBox AI - Your Personal AI Fitness Trainer

A complete, production-ready PWA (Progressive Web App) for personalized fitness and nutrition. Built with Next.js 14, TypeScript, Tailwind CSS, and OpenAI integration.

## ✨ Features

- 🧮 **Smart Calorie Calculator** - Mifflin-St Jeor equation with activity levels and goals
- 🥗 **AI Meal Plans** - 7-day personalized meal plans with exact macros
- 💪 **Workout Programs** - 12-week programs (Fat Loss, Muscle Gain, Maintenance)
- 📸 **AI Food Scanner** - Photo-based calorie estimation via OpenAI GPT-4o-mini
- 📊 **Progress Tracking** - Weight logs, charts, achievements
- 🌐 **Bilingual** - Full Arabic/English support with RTL
- 🌙 **Dark Neon Theme** - Modern black + neon green design
- 📱 **PWA Ready** - Installable, works offline, push notifications ready
- 🔐 **Privacy First** - All data stored locally (localStorage)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or pnpm
- GitHub account
- Vercel account (free)
- OpenAI API key (for food scanning - $5 credit = ~500 scans)

### Installation

```bash
# Clone the repository
cd fitbox-ai

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Add your OpenAI API key to .env.local
# OPENAI_API_KEY=sk-your-key-here

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 📦 Deployment to Vercel (Free)

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: FitBox AI"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fitbox-ai.git
git push -u origin main
```

### 2. Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "Add New..." → "Project"
3. Import your `fitbox-ai` repository
4. Vercel auto-detects Next.js - click **Deploy**
5. In **Environment Variables**, add:
   - `OPENAI_API_KEY` = your OpenAI API key
6. Click **Redeploy**

Your app will be live at `https://fitbox-ai-yourname.vercel.app`

### 3. Custom Domain (Optional)
- In Vercel dashboard → Settings → Domains
- Add your domain (e.g., `fitbox.ai`)
- Vercel handles SSL automatically

## 📱 Generate APK for Android

Since this is a PWA, you can create an installable APK using **PWA Builder** (free):

### Option 1: PWA Builder (Microsoft - Free)
1. Go to [pwabuilder.com](https://www.pwabuilder.com)
2. Enter your Vercel URL: `https://your-app.vercel.app`
3. Click "Start"
4. Fill in app details:
   - Name: FitBox AI
   - Package ID: `com.fitbox.ai`
   - Version: 1.0.0
4. Choose "Android" → "Generate Package"
5. Download the `.apk` file
6. Distribute via your website, Gumroad, or direct download

### Option 2: Manual TWA (Trusted Web Activity)
For Play Store submission, use [Bubblewrap CLI](https://github.com/GoogleChromeLabs/bubblewrap):
```bash
npm i -g @bubblewrap/cli
bubblewrap init --manifest=https://your-app.vercel.app/manifest.json
bubblewrap build
# Generates app-release-signed.apk
```

## 💰 Monetization Setup

### Gumroad (Recommended for Digital Products)
1. Create account at [gumroad.com](https://gumroad.com)
2. Create product: "FitBox AI - Lifetime Access"
3. Price: $27-47 (one-time) or $9/month subscription
4. Add product description with screenshots
4. **Delivery**: After purchase, customer gets:
   - Link to your Vercel app
   - Instructions to "Add to Home Screen"
   - APK download link (optional bonus)

### Stripe (For Subscriptions)
```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
```
Add checkout API route and webhook handler.

## 🔧 Configuration

### Environment Variables
```env
# Required for AI food scanning
OPENAI_API_KEY=sk-xxxxxxxxxxxxx

# Optional
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_DEFAULT_LANGUAGE=en
```

### Customization
Edit these files to customize:
- `src/lib/nutrition.ts` - Calorie formulas
- `src/lib/workouts.ts` - Exercise library & programs
- `src/lib/i18n.ts` - Translations
- `tailwind.config.js` - Colors, fonts, theme
- `public/manifest.json` - PWA metadata

## 📁 Project Structure

```
fitbox-ai/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── icon.svg               # App icon (SVG)
│   ├── og-image.svg           # Social sharing image
│   └── icons/                 # Generated PNG icons (72-512px)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── analyze-food/  # OpenAI food analysis
│   │   │   └── generate-workout/
│   │   ├── globals.css        # Tailwind + custom styles
│   │   ├── layout.tsx         # Root layout + providers
│   │   └── page.tsx           # Main app with routing
│   ├── components/
│   │   ├── ui/                # Reusable UI components
│   │   ├── Dashboard.tsx      # Main dashboard
│   │   ├── Nutrition.tsx      # Meal plans & macros
│   │   ├── Workouts.tsx       # Workout programs
│   │   ├── Scan.tsx           # Camera food scanner
│   │   ├── Progress.tsx       # Weight tracking
│   │   ├── Settings.tsx       # User settings
│   │   ├── Onboarding.tsx     # First-time setup
│   │   └── Providers.tsx      # Context providers
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utilities & calculations
│   ├── types/                 # TypeScript types
│   └── hooks/                 # Custom hooks
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 🎨 Design System

### Colors
```css
--neon: #00FF88        /* Primary accent */
--neon-dark: #00CC6A   /* Hover state */
--dark-500: #0A0A0A    /* Background */
--dark-300: #141414    /* Cards */
--dark-100: #1A1A1A    /* Inputs */
--border: #2A2A2A      /* Borders */
```

### Fonts
- **Display**: Montserrat (English) / Cairo (Arabic)
- **UI**: Cairo / Montserrat

## 🔒 Privacy & Data

- **Zero server storage** - All user data in localStorage
- **No tracking** - No analytics, no cookies
- **OpenAI only for food scan** - Images sent to OpenAI, not stored
- **GDPR/CCPA compliant** by design

## 🌐 Browser Support

- Chrome 90+ ✅
- Firefox 88+ ✅
- Safari 14+ ✅
- Edge 90+ ✅
- Mobile browsers ✅

## 📄 License

MIT License - Free for personal and commercial use.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📞 Support

- **Issues**: GitHub Issues
- **Email**: support@fitbox.ai
- **Docs**: Check `/docs` folder (if available)

---

**Built with ❤️ using Next.js 14, TypeScript, Tailwind CSS, and OpenAI**

*Transform your fitness journey with AI-powered personal training.*