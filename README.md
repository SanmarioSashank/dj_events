# Sweet Events Catering Website

A premium, production-ready event catering website featuring a vivid neon design theme.

## 🎨 Design Features

- **Theme**: Vivid/Neon palette with Primary (#FF0080) and Secondary (#00FFB8) colors
- **Typography**: Manrope (headings) + Source Serif (body text)
- **Responsive**: Fully responsive design for all devices
- **Accessibility**: WCAG 2.2 AA compliant with semantic HTML, ARIA labels, and keyboard navigation
- **Performance**: Optimized with lazy loading, code splitting, and caching strategies

## 📄 Pages

1. **Home** (`index.html`) - Hero section, features, product preview, and statistics
2. **Products** (`products.html`) - Detailed product listings with filtering and search
3. **About** (`about.html`) - Company story, values, team, and statistics
4. **Contact** (`contact.html`) - Contact form, information, and FAQ section

## 🛠️ Technical Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties (CSS variables), Grid, Flexbox
- **JavaScript (ES6+)** - Redux-like state management, form validation, animations
- **Design System** - Comprehensive token-based design system

## ✨ Key Features

### State Management
- Redux-style state management with productsSlice
- Session storage for caching
- Optimistic UI updates

### Forms & Validation
- Real-time form validation
- Email validation with regex
- Accessible error messages

### UI Components
- Buttons (primary, secondary, text)
- Toast notifications
- Tooltips for onboarding
- Loading states and skeletons
- Empty states
- Cards and data displays

### Accessibility
- Semantic HTML landmarks
- ARIA labels and roles
- Keyboard navigation
- Screen reader announcements
- Focus management
- Color contrast ≥ 4.5:1

### Performance
- Lazy loading images
- Debounced search/input handlers
- Prefetching critical data
- Web Vitals monitoring (LCP, FID, CLS)
- Code splitting ready

### Animations
- Smooth transitions with ease-in-out
- Floating animations
- Fade-in effects
- Hover micro-interactions
- Loading spinners

## 🎯 Products/Services

1. **Gourmet Popcorn** - Artisanal popcorn in multiple flavors
2. **Cotton Candy** - Fresh-spun colorful cotton candy
3. **Sweet Beeda** - Traditional sweet beeda with premium ingredients
4. **Chocolate Fountain** - Cascading Belgian chocolate fountain
5. **Welcome Drinks** - Fresh lemon-based beverages and mocktails

## 🚀 Getting Started

1. Open `index.html` in a modern web browser
2. Navigate through the pages using the navigation menu
3. Try the theme toggle (dark/light mode)
4. Test the contact form
5. Filter and search products on the Products page

## 📁 File Structure

```
event-catering-website/
├── index.html          # Home page
├── products.html       # Products listing page
├── about.html          # About us page
├── contact.html        # Contact page
├── styles.css          # Main stylesheet with design tokens
├── products.css        # Products page specific styles
├── app.js              # Main JavaScript with state management
├── products.js         # Products page functionality
├── assets/             # Images and media files
│   ├── popcorn.jpg
│   ├── cotton-candy.jpg
│   ├── sweet-beeda.jpg
│   ├── chocolate-fountain.jpg
│   ├── welcome-drinks.jpg
│   └── about-story.jpg
└── README.md           # This file
```

## 🎨 Color Palette

- **Primary**: #FF0080 (Vivid Pink)
- **Secondary**: #00FFB8 (Neon Cyan)
- **Background (Dark)**: #1A1A1A
- **Background (Light)**: #FFFFFF
- **Success**: #00FF88
- **Error**: #FF3366
- **Warning**: #FFB800

## 📱 Responsive Breakpoints

- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px

## ♿ Accessibility Features

- Skip to main content link
- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard-only navigation support
- Focus indicators
- Screen reader announcements
- High contrast colors
- Resizable text

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Notes

- Form submissions are simulated (no backend)
- Product data is stored in JavaScript (would connect to API in production)
- Team member images are placeholders (due to image generation quota limits)

## 🎓 Future Enhancements

- Backend API integration
- Shopping cart functionality
- Payment gateway integration
- Admin dashboard
- Email notifications
- Service worker for offline support
- Progressive Web App (PWA) features

## 👥 Team Images Note

Due to image generation quota limits, placeholder images should be added for:
- `assets/team-1.jpg` - Founder & CEO
- `assets/team-2.jpg` - Head Chef
- `assets/team-3.jpg` - Event Coordinator
- `assets/team-4.jpg` - Operations Manager

You can add your own team photos or use placeholder services like:
- https://placeholder.com/
- https://via.placeholder.com/
- https://picsum.photos/

Recommended size: 400x400px

---

**Built with ❤️ for Sweet Events Catering**
