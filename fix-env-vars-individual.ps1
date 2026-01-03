# Fix Environment Variables for CalmConnect - Individual Approach
# This script sets environment variables one by one to avoid concatenation issues

Write-Host "🔧 Fixing Environment Variables for CalmConnect" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Green
Write-Host ""

Write-Host "📋 Setting environment variables individually..." -ForegroundColor Yellow

# Set each environment variable individually
Write-Host "Setting DATABASE_URL..." -ForegroundColor Cyan
gcloud run services update calmconnect --region=asia-south1 --set-env-vars "DATABASE_URL=postgresql://neondb_owner:npg_KfO0l4dVCyJP@ep-wispy-thunder-adm7x8dy-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"

Write-Host "Setting JWT_SECRET..." -ForegroundColor Cyan
gcloud run services update calmconnect --region=asia-south1 --set-env-vars "JWT_SECRET=your-super-secure-jwt-secret-key-change-in-production"

Write-Host "Setting PHONE_ENCRYPTION_KEY..." -ForegroundColor Cyan
gcloud run services update calmconnect --region=asia-south1 --set-env-vars "PHONE_ENCRYPTION_KEY=phone-encryption-key-change-this"

Write-Host "Setting GEMINI_API_KEY..." -ForegroundColor Cyan
gcloud run services update calmconnect --region=asia-south1 --set-env-vars "GEMINI_API_KEY=AIzaSyBcnzmc7n1vtM9zOBlJgSfbcZPW5ukbFAA"

Write-Host "Setting GOOGLE_CLIENT_ID..." -ForegroundColor Cyan
gcloud run services update calmconnect --region=asia-south1 --set-env-vars "GOOGLE_CLIENT_ID=675727563052-2oflqmto18ei42upj63brevcmluk8dfg.apps.googleusercontent.com"

Write-Host "Setting GOOGLE_CLIENT_SECRET..." -ForegroundColor Cyan
gcloud run services update calmconnect --region=asia-south1 --set-env-vars "GOOGLE_CLIENT_SECRET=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"

Write-Host "Setting EMAIL_USER..." -ForegroundColor Cyan
gcloud run services update calmconnect --region=asia-south1 --set-env-vars "EMAIL_USER=sudhainiya2006@gmail.com"

Write-Host "Setting EMAIL_PASSWORD..." -ForegroundColor Cyan
gcloud run services update calmconnect --region=asia-south1 --set-env-vars "EMAIL_PASSWORD=vanp jgrx fnst nwnj"

Write-Host "Setting NODE_ENV..." -ForegroundColor Cyan
gcloud run services update calmconnect --region=asia-south1 --set-env-vars "NODE_ENV=production"

Write-Host "Setting BASE_URL..." -ForegroundColor Cyan
gcloud run services update calmconnect --region=asia-south1 --set-env-vars "BASE_URL=https://calmconnect-675727563052.asia-south1.run.app"

Write-Host ""
Write-Host "✅ Environment variables updated successfully!" -ForegroundColor Green
Write-Host ""

# Verify the update
Write-Host "🔍 Verifying environment variables..." -ForegroundColor Yellow
gcloud run services describe calmconnect --region=asia-south1 --format='value(spec.template.spec.containers[0].env[].name,spec.template.spec.containers[0].env[].value)'

Write-Host ""
Write-Host "🎉 Environment variables have been fixed!" -ForegroundColor Green
Write-Host "Your application should now work properly with the database connection." -ForegroundColor Green
