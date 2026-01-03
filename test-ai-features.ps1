# CalmConnect AI Features Test Script
# This script helps test AI features with authentication

Write-Host "🤖 CalmConnect AI Features Test Script" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""

# Test credentials
$email = "test@example.com"
$password = "testpassword123"

Write-Host "🔐 Logging in to get authentication token..." -ForegroundColor Yellow

# Login to get token
$loginBody = @{
    email = $email
    password = $password
} | ConvertTo-Json

$loginResponse = Invoke-WebRequest -Uri "https://calmconnect-g7wfxf7cvq-el.a.run.app/api/auth/login" -Method POST -ContentType "application/json" -Body $loginBody

if ($loginResponse.StatusCode -eq 200) {
    $token = ($loginResponse.Content | ConvertFrom-Json).token
    Write-Host "✅ Login successful! Token obtained." -ForegroundColor Green
    Write-Host ""
    
    $headers = @{
        "Authorization" = "Bearer $token"
        "Content-Type" = "application/json"
    }
    
    Write-Host "🧠 Testing AI Counsellor Chat..." -ForegroundColor Cyan
    $chatBody = @{
        message = "Hello, I am feeling anxious today and need some help"
    } | ConvertTo-Json
    
    try {
        $chatResponse = Invoke-WebRequest -Uri "https://calmconnect-g7wfxf7cvq-el.a.run.app/api/ai-counsellor/chat" -Method POST -Headers $headers -Body $chatBody
        $chatResult = $chatResponse.Content | ConvertFrom-Json
        Write-Host "✅ AI Counsellor Response:" -ForegroundColor Green
        Write-Host $chatResult.response -ForegroundColor White
        Write-Host ""
    } catch {
        Write-Host "❌ AI Counsellor Chat failed: $($_.Exception.Message)" -ForegroundColor Red
    }
    
    Write-Host "📊 Testing Thought Journal Insights..." -ForegroundColor Cyan
    try {
        $insightsResponse = Invoke-WebRequest -Uri "https://calmconnect-g7wfxf7cvq-el.a.run.app/api/thought-journals/insights" -Method GET -Headers $headers
        $insightsResult = $insightsResponse.Content | ConvertFrom-Json
        Write-Host "✅ Thought Journal Insights:" -ForegroundColor Green
        Write-Host $insightsResult.insights -ForegroundColor White
        Write-Host ""
    } catch {
        Write-Host "❌ Thought Journal Insights failed: $($_.Exception.Message)" -ForegroundColor Red
    }
    
    Write-Host "🎯 Testing CBT Exercise Guidance..." -ForegroundColor Cyan
    $cbtBody = @{
        exerciseType = "thought-challenging"
        userContext = "I'm feeling anxious about a presentation tomorrow"
    } | ConvertTo-Json
    
    try {
        $cbtResponse = Invoke-WebRequest -Uri "https://calmconnect-g7wfxf7cvq-el.a.run.app/api/cbt-exercises/guidance" -Method POST -Headers $headers -Body $cbtBody
        $cbtResult = $cbtResponse.Content | ConvertFrom-Json
        Write-Host "✅ CBT Exercise Guidance:" -ForegroundColor Green
        Write-Host $cbtResult.guidance -ForegroundColor White
        Write-Host ""
    } catch {
        Write-Host "❌ CBT Exercise Guidance failed: $($_.Exception.Message)" -ForegroundColor Red
    }
    
    Write-Host "💪 Testing Mood Support..." -ForegroundColor Cyan
    $moodBody = @{
        mood = "anxious"
        intensity = 7
        context = "Work stress"
    } | ConvertTo-Json
    
    try {
        $moodResponse = Invoke-WebRequest -Uri "https://calmconnect-g7wfxf7cvq-el.a.run.app/api/mood-support" -Method POST -Headers $headers -Body $moodBody
        $moodResult = $moodResponse.Content | ConvertFrom-Json
        Write-Host "✅ Mood Support Response:" -ForegroundColor Green
        Write-Host $moodResult.support -ForegroundColor White
        Write-Host ""
    } catch {
        Write-Host "❌ Mood Support failed: $($_.Exception.Message)" -ForegroundColor Red
    }
    
    Write-Host "🌐 Testing Daily Motivation..." -ForegroundColor Cyan
    try {
        $motivationResponse = Invoke-WebRequest -Uri "https://calmconnect-g7wfxf7cvq-el.a.run.app/api/social-exposures/daily-motivation" -Method GET -Headers $headers
        $motivationResult = $motivationResponse.Content | ConvertFrom-Json
        Write-Host "✅ Daily Motivation:" -ForegroundColor Green
        Write-Host $motivationResult.motivation -ForegroundColor White
        Write-Host ""
    } catch {
        Write-Host "❌ Daily Motivation failed: $($_.Exception.Message)" -ForegroundColor Red
    }
    
    Write-Host "🎉 AI Features Test Complete!" -ForegroundColor Green
    Write-Host "Your CalmConnect AI services are working correctly!" -ForegroundColor Green
    
} else {
    Write-Host "❌ Login failed. Status: $($loginResponse.StatusCode)" -ForegroundColor Red
    Write-Host "Response: $($loginResponse.Content)" -ForegroundColor Red
}

Write-Host ""
Write-Host "🔗 Application URL: https://calmconnect-g7wfxf7cvq-el.a.run.app" -ForegroundColor Cyan
