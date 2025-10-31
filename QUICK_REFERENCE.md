# 🚀 Quick Reference Card - TEDxNITSrinagar

## ⚡ Essential Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install dependencies (if needed)
npm install
```

---

## 📁 Quick Navigation

| Page | File Location | URL |
|------|--------------|-----|
| Home | `src/pages/Home.jsx` | `/` |
| Speakers | `src/pages/Speakers.jsx` | `/speakers` |
| Schedule | `src/pages/Schedule.jsx` | `/schedule` |
| Team | `src/pages/Team.jsx` | `/team` |
| Gallery | `src/pages/Gallery.jsx` | `/gallery` |
| Contact | `src/pages/Contact.jsx` | `/contact` |

---

## 🎨 Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| TEDx Red | `#EB0028` | Primary brand color, CTA buttons |
| Black | `#000000` | Background |
| White | `#FFFFFF` | Text, accents |
| Gray-900 | `#111827` | Cards, sections |
| Gray-800 | `#1F2937` | Borders, inputs |

---

## 📝 Quick Edits

### Change Event Date
**File:** `src/components/home/HeroSection.jsx` (Line ~64)
```jsx
<span className="text-lg">March 15, 2025</span>
```

### Update Contact Email
**File:** `src/components/layout/Footer.jsx` (Line ~62)
```jsx
<span>contact@tedxnitsrinagar.com</span>
```

### Add New Speaker
**File:** `src/pages/Speakers.jsx` (Line ~10)
```jsx
{
  id: 9,
  name: "New Speaker",
  title: "Title",
  company: "Company",
  image: "NS",
  bio: "Bio text",
  topic: "Talk topic",
  social: { linkedin: "#", twitter: "#", website: "#" }
}
```

### Modify Ticket Prices
**File:** `src/pages/Contact.jsx` (Line ~59)
```jsx
{ type: "general", name: "General Admission", price: "₹500" }
```

---

## 🔧 Common Customizations

### Change Primary Color
**File:** `tailwind.config.js`
```js
tedx: { red: '#EB0028' }  // Change this hex code
```

### Update Meta Information
**File:** `index.html`
```html
<title>TEDx NIT Srinagar</title>
<meta name="description" content="..." />
```

### Modify Navigation Links
**File:** `src/components/layout/Header.jsx` (Line ~26)
```jsx
const navLinks = [
  { name: 'Home', path: '/' },
  // Add/remove links here
]
```

---

## 📦 Project Structure (Simplified)

```
TEDxnit/
├── src/
│   ├── pages/              # All page components
│   ├── components/
│   │   ├── home/          # Home page sections
│   │   └── layout/        # Header & Footer
│   ├── App.jsx            # Main app & routing
│   └── index.css          # Global styles
├── public/                # Static assets
├── package.json           # Dependencies
└── vite.config.js         # Build config
```

---

## 🎯 Key Components

| Component | Purpose | File |
|-----------|---------|------|
| Header | Navigation bar | `src/components/layout/Header.jsx` |
| Footer | Footer with links | `src/components/layout/Footer.jsx` |
| HeroSection | Landing hero | `src/components/home/HeroSection.jsx` |
| AboutSection | About TEDx | `src/components/home/AboutSection.jsx` |

---

## 🐛 Quick Fixes

### Port Already in Use
```bash
npx kill-port 5173
npm run dev
```

### Clear Cache & Reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
rm -rf dist
npm run build
```

---

## 📱 Responsive Breakpoints

| Device | Breakpoint | Tailwind |
|--------|------------|----------|
| Mobile | < 768px | Default |
| Tablet | 768px - 1024px | `md:` |
| Desktop | > 1024px | `lg:` |
| Large | > 1280px | `xl:` |

---

## 🎨 Animation Presets

All animations use Framer Motion:

```jsx
// Fade in from below
initial={{ opacity: 0, y: 50 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}

// Scale up
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
```

---

## 🔌 Backend Integration Points

| Feature | Frontend Ready | Backend Needed |
|---------|----------------|----------------|
| Registration Form | ✅ | POST `/api/register` |
| Contact Form | ✅ | POST `/api/contact` |
| Speaker Data | ✅ | GET `/api/speakers` |
| Schedule Data | ✅ | GET `/api/schedule` |
| Payment | ⏳ | Payment Gateway |

---

## 📊 Content Counts

- **Pages:** 6
- **Speakers:** 8 (placeholder)
- **Schedule Items:** 16
- **Team Members:** 12
- **Past Events:** 3
- **Themes:** 6
- **Sponsors:** 10 (placeholder)

---

## 🚀 Deployment Quick Start

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
1. Build: `npm run build`
2. Upload `dist/` folder to Netlify

### Custom Server
```bash
npm run build
# Copy dist/ to your server
```

---

## 💡 Pro Tips

1. **Use VS Code:** Best IDE for this project
2. **Install Extensions:** 
   - Tailwind CSS IntelliSense
   - ES7+ React snippets
   - Prettier
3. **Hot Reload:** Vite auto-reloads on save
4. **Console:** Check browser console for errors
5. **React DevTools:** Install for debugging

---

## 📞 Quick Links

- **Dev Server:** http://localhost:5173
- **Documentation:** README.md
- **Setup Guide:** SETUP.md
- **Full Summary:** PROJECT_SUMMARY.md

---

## ✅ Pre-Launch Checklist

- [ ] Replace all placeholder content
- [ ] Add real images (speakers, team, gallery)
- [ ] Update event date and venue
- [ ] Test on mobile devices
- [ ] Check all forms work
- [ ] Verify all links
- [ ] Add sponsor logos
- [ ] Connect backend APIs
- [ ] Test payment flow
- [ ] Add SEO meta tags
- [ ] Setup analytics
- [ ] Test cross-browser
- [ ] Optimize images
- [ ] Setup SSL certificate
- [ ] Configure domain

---

## 🎓 Learn More

- **React:** https://react.dev
- **Tailwind:** https://tailwindcss.com
- **Framer Motion:** https://www.framer.com/motion
- **Vite:** https://vitejs.dev

---

## 📧 Support

- **Email:** contact@tedxnitsrinagar.com
- **Code Issues:** Check component comments
- **Customization:** See SETUP.md

---

**Quick Tip:** Press `Ctrl+F` (or `Cmd+F`) to search this file!

---

*Keep this file handy for quick reference while working on the project!*

**Happy Coding! 🎉**


