# TEDxNITSrinagar - Premium Frontend

A beautiful, modern, and responsive frontend website for TEDxNITSrinagar built with React, Vite, Tailwind CSS, and Framer Motion.

## 🚀 Features

### Pages
- **Home Page** - Hero section, about TEDx, themes, stats, sponsors, and CTA
- **Speakers** - Speaker profiles with interactive cards and detailed modals
- **Schedule** - Complete event timeline with beautiful animations
- **Team** - Core team and team leads showcase
- **Gallery** - Past events photos and video highlights
- **Contact** - Registration form with ticket options and contact information

### Design Features
- ✨ Premium UI/UX with smooth animations
- 🎨 TEDx red color scheme (#EB0028)
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🌊 Smooth scroll behavior
- 💫 Framer Motion animations throughout
- 🎯 Interactive elements with hover effects
- 🔄 Loading states and transitions
- 📊 Statistics with count-up animations
- 🎭 Modal overlays for detailed content
- 🎨 Gradient backgrounds and glass effects

### Technical Stack
- **Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Routing:** React Router DOM

## 📦 Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd TEDxnit
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run development server:**
```bash
npm run dev
```

4. **Build for production:**
```bash
npm run build
```

5. **Preview production build:**
```bash
npm run preview
```

## 🎨 Customization

### Colors
The main TEDx red color is defined in `tailwind.config.js`:
```javascript
colors: {
  tedx: {
    red: '#EB0028',
    black: '#000000',
    white: '#FFFFFF',
  },
}
```

### Content
To update content:
- **Speakers:** Edit the `speakers` array in `src/pages/Speakers.jsx`
- **Schedule:** Edit the `schedule` array in `src/pages/Schedule.jsx`
- **Team:** Edit the `teams` object in `src/pages/Team.jsx`
- **Gallery:** Edit the `pastEvents` array in `src/pages/Gallery.jsx`

## 📁 Project Structure

```
TEDxnit/
├── public/
├── src/
│   ├── components/
│   │   ├── home/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── AboutSection.jsx
│   │   │   ├── ThemesSection.jsx
│   │   │   ├── StatsSection.jsx
│   │   │   ├── SponsorsSection.jsx
│   │   │   └── CTASection.jsx
│   │   └── layout/
│   │       ├── Header.jsx
│   │       └── Footer.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Speakers.jsx
│   │   ├── Schedule.jsx
│   │   ├── Team.jsx
│   │   ├── Gallery.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎯 Key Components

### Header
- Responsive navigation with mobile menu
- Smooth scroll behavior
- Active route highlighting
- Background change on scroll

### Footer
- Contact information
- Social media links
- Quick links navigation
- Multi-column layout

### Home Sections
1. **Hero** - Animated hero with event details
2. **About** - TEDx information with feature cards
3. **Themes** - Event themes with gradient cards
4. **Stats** - Animated counters for impact
5. **Sponsors** - Tiered sponsor showcase
6. **CTA** - Registration call-to-action

## 🌐 Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎨 Animation Details
- Page transitions with Framer Motion
- Scroll-triggered animations
- Hover effects on interactive elements
- Loading animations
- Count-up statistics
- Smooth page navigation

## 🚀 Performance
- Optimized bundle size
- Lazy loading for images
- Efficient re-renders with React
- CSS optimizations with Tailwind
- Production build optimization

## 📝 License
This project is licensed under the MIT License.

## 🤝 Contributing
This is a frontend-only project. Backend integration points are marked in the code with comments.

## 📧 Contact
For questions about TEDxNITSrinagar:
- Email: contact@tedxnitsrinagar.com
- Website: [TEDxNITSrinagar](#)

## 🎉 Acknowledgments
- TED & TEDx for the inspiration
- NIT Srinagar community
- All contributors and team members

---

**Note:** This is a frontend-only implementation. Backend API integration will be needed for:
- Form submissions
- Registration processing
- Payment gateway
- Content management
- Database connectivity

Built with ❤️ for TEDxNITSrinagar


