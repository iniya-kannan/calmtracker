# CalmConnect Environment Variables Update Script
# This script helps update environment variables in Cloud Run

param(
    [string]$ProjectId = "calmconnect-470013",
    [string]$Region = "asia-south1",
    [string]$ServiceName = "calmconnect"
)

$ErrorActionPreference = "Stop"

# Colors for output
$Red = "Red"
$Green = "Green"
$Yellow = "Yellow"

Write-Host "🔧 CalmConnect Environment Variables Update Script" -ForegroundColor $Green
Write-Host "===============================================" -ForegroundColor $Green
Write-Host ""

Write-Host "📝 Please provide the following credentials:" -ForegroundColor $Yellow
Write-Host ""

# Get Gemini API Key
$GeminiApiKey = Read-Host "🔑 Enter your GEMINI_API_KEY (from https://makersuite.google.com/app/apikey)"

# Get Gmail credentials
$EmailUser = Read-Host "📧 Enter your Gmail address (EMAIL_USER)"
$EmailPassword = Read-Host "🔐 Enter your Gmail App Password (EMAIL_PASSWORD)" -AsSecureString
$EmailPasswordPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($EmailPassword))

# Get Google OAuth credentials
$GoogleClientId = Read-Host "🔐 Enter your GOOGLE_CLIENT_ID (from Google Cloud Console)"
$GoogleClientSecret = Read-Host "🔐 Enter your GOOGLE_CLIENT_SECRET (from Google Cloud Console)" -AsSecureString
$GoogleClientSecretPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($GoogleClientSecret))

# Get Twilio credentials (optional)
Write-Host ""
Write-Host "📱 Twilio Setup (Optional - press Enter to skip):" -ForegroundColor $Yellow
$TwilioAccountSid = Read-Host "Enter your TWILIO_ACCOUNT_SID (or press Enter to skip)"
$TwilioAuthToken = ""
$TwilioPhoneNumber = ""

if ($TwilioAccountSid) {
    $TwilioAuthToken = Read-Host "Enter your TWILIO_AUTH_TOKEN" -AsSecureString
    $TwilioAuthTokenPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($TwilioAuthToken))
    $TwilioPhoneNumber = Read-Host "Enter your TWILIO_PHONE_NUMBER"
}

Write-Host ""
Write-Host "🚀 Updating environment variables..." -ForegroundColor $Yellow

# Build environment variables string
$EnvVars = @(
    "DATABASE_URL=postgresql://neondb_owner:npg_KfO0l4dVCyJP@ep-wispy-thunder-adm7x8dy-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
    "JWT_SECRET=your-super-secure-jwt-secret-key-change-in-production",
    "PHONE_ENCRYPTION_KEY=phone-encryption-key-change-this",
    "GEMINI_API_KEY=$GeminiApiKey",
    "NODE_ENV=production",
    "BASE_URL=https://calmconnect-g7wfxf7cvq-el.a.run.app",
    "EMAIL_USER=$EmailUser",
    "EMAIL_PASSWORD=$EmailPasswordPlain",
    "GOOGLE_CLIENT_ID=$GoogleClientId",
    "GOOGLE_CLIENT_SECRET=$GoogleClientSecretPlain"
)

# Add Twilio variables if provided
if ($TwilioAccountSid) {
    $EnvVars += "TWILIO_ACCOUNT_SID=$TwilioAccountSid"
    $EnvVars += "TWILIO_AUTH_TOKEN=$TwilioAuthTokenPlain"
    $EnvVars += "TWILIO_PHONE_NUMBER=$TwilioPhoneNumber"
}

# Join environment variables
$EnvVarsString = $EnvVars -join ","

# Update Cloud Run service
Write-Host "📤 Updating Cloud Run service..." -ForegroundColor $Yellow
gcloud run services update $ServiceName --region=$Region --set-env-vars $EnvVarsString

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Environment variables updated successfully!" -ForegroundColor $Green
    Write-Host "🌐 Your application is available at: https://calmconnect-g7wfxf7cvq-el.a.run.app" -ForegroundColor $Green
    Write-Host ""
    Write-Host "📝 Updated variables:" -ForegroundColor $Yellow
    Write-Host "   - GEMINI_API_KEY: ✅ Set" -ForegroundColor $Green
    Write-Host "   - EMAIL_USER: ✅ Set" -ForegroundColor $Green
    Write-Host "   - EMAIL_PASSWORD: ✅ Set" -ForegroundColor $Green
    Write-Host "   - GOOGLE_CLIENT_ID: ✅ Set" -ForegroundColor $Green
    Write-Host "   - GOOGLE_CLIENT_SECRET: ✅ Set" -ForegroundColor $Green
    if ($TwilioAccountSid) {
        Write-Host "   - TWILIO_ACCOUNT_SID: ✅ Set" -ForegroundColor $Green
        Write-Host "   - TWILIO_AUTH_TOKEN: ✅ Set" -ForegroundColor $Green
        Write-Host "   - TWILIO_PHONE_NUMBER: ✅ Set" -ForegroundColor $Green
    } else {
        Write-Host "   - TWILIO_*: ⏭️ Skipped" -ForegroundColor $Yellow
    }
} else {
    Write-Host ""
    Write-Host "❌ Failed to update environment variables" -ForegroundColor $Red
    Write-Host "Please check your credentials and try again" -ForegroundColor $Red
}

Write-Host ""
Write-Host "🔒 Security Note: Your credentials are now stored securely in Google Cloud Run." -ForegroundColor $Yellow
Write-Host "   They are encrypted and only accessible to your application." -ForegroundColor $Yellow
