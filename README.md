# LottoPickerPWA - Secure Lottery Number Generator

A modern Progressive Web App (PWA) for generating secure lottery numbers with server-side logic protection.

## Architecture

- **Frontend**: React 18 PWA with mobile-first design
- **Backend**: Express.js API with protected lottery algorithms  
- **Security**: Server-side picking logic, client cannot inspect algorithms
- **PWA**: Offline support, installable, push notifications
- **Ads**: Ready for Google AdSense integration

## Project Structure

```
lottoPickerPWA/
├── client/         # React PWA frontend
├── server/         # Node.js Express backend
├── shared/         # Shared types and constants
└── README.md
```

## Features

✅ **Secure**: Lottery picking logic completely hidden server-side  
✅ **Mobile-First**: Responsive design optimized for mobile devices  
✅ **PWA**: Installable app with offline capabilities  
✅ **Fast**: Service worker caching and optimized loading  
✅ **Ad-Ready**: Integrated ad placement strategy  

## Games Supported

- Powerball (5/69 + 1/26)
- MegaMillions (5/70 + 1/25) 
- Tennessee Cash (5/35 + 1/5)
- Cash4Life (5/60 + 1/4)
- Lotto America (5/52 + 1/10)

## Development

```bash
# Install dependencies
npm install

# Start development servers
npm run dev        # Starts both client and server
npm run dev:client # React dev server only
npm run dev:server # Express server only

# Build for production
npm run build
npm start
```

## Deployment

Ready for deployment to:
- Vercel (recommended)
- Netlify
- Heroku
- AWS/DigitalOcean

## Security Features

- API rate limiting
- CORS protection
- Input validation
- Cryptographically secure random generation
- No client-side algorithm exposure