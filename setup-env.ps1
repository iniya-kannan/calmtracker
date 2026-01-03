# Setup Environment File for Local Development
Write-Host "Setting up .env file for local development..." -ForegroundColor Green

$envContent = @"
# Database Configuration (using SQLite for local development)
DATABASE_URL=file:./dev.db

# JWT Configuration (generate secure keys)
JWT_SECRET=your-super-secure-jwt-secret-key-for-local-dev-change-this
PHONE_ENCRYPTION_KEY=phone-encryption-key-for-local-dev-change-this

# Application Configuration
NODE_ENV=development
BASE_URL=http://localhost:5000

# Optional: AI Services (for full functionality)
# GEMINI_API_KEY=your-gemini-api-key

# Optional: OAuth (for Google login)
# GOOGLE_CLIENT_ID=your-google-oauth-client-id
# GOOGLE_CLIENT_SECRET=your-google-oauth-client-secret

# Optional: SMS Verification
# TWILIO_ACCOUNT_SID=your-twilio-account-sid
# TWILIO_AUTH_TOKEN=your-twilio-auth-token
# TWILIO_PHONE_NUMBER=+1234567890

# Optional: Email Service
# EMAIL_USER=your-email@gmail.com
# EMAIL_PASSWORD=your-app-password

# Optional: Payment Gateways
# RAZORPAY_KEY_ID=your-razorpay-key-id
# RAZORPAY_KEY_SECRET=your-razorpay-key-secret
# STRIPE_SECRET_KEY=your-stripe-secret-key
# STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
"@

$envContent | Out-File -FilePath ".env" -Encoding UTF8
Write-Host "✅ .env file created successfully!" -ForegroundColor Green
Write-Host "⚠️  Note: Using SQLite for local development. For PostgreSQL, update DATABASE_URL in .env" -ForegroundColor Yellow






