# 🎮 Aditya's Portfolio - Retro Arcade Edition

> A fully immersive, game-inspired developer portfolio with 8-bit aesthetics, Tekken 3-style animations, and arcade-perfect interactions.

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0055?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)

## ✨ Features

### 🎯 Core Experience
- **🕹️ Arcade Start Screen** - Tekken 3-inspired intro with slow-flickering "PRESS ENTER TO START" button
- **🌌 Minimal Space Background** - Slow shooting stars with elegant, non-distracting animations
- **⚡ Lightning-Fast Interactions** - 50-100ms hover responses for instant arcade feel
- **🎨 8-Bit Pixel Aesthetics** - Press Start 2P font with retro brick-style buttons

### 🎮 Interactive Elements
- **📊 Command Center Dashboard** - 3 gradient tiles with unique animations:
  - System Time (grey gradient + corner pulse)
  - User Info (orange gradient + shine sweep)
  - Mission Status (magenta gradient + inner glow)
- **🔧 Tech Arsenal** - Category-filtered tech stack with:
  - 5 categories (Language, Frontend, Backend, Database, Tools)
  - Skill level indicators (1-5 stars)
  - 3D tilt effects on hover
  - Color-coded badges
  - Large animated tech logos
- **💬 Contact Terminal** - 8-bit styled contact form with Formspree integration
- **🔄 Restart Game** - Navigate back to intro screen

### 🎨 Visual Effects
- **✨ Particle Background** - Floating particles with smooth animations
- **🌊 Smooth Scrolling** - Lenis-powered buttery scroll experience
- **🎵 Sound Manager** - Interactive audio feedback (optional)
- **💫 Cursor Trail** - Neon trail following mouse movement
- **🌟 Gradient Glows** - Color-matched hover glows on all interactive elements

### 📱 Responsive Design
- Fully responsive from mobile (320px) to 4K displays
- Adaptive text sizes and spacing
- Touch-optimized interactions
- Mobile-friendly navigation

## 🏗️ Project Structure

```
adxtya/
├── app/
│   ├── page.tsx              # Intro screen (/)
│   ├── levels/
│   │   └── page.tsx          # Main content (/levels)
│   ├── layout.tsx            # Root layout with fonts
│   └── globals.css           # Global styles
├── components/
│   ├── StartScreen.tsx       # Arcade intro with avatar
│   ├── Dashboard.tsx         # Command Center tiles
│   ├── TechStack.tsx         # Tech Arsenal with filters
│   ├── Projects.tsx          # Project showcase
│   ├── ContactTerminal.tsx   # Contact form + restart
│   ├── MainContent.tsx       # Content wrapper
│   ├── VisualEffects.tsx     # Background effects
│   ├── ParticleBackground.tsx # Particle system
│   ├── CursorTrail.tsx       # Neon cursor trail
│   └── SoundManager.tsx      # Audio system
├── public/
│   └── me.png                # Profile picture
└── [config files]
```

## 🚀 Tech Stack

| Category | Technologies |
|----------|-------------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript 5.4 |
| **Styling** | TailwindCSS 3.4 |
| **Animations** | Framer Motion 11 |
| **Smooth Scroll** | Lenis 1.1 |
| **Audio** | Howler.js 2.2 |
| **Icons** | Lucide React |
| **Forms** | Formspree |
| **Date Utils** | date-fns, date-fns-tz |

## 🎯 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/adxtya-codes/portfolio.git
cd portfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 🎨 Customization

### Update Personal Info

**Contact Links** (`components/Dashboard.tsx` & `components/ContactTerminal.tsx`):
```typescript
const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com/your-username" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/your-profile" },
  { icon: MessageCircle, label: "Discord", href: "https://discord.com/users/your-id" },
  { icon: Mail, label: "Gmail", href: "mailto:your-email@gmail.com" },
];
```

**Profile Picture**: Replace `public/me.png` with your image

**Tech Stack** (`components/TechStack.tsx`): Update the `techStack` array with your technologies

**Birthday Countdown** (`components/Dashboard.tsx`): Update the `birthdayDate` variable

### Formspree Setup

1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form
3. Update endpoint in `components/ContactTerminal.tsx`:
```typescript
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

## 🎮 User Flow

```
Visit / (Intro)
    ↓
Press Enter / Click Button
    ↓
"LOADING PROFILE..." (1.5s)
    ↓
Navigate to /levels
    ↓
Command Center → Tech Arsenal → Projects → Contact
    ↓
Click "RESTART GAME"
    ↓
Back to / (Intro)
```

## 🌟 Key Features Breakdown

### Intro Screen (`/`)
- Profile picture (left) + "ADITYA" text (right)
- Multi-color glowing text (Purple → Cyan → Magenta)
- Tekken 3-style flickering button (3.5s cycle)
- Minimal space background (4 slow shooting stars)
- Loading animation with progress bar

### Levels Page (`/levels`)
- **Command Center**: Live clock, user info, mission status
- **Tech Arsenal**: 30+ technologies with category filters
- **Projects**: Mission-style project cards
- **Contact Terminal**: 8-bit contact form with social links
- **Restart Button**: Returns to intro

## 📊 Performance

- ⚡ **Lighthouse Score**: 95+ (Performance)
- 🎨 **First Contentful Paint**: < 1s
- 🚀 **Time to Interactive**: < 2s
- 📦 **Bundle Size**: Optimized with Next.js 14

## 🚀 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/adxtya-codes/portfolio)

### Manual Deployment

```bash
# Build the project
npm run build

# Deploy the .next folder to your hosting provider
```

## 📝 Environment Variables

Create a `.env.local` file (optional):

```env
# Add any environment variables here
# Currently not required for basic functionality
```

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

MIT License - feel free to use this project for your own portfolio!

## 👨‍💻 Author

**Aditya Singh**
- GitHub: [@adxtya-codes](https://github.com/adxtya-codes)
- LinkedIn: [Aditya Singh](https://linkedin.com/in/aditya-singh-41a895349)
- Discord: [adxtya](https://discord.com/users/795513026752282644)
- Email: singh.aditya8213@gmail.com

---

<div align="center">
  <p>Made with 💜 by Aditya</p>
  <p>© 2024 All rights reserved</p>
</div>
