# ZAIN X CHEAT STORE - Premium Landing Page

An ultra-premium single-page landing site for Zain X Cheat Store featuring glassmorphism design, smooth animations, and responsive layout.

## Features

- **Ultra-premium design** with glassmorphism effects and neon accents
- **Fully responsive** mobile-first design
- **Smooth animations** and micro-interactions
- **Payment modal** with EasyPaisa and Binance options
- **WhatsApp integration** for instant contact
- **Accessibility features** including keyboard navigation and screen reader support

## How to Run

### Using VS Code Live Server

1. **Open in VS Code**
   ```bash
   code zain-x-cheat
   ```

2. **Install Live Server extension** (if not already installed):
   - Go to Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Install "Live Server" by Ritwick Dey

3. **Start Live Server**:
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Or use keyboard shortcut: `Alt+L Alt+O`

### Alternative Methods

**Using Python HTTP server:**
```bash
cd zain-x-cheat
python -m http.server 8000
# Then visit http://localhost:8000
```

**Using Node.js http-server:**
```bash
cd zain-x-cheat
npx http-server
# Then visit http://localhost:8080
```

## File Structure

```
zain-x-cheat/
├── index.html          # Main HTML file
├── assets/
│   ├── styles.css      # All CSS styles
│   └── scripts.js      # JavaScript functionality
└── README.md          # This file
```

## Customization Guide

### Changing WhatsApp Number
1. Open `index.html`
2. Find all instances of `923145951458`
3. Replace with your new WhatsApp number (include country code)

### Changing Payment Details
1. Open `index.html`
2. Search for:
   - EasyPaisa: `03275885920` (Zaheeda Bibi)
   - Binance: `711422429` (Husnain)
3. Replace with your payment details

### Changing Links
- **Discord**: Update `https://discord.gg/VE8Q87Tfdx`
- **YouTube**: Update `https://www.youtube.com/@zainabas-te5nu`
- **WhatsApp**: Update all `wa.me` links

### Color Customization
1. Open `assets/styles.css`
2. Find CSS variables in `:root` section
3. Modify these values:
   - `--accent-cyan`: Main accent color
   - `--accent-teal`: Secondary accent color
   - `--bg-primary`: Background color

## Performance Notes

- **CSS Size**: ~15KB (well under 300KB limit)
- **No external dependencies** (uses vanilla JS)
- **Optimized images** (uses external URLs)
- **Lazy loading** ready for images
- **Compressed and minified** ready for production

## Browser Support

- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+
- **Mobile**: All modern browsers

## Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management in modals
- Screen reader compatible
- High contrast mode support

## Troubleshooting

### Live Server not working?
- Ensure port 5500 is not blocked
- Try different port: `Live Server: Change Port`
- Check firewall settings

### Styles not loading?
- Check file paths in `index.html`
- Ensure `assets/styles.css` exists
- Try hard refresh: `Ctrl+F5`

### Modal not opening?
- Check browser console for errors
- Ensure JavaScript is enabled
- Verify no ad blockers are interfering

## Development Commands

```bash
# Format HTML
npx prettier --write index.html

# Format CSS
npx prettier --write assets/styles.css

# Format JS
npx prettier --write assets/scripts.js
```

## License

This project is created for Zain X Cheat Store. All rights reserved.
