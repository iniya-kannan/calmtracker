# Fix Environment Variables for CalmConnect
# This script properly sets environment variables individually

Write-Host "🔧 Fixing Environment Variables for CalmConnect" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Green
Write-Host ""

# Define all environment variables properly
$envVars = @{
    "DATABASE_URL" = "postgresql://neondb_owner:npg_KfO0l4dVCyJP@ep-wispy-thunder-adm7x8dy-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require`&channel_binding=require"
    "JWT_SECRET" = "your-super-secure-jwt-secret-key-change-in-production"
    "PHONE_ENCRYPTION_KEY" = "phone-encryption-key-change-this"
    "GEMINI_API_KEY" = "AIzaSyBcnzmc7n1vtM9zOBlJgSfbcZPW5ukbFAA"
    "GOOGLE_CLIENT_ID" = "675727563052-2oflqmto18ei42upj63brevcmluk8dfg.apps.googleusercontent.com"
    "GOOGLE_CLIENT_SECRET" = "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"
    "EMAIL_USER" = "sudhainiya2006@gmail.com"
    "EMAIL_PASSWORD" = "vanp jgrx fnst nwnj"
    "NODE_ENV" = "production"
    "BASE_URL" = "https://calmconnect-675727563052.asia-south1.run.app"
}

Write-Host "📋 Setting environment variables individually..." -ForegroundColor Yellow

# Build the environment variables string properly
$envString = ""
foreach ($key in $envVars.Keys) {
    $value = $envVars[$key]
    if ($envString -eq "") {
        $envString = "$key=$value"
    } else {
        $envString = "$envString,$key=$value"
    }
}

Write-Host "🔧 Updating Cloud Run service..." -ForegroundColor Yellow
gcloud run services update calmconnect --region=asia-south1 --set-env-vars $envString

Write-Host ""
Write-Host "✅ Environment variables updated successfully!" -ForegroundColor Green
Write-Host ""

# Verify the update
Write-Host "🔍 Verifying environment variables..." -ForegroundColor Yellow
gcloud run services describe calmconnect --region=asia-south1 --format='value(spec.template.spec.containers[0].env[].name,spec.template.spec.containers[0].env[].value)'

Write-Host ""
Write-Host "🎉 Environment variables have been fixed!" -ForegroundColor Green
Write-Host "Your application should now work properly with the database connection." -ForegroundColor Green
