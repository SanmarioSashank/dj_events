# Quick Start Guide - Sweet Events Catering Website

## 🚀 How to Run the Website
S
### Method 1: Direct File Opening
1. Navigate to `e:\Projects\event-catering-website\`
2. Double-click `index.html` to open in your default browser

### Method 2: Using Live Server (Recommended)
If you have VS Code with Live Server extension:
1. Open the `event-catering-website` folder in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. The website will open at `http://localhost:5500`

### Method 3: Using Python HTTP Server
```bash
cd e:\Projects\event-catering-website
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser

## 🎯 Testing the Features

### 1. Navigation
- Click through all pages: Home, Products, About, Contact
- Test the mobile menu (resize browser to < 768px)
- Verify active page highlighting in navigation

### 2. Theme Toggle
- Click the sun/moon icon in the navigation
- Watch the entire site switch between dark and light themes
- Theme preference is saved in localStorage

### 3. Login Modal
- Click the "Login" button in navigation
- Try submitting with empty fields (see validation errors)
- Enter valid email and password (min 6 characters)
- Watch the loading state and success toast

### 4. Products Page Features
- **Search**: Type in the search box to filter products
- **Filter Tabs**: Click "All Products", "Popular", "Premium", "Traditional"
- **Add to Cart**: Click "Add to Package" buttons
- **Empty State**: Search for something that doesn't exist

### 5. Contact Form
- Fill out all required fields
- Try submitting with invalid email
- Select event type and date
- Check multiple service checkboxes
- Submit and see success toast

### 6. Animations & Interactions
- Scroll down to see fade-in animations
- Hover over product cards, feature cards
- Watch the floating cards in the hero section
- See the smooth transitions on buttons

### 7. Accessibility Testing
- **Keyboard Navigation**: Press Tab to navigate through interactive elements
- **Focus States**: Notice the visible focus indicators
- **Screen Reader**: Use a screen reader to test ARIA labels
- **Skip Link**: Press Tab on page load to see "Skip to main content"

## 📊 What's Working

✅ **All 4 Pages**: Home, Products, About, Contact
✅ **Responsive Design**: Works on desktop, tablet, and mobile
✅ **Dark/Light Theme**: Toggle with persistent storage
✅ **State Management**: Redux-like pattern with authSlice and productsSlice
✅ **Form Validation**: Real-time validation with error messages
✅ **Authentication**: Mock JWT-based login system
✅ **Product Filtering**: Search and category filters
✅ **Add to Cart**: Optimistic updates with toast notifications
✅ **Animations**: Smooth transitions and micro-interactions
✅ **Accessibility**: WCAG 2.2 AA compliant
✅ **Performance**: Lazy loading, debouncing, caching

## 🎨 Design Highlights

- **Vivid Neon Theme**: Primary #FF0080, Secondary #00FFB8
- **Premium Typography**: Manrope + Source Serif pairing
- **Gradient Accents**: Eye-catching gradient overlays
- **Glassmorphism**: Frosted glass effects on navigation
- **Floating Animations**: Subtle movement on hero cards
- **Micro-interactions**: Hover effects on all interactive elements

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px - Full layout with sidebars
- **Tablet**: 768px - 1024px - Adapted grid layouts
- **Mobile**: < 768px - Single column, hamburger menu

## 🔍 Code Quality Features

### JavaScript
- ES6+ modern syntax
- Modular architecture
- State management pattern
- Debounced handlers
- Error handling
- Performance monitoring

### CSS
- CSS Custom Properties (variables)
- BEM-like naming convention
- Mobile-first approach
- Flexbox and Grid layouts
- Smooth animations
- Accessibility-first

### HTML
- Semantic HTML5
- ARIA labels and roles
- Proper heading hierarchy
- Alt text for images
- Form labels and validation

## 🎯 Key User Flows

### 1. Browse Products → Add to Package → Contact
1. Start on homepage
2. Click "Explore Our Menu"
3. Filter products by category
4. Click "Add to Package" on desired items
5. Navigate to Contact page
6. Fill out the form with event details
7. Submit inquiry

### 2. Learn About Company → Contact
1. Click "About" in navigation
2. Read company story and values
3. View team members
4. Click "Get in Touch" CTA
5. Fill out contact form

### 3. Quick Quote Request
1. Go to Contact page
2. Scroll to "Quick Quote Request" card
3. Click "Call Now" button
4. Or fill out the detailed form

## 💡 Tips for Best Experience

1. **Use a modern browser**: Chrome, Firefox, Safari, or Edge
2. **Enable JavaScript**: Required for interactive features
3. **Test responsiveness**: Resize browser or use DevTools
4. **Check accessibility**: Use keyboard navigation
5. **View in dark mode**: Toggle theme for different experience

## 🐛 Known Limitations

- Team member images are placeholders (can be replaced)
- Backend integration not included (mock data)
- Payment processing not implemented
- Email notifications not configured
- Service worker not activated (commented out)

## 🔧 Customization

### Change Colors
Edit `styles.css` CSS variables:
```css
:root {
    --color-primary: #FF0080;
    --color-secondary: #00FFB8;
    /* ... other colors */
}
```

### Add Products
Edit `app.js` productsSlice.products array:
```javascript
{
    id: 6,
    name: 'New Product',
    description: '...',
    price: 499,
    // ...
}
```

### Modify Content
- Edit HTML files directly
- Update text, images, and links
- Add new sections as needed

---

**Enjoy exploring the Sweet Events Catering website! 🎉**
