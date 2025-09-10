#!/bin/bash

echo "🎲 Deploying Better Lottery Picker..."

# Build the client
echo "📦 Building client..."
cd client && npm run build
if [ $? -ne 0 ]; then
  echo "❌ Client build failed"
  exit 1
fi

# Copy files to server (similar to your trivia setup)
echo "🚀 Deploying to server..."
ssh jtdev << 'EOF'
  # Create lottery directory structure
  sudo mkdir -p /var/www/lottery
  sudo chown $USER:$USER /var/www/lottery
  
  echo "📁 Created lottery directory"
EOF

# Upload built files
echo "📤 Uploading files..."
scp -r client/dist/* jtdev:/var/www/lottery/

# Configure nginx for new domain (when you get one)
echo "⚙️  Creating nginx config template..."
ssh jtdev << 'EOF'
  # Create nginx config template for lottery domain
  sudo tee /etc/nginx/sites-available/lottery-template << 'NGINX_EOF'
server {
    listen 80;
    server_name YOUR_LOTTERY_DOMAIN.com www.YOUR_LOTTERY_DOMAIN.com;
    
    root /var/www/lottery;
    index index.html;
    
    # Handle React Router
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
}
NGINX_EOF
  
  echo "📋 Nginx config template created at /etc/nginx/sites-available/lottery-template"
  echo "🔧 Edit this file with your actual domain name, then:"
  echo "   sudo ln -s /etc/nginx/sites-available/lottery-domain /etc/nginx/sites-enabled/"
  echo "   sudo nginx -t"
  echo "   sudo systemctl reload nginx"
  echo "   sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com"
EOF

echo "🎉 Lottery app deployed!"
echo ""
echo "📋 Next steps:"
echo "1. 🌐 Buy a domain name (betterlottopick.com, etc.)"
echo "2. 🔧 Update DNS to point to your server"
echo "3. ⚙️  Configure nginx with your actual domain"
echo "4. 🔒 Get SSL certificate with certbot"
echo "5. 📝 Apply for Google AdSense"