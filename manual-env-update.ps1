# CalmConnect Manual Environment Variables Update
# Use these commands to update environment variables manually

Write-Host "🔧 CalmConnect Manual Environment Variables Update" -ForegroundColor Green
Write-Host "===============================================" -ForegroundColor Green
Write-Host ""

Write-Host "📝 Copy and run these commands with your actual values:" -ForegroundColor Yellow
Write-Host ""

Write-Host "1. Update GEMINI_API_KEY:" -ForegroundColor Cyan
Write-Host 'gcloud run services update calmconnect --region=asia-south1 --set-env-vars GEMINI_API_KEY="YOUR_ACTUAL_GEMINI_API_KEY"' -ForegroundColor White
Write-Host ""

Write-Host "2. Update Gmail credentials:" -ForegroundColor Cyan
Write-Host 'gcloud run services update calmconnect --region=asia-south1 --set-env-vars EMAIL_USER="your-email@gmail.com",EMAIL_PASSWORD="your-app-password"' -ForegroundColor White
Write-Host ""

Write-Host "3. Update Google OAuth credentials:" -ForegroundColor Cyan
Write-Host 'gcloud run services update calmconnect --region=asia-south1 --set-env-vars GOOGLE_CLIENT_ID="your-client-id",GOOGLE_CLIENT_SECRET="your-client-secret"' -ForegroundColor White
Write-Host ""

Write-Host "4. Update Twilio credentials (optional):" -ForegroundColor Cyan
Write-Host 'gcloud run services update calmconnect --region=asia-south1 --set-env-vars TWILIO_ACCOUNT_SID="your-account-sid",TWILIO_AUTH_TOKEN="your-auth-token",TWILIO_PHONE_NUMBER="your-twilio-phone"' -ForegroundColor White
Write-Host ""

Write-Host "5. Update all at once (replace with your actual values):" -ForegroundColor Cyan
Write-Host 'gcloud run services update calmconnect --region=asia-south1 --set-env-vars DATABASE_URL="postgresql://neondb_owner:npg_KfO0l4dVCyJP@ep-wispy-thunder-adm7x8dy-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",JWT_SECRET="your-super-secure-jwt-secret-key-change-in-production",PHONE_ENCRYPTION_KEY="phone-encryption-key-change-this",GEMINI_API_KEY="YOUR_GEMINI_API_KEY",NODE_ENV=production,BASE_URL="https://calmconnect-g7wfxf7cvq-el.a.run.app",EMAIL_USER="your-email@gmail.com",EMAIL_PASSWORD="your-app-password",GOOGLE_CLIENT_ID="your-client-id",GOOGLE_CLIENT_SECRET="your-client-secret"' -ForegroundColor White
Write-Host ""

Write-Host "🔍 To check current environment variables:" -ForegroundColor Yellow
Write-Host "gcloud run services describe calmconnect --region=asia-south1 --format='value(spec.template.spec.containers[0].env[].name,spec.template.spec.containers[0].env[].value)'" -ForegroundColor White
Write-Host ""

Write-Host "🌐 Your application URL: https://calmconnect-g7wfxf7cvq-el.a.run.app" -ForegroundColor Green
