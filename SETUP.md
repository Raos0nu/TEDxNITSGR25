# Quick Setup Guide for TEDxNITSrinagar

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

## Step-by-Step Setup

### 1. Install Dependencies
```bash
npm install
```

This will install:
- React 18.3.1
- React DOM 18.3.1
- React Router DOM 6.22.0
- Framer Motion 11.0.5
- Lucide React 0.344.0
- Vite 5.1.4
- Tailwind CSS 3.4.1
- And all dev dependencies

### 2. Start Development Server
```bash
npm run dev
```

The application will start at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

Production files will be in the `dist/` folder

### 4. Preview Production Build
```bash
npm run preview
```

## Project Overview

### 🎨 Design Philosophy
- **Premium Look:** High-end UI with smooth animations
- **TEDx Brand:** Official TEDx red (#EB0028) color scheme
- **User Experience:** Intuitive navigation and interactions
- **Responsive:** Works perfectly on all device sizes

### 📄 Pages Included

1. **Home (`/`)**
   - Hero section with animated background
   - About TEDx section
   - Event themes showcase
   - Statistics with count-up animations
   - Sponsors section
   - Call-to-action section

2. **Speakers (`/speakers`)**
   - Grid of speaker cards
   - Interactive hover effects
   - Detailed speaker modal on click
   - Social media links

3. **Schedule (`/schedule`)**
   - Timeline view of event
   - Color-coded session types
   - Time and speaker details
   - Download schedule option

4. **Team (`/team`)**
   - Core team showcase
   - Team leads grid
   - Contact information
   - Join team CTA

5. **Gallery (`/gallery`)**
   - Past events photos
   - Video highlights
   - Event statistics
   - Image modal viewer

6. **Contact (`/contact`)**
   - Registration form
   - Ticket options
   - Contact information
   - FAQ section
   - Map location

### 🎯 Key Features

#### Animations
- Framer Motion for smooth page transitions
- Scroll-triggered animations
- Hover effects on all interactive elements
- Count-up animations for statistics
- Modal transitions

#### Responsive Design
- Mobile-first approach
- Breakpoints: mobile (<768px), tablet (768-1024px), desktop (>1024px)
- Hamburger menu for mobile
- Optimized layouts for all screens

#### Navigation
- Fixed header with scroll effects
- Active route highlighting
- Smooth scroll behavior
- Mobile menu with animations

### 🛠️ Customization Guide

#### Update Event Date
Edit `src/components/home/HeroSection.jsx`:
```javascript
<span className="text-lg">March 15, 2025</span>
```

#### Change Colors
Edit `tailwind.config.js`:
```javascript
tedx: {
  red: '#EB0028',  // Change this
}
```

#### Add/Edit Speakers
Edit `src/pages/Speakers.jsx`:
```javascript
const speakers = [
  {
    id: 1,
    name: "Speaker Name",
    title: "Title",
    company: "Company",
    // ... add more fields
  }
]
```

#### Update Schedule
Edit `src/pages/Schedule.jsx`:
```javascript
const schedule = [
  {
    time: "09:00 AM - 09:30 AM",
    title: "Session Title",
    // ... add more fields
  }
]
```

#### Modify Team
Edit `src/pages/Team.jsx`:
```javascript
const teams = {
  core: [...],
  leads: [...]
}
```

### 📦 Dependencies Explained

**Production:**
- `react` & `react-dom`: Core React library
- `react-router-dom`: Page routing
- `framer-motion`: Animations
- `lucide-react`: Icon library

**Development:**
- `vite`: Build tool
- `tailwindcss`: CSS framework
- `autoprefixer` & `postcss`: CSS processing
- `@vitejs/plugin-react`: React support for Vite

### 🚀 Deployment Options

#### Vercel
```bash
npm install -g vercel
vercel
```

#### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

#### GitHub Pages
Add to `vite.config.js`:
```javascript
base: '/repo-name/'
```
Then:
```bash
npm run build
# Deploy dist/ folder
```

### 🔌 Backend Integration Points

For full functionality, you'll need to integrate:

1. **Contact Form** (`src/pages/Contact.jsx`)
   - POST to `/api/register`
   - Handle form submission

2. **Registration** (Multiple places)
   - POST to `/api/registration`
   - Payment gateway integration

3. **Content Management**
   - Fetch speakers from `/api/speakers`
   - Fetch schedule from `/api/schedule`
   - Fetch team from `/api/team`

4. **Gallery**
   - Fetch images from CDN or `/api/gallery`
   - Video hosting integration

### 🎨 Design Assets Needed

To complete the design, add:
- Speaker photos (replace placeholder initials)
- Event photos for gallery
- Sponsor logos
- Video thumbnails
- Team member photos

### 📱 Testing Checklist

- [ ] All pages load correctly
- [ ] Navigation works on all pages
- [ ] Mobile menu functions properly
- [ ] Forms validate correctly
- [ ] Animations are smooth
- [ ] All links work
- [ ] Responsive on all devices
- [ ] Cross-browser compatibility

### 🐛 Troubleshooting

**Port already in use:**
```bash
# Kill process on port 5173
npx kill-port 5173
npm run dev
```

**Dependencies not installing:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Build errors:**
```bash
# Clear build cache
rm -rf dist
npm run build
```

### 💡 Tips

1. **Development:**
   - Use React DevTools browser extension
   - Enable Tailwind CSS IntelliSense in VS Code
   - Use Prettier for code formatting

2. **Performance:**
   - Images should be optimized (WebP format recommended)
   - Use lazy loading for images
   - Minimize bundle size

3. **SEO:**
   - Add meta tags in `index.html`
   - Implement React Helmet for dynamic meta
   - Add sitemap.xml

### 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)

### 📞 Support

For technical issues or questions:
- Check the README.md
- Review component comments
- Contact: contact@tedxnitsrinagar.com

---

**Happy Coding! 🚀**

This frontend is ready to be connected to your backend services.


