# Manual Deployment Instructions for betterlottopick.com

Since SSH is timing out, here's how to deploy manually through your server control panel or when SSH is working:

## Files Ready for Deployment

- **Web files**: `client/dist/*` (all built files)
- **Nginx config**: `betterlottopick.com.nginx` (ready to copy)

## Step-by-Step Deployment

### 1. Upload Web Files
Upload all files from `client/dist/` to `/var/www/betterlottopick/` on your server.

You can do this via:
- SFTP client (FileZilla, WinSCP, etc.)
- Server control panel file manager
- When SSH is working: `scp -r client/dist/* jtdev:/var/www/betterlottopick/`

### 2. Create Nginx Configuration
Copy the content from `betterlottopick.com.nginx` to `/etc/nginx/sites-available/betterlottopick.com` on your server.

### 3. Enable the Site
```bash
sudo ln -s /etc/nginx/sites-available/betterlottopick.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 4. Get SSL Certificate
```bash
sudo certbot --nginx -d betterlottopick.com -d www.betterlottopick.com
```

### 5. Test
Visit `https://betterlottopick.com` - you should see your lottery app!

## Quick SSH Test Commands (when working)

```bash
# Test connection
ssh jtdev 'echo "Working!"'

# Create directory
ssh jtdev 'sudo mkdir -p /var/www/betterlottopick && sudo chown jason:jason /var/www/betterlottopick'

# Upload files
scp -r client/dist/* jtdev:/var/www/betterlottopick/
```

## Alternative: Hetzner Cloud Console
If SSH continues to fail, you can access your server through Hetzner's web console to run these commands directly.