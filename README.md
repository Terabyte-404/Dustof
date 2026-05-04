# ProClean Services - Professional Cleaning Website

A modern, responsive cleaning services website with advanced booking capabilities, staff profiles, and professional design built with HTML, CSS, and JavaScript.

## 🌟 Features

### Core Functionality
- **Advanced Booking System**: Multi-step booking process with real-time pricing calculator
- **Service Showcase**: Residential, commercial, and specialized cleaning services
- **Staff Profiles**: Professional team member pages with experience and reviews
- **Interactive Gallery**: Filterable before/after photo gallery
- **Customer Testimonials**: Client reviews and ratings display
- **Contact Forms**: Multiple contact methods including emergency service
- **Responsive Design**: Optimized for all devices (desktop, tablet, mobile)

### Advanced Features
- **Real-time Pricing Calculator**: Dynamic pricing based on service type, property size, and frequency
- **Calendar Integration**: Date/time selection with availability checking
- **Emergency Booking Modal**: 24/7 emergency service information
- **Smooth Animations**: Scroll-triggered animations and transitions
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Form Validation**: Comprehensive client-side validation
- **Progress Indicators**: Visual booking progress tracking

## 🚀 Quick Start

### Local Development

1. **Clone or download the project files**
   ```bash
   # If using git
   git clone <repository-url>
   cd cleaning-website
   ```

2. **Start a local web server**
   
   **Option A: Python (Recommended)**
   ```bash
   python -m http.server 8000
   ```
   
   **Option B: Node.js**
   ```bash
   npx serve .
   ```
   
   **Option C: PHP**
   ```bash
   php -S localhost:8000
   ```

3. **Open your browser**
   Navigate to `http://localhost:8000`

### File Upload to Hosting

1. Upload all files to your web hosting directory
2. Ensure the file structure is maintained:
   ```
   /
   ├── index.html
   ├── styles.css
   ├── script.js
   └── README.md
   ```
3. Visit your domain to see the live website

## 📁 File Structure

```
cleaning-website/
├── index.html          # Main HTML structure
├── styles.css          # Complete styling and responsive design
├── script.js           # All JavaScript functionality
└── README.md           # This documentation file
```

## 🎨 Customization Guide

### Branding Changes

#### Company Information
Edit these values in `index.html`:
- Company name: Update "ProClean" in the navigation and footer
- Contact information: Phone numbers, email addresses
- Service areas: Geographic coverage information

#### Color Scheme
Modify CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2563eb;      /* Main brand color */
    --secondary-color: #10b981;    /* Accent color */
    --accent-color: #f59e0b;       /* Highlight color */
    /* Add more color variables as needed */
}
```

#### Typography
Change fonts in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

Update font family in `styles.css`:
```css
body {
    font-family: 'YourFont', sans-serif;
}
```

### Service Configuration

#### Pricing Structure
Update pricing in `script.js`:
```javascript
const pricing = {
    'residential-regular': { base: 120, perSqft: 0.15, bedroom: 20, bathroom: 25 },
    'residential-deep': { base: 200, perSqft: 0.25, bedroom: 30, bathroom: 35 },
    // Add more service types as needed
};
```

#### Service Types
Modify service options in `index.html`:
```html
<select id="service-type" name="serviceType" required>
    <option value="your-service-type">Your Service Name</option>
    <!-- Add more options -->
</select>
```

### Staff Profiles

#### Add New Team Members
In `index.html`, duplicate the staff-member structure:
```html
<div class="staff-member">
    <div class="staff-image">
        <img src="path/to/photo.jpg" alt="Staff Name">
    </div>
    <div class="staff-info">
        <h3>Staff Name</h3>
        <p class="staff-title">Job Title</p>
        <!-- Add staff details -->
    </div>
</div>
```

#### Update Staff Information
- Change profile photos by updating image sources
- Modify experience, specialties, and ratings
- Update bio descriptions

### Gallery Management

#### Add New Images
1. Upload images to your hosting or use external URLs
2. Add gallery items in `index.html`:
```html
<div class="gallery-item" data-category="residential">
    <img src="path/to/image.jpg" alt="Description">
    <div class="gallery-overlay">
        <h4>Project Title</h4>
        <p>Project Description</p>
    </div>
</div>
```

#### Gallery Categories
- Use `data-category` attributes for filtering
- Add new filter buttons as needed
- Categories can be combined (e.g., `data-category="residential before-after"`)

## 🔧 Technical Details

### Browser Compatibility
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile Safari iOS 12+
- ✅ Chrome Mobile Android 7+

### Performance Features
- **Lazy Loading**: Images load as they come into view
- **Optimized Animations**: CSS transforms for smooth 60fps animations
- **Efficient JavaScript**: Event delegation and optimized selectors
- **Responsive Images**: Properly sized for different devices

### SEO Optimization
- Semantic HTML5 structure
- Meta tags for search engines
- Alt tags for all images
- Proper heading hierarchy
- Clean URL structure

## 📱 Mobile Responsiveness

The website is fully responsive with breakpoints at:
- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

### Mobile Features
- Collapsible navigation menu
- Touch-friendly buttons and forms
- Optimized image sizes
- Simplified booking flow

## 🛠️ Advanced Configuration

### Form Integration

#### Email Service Integration
Replace the form submission in `script.js` with your email service:
```javascript
function submitBooking() {
    // Replace with your email service API call
    fetch('https://your-email-service.com/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
    });
}
```

#### Analytics Integration
Add your tracking code in `index.html` before the closing `</head>` tag:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Calendar Integration

For real calendar integration, replace the date/time selection with:
- Google Calendar API
- Microsoft Graph API
- Calendly integration
- Custom booking system API

## 🚀 Deployment

### Static Hosting Options
1. **Netlify**: Drag and drop deployment
2. **Vercel**: Git-based deployment
3. **GitHub Pages**: Free static hosting
4. **Firebase Hosting**: Google's static hosting
5. **Traditional Hosting**: Upload files via FTP

### Domain Configuration
1. Point your domain to the hosting provider
2. Configure SSL certificate (most providers offer free SSL)
3. Set up email forwarding if needed

## 🔒 Security Considerations

### Client-Side Validation
- All forms include client-side validation
- Email format validation
- Phone number format checking
- Required field validation

### Recommended Server-Side Improvements
- Server-side form validation
- CSRF protection
- Rate limiting for form submissions
- Input sanitization

## 📞 Support

### Common Issues

#### Images Not Loading
- Check image URLs and file paths
- Ensure images are accessible
- Verify file permissions on hosting

#### Forms Not Submitting
- Check JavaScript console for errors
- Verify form validation is passing
- Test with different browsers

#### Mobile Menu Not Working
- Ensure JavaScript is loading properly
- Check for CSS conflicts
- Test on actual mobile devices

### Getting Help
1. Check browser console for JavaScript errors
2. Validate HTML and CSS using online validators
3. Test on different browsers and devices
4. Review this documentation for configuration options

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🔄 Updates

### Version 1.0 Features
- Complete booking system
- Responsive design
- Staff profiles
- Interactive gallery
- Contact forms
- Emergency service modal

### Planned Future Updates
- Admin dashboard for booking management
- Customer account system
- Payment processing integration
- SMS notifications
- Advanced analytics dashboard
- Multi-language support

---

**Built with ❤️ using HTML, CSS, and JavaScript**
