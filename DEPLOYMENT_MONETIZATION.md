# Deployment & Monetization Setup

## Prerequisites for AdSense Integration

### 1. Domain & Hosting
- **Domain**: Purchase a domain (e.g., `betterlottopick.com`)
- **Hosting Options**:
  - Vercel (recommended for React apps)
  - Netlify 
  - AWS S3 + CloudFront
  - Traditional hosting (HostGator, GoDaddy, etc.)

### 2. Google AdSense Setup Steps

#### Step 1: Create AdSense Account
1. Go to [Google AdSense](https://www.google.com/adsense/)
2. Sign up with your Google account
3. Add your website URL
4. Choose your country/territory and payment method

#### Step 2: Site Verification & Approval
1. Google will review your site (can take 1-14 days)
2. Requirements for approval:
   - Original, high-quality content
   - Easy navigation and user experience
   - Privacy policy page (required)
   - Terms of service page
   - About page
   - Contact information

#### Step 3: Get Your Publisher ID
1. Once approved, get your Publisher ID from AdSense dashboard
2. Format: `ca-pub-1234567890123456`

### 3. Configure Environment Variables

Create `.env` file in `/client/`:
```
VITE_ADSENSE_PUBLISHER_ID=ca-pub-YOUR-ACTUAL-ID
```

### 4. Add Required Pages

#### Privacy Policy (Required for AdSense)
Create `client/public/privacy-policy.html` with:
- Data collection practices
- Cookie usage
- Third-party advertising (Google AdSense)
- Contact information

#### Terms of Service
Create `client/public/terms.html` with:
- Service usage terms
- Disclaimer about lottery advice
- Limitation of liability

### 5. Update HTML Head for AdSense

In `client/index.html`, add after getting Publisher ID:
```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR-ACTUAL-ID"
        crossorigin="anonymous"></script>
```

### 6. Deployment Commands

```bash
# Build production version
npm run build

# Deploy to Vercel
npx vercel --prod

# Or deploy to Netlify
npm install -g netlify-cli
netlify deploy --prod --dir=client/dist
```

## Ad Optimization Tips

### 1. Ad Placement Strategy
- **Current Setup**: Sidebar ads (200px wide)
- **Future Options**:
  - Banner ads above/below content (728x90)
  - Mobile responsive ads
  - In-content ads between results

### 2. Traffic Generation
- SEO optimize for keywords: "lottery number generator", "random lottery picker"
- Social media marketing
- Content marketing (blog about lottery strategies)

### 3. Revenue Optimization
- **Expected CPM**: $1-5 per 1000 views
- **Target Traffic**: 10,000+ monthly views for meaningful revenue
- **Geographic Focus**: US traffic pays highest rates

## Next Steps After Going Live

1. **Analytics**: Add Google Analytics to track user behavior
2. **A/B Testing**: Test different ad placements and sizes
3. **Content Strategy**: Add lottery news, statistics, tips
4. **Mobile Optimization**: Ensure ads work well on mobile
5. **Page Speed**: Optimize loading times (affects ad revenue)

## Legal Considerations

- Include gambling disclaimers
- Age restrictions (18+ in most states)
- State-specific lottery regulations
- GDPR compliance for EU visitors
- CCPA compliance for California visitors