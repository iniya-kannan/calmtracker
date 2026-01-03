# Setup Wellness Products for E-commerce
Write-Host "Setting up wellness products for the store..." -ForegroundColor Green

# Database connection details
$DATABASE_URL = "postgresql://neondb_owner:npg_KfO0l4dVCyJP@ep-wispy-thunder-adm7x8dy-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"

# Sample wellness products
$products = @(
    @{
        name = "Mindful Meditation Cushion"
        description = "Premium memory foam meditation cushion for comfortable sitting practice. Perfect for daily meditation sessions."
        price = "1299.00"
        originalPrice = "1599.00"
        category = "meditation"
        stockQuantity = 25
        tags = "meditation,cushion,comfort,zen"
    },
    @{
        name = "Calm Essential Oil Blend"
        description = "Natural essential oil blend with lavender, chamomile, and bergamot. Promotes relaxation and stress relief."
        price = "599.00"
        originalPrice = "799.00"
        category = "wellness"
        stockQuantity = 50
        tags = "essential oils,relaxation,stress relief,natural"
    },
    @{
        name = "Anxiety Relief Supplements"
        description = "Natural supplement blend with Ashwagandha, L-Theanine, and Magnesium. Supports calm mood and stress management."
        price = "899.00"
        originalPrice = "1199.00"
        category = "supplements"
        stockQuantity = 30
        tags = "supplements,anxiety relief,natural,ashwagandha"
    },
    @{
        name = "Mindfulness Journal"
        description = "Guided mindfulness journal with daily prompts, gratitude exercises, and reflection pages. 90-day journey."
        price = "399.00"
        originalPrice = "499.00"
        category = "books"
        stockQuantity = 40
        tags = "journal,mindfulness,gratitude,reflection"
    },
    @{
        name = "Breathing Exercise App Premium"
        description = "Premium access to guided breathing exercises, meditation sessions, and stress management tools."
        price = "299.00"
        originalPrice = "399.00"
        category = "courses"
        stockQuantity = 999
        tags = "app,breathing,meditation,premium"
    },
    @{
        name = "Weighted Blanket for Sleep"
        description = "15lb weighted blanket made with premium cotton. Promotes better sleep and reduces anxiety."
        price = "2499.00"
        originalPrice = "2999.00"
        category = "wellness"
        stockQuantity = 15
        tags = "weighted blanket,sleep,anxiety relief,comfort"
    },
    @{
        name = "CBT Workbook for Anxiety"
        description = "Comprehensive Cognitive Behavioral Therapy workbook with exercises and worksheets for anxiety management."
        price = "699.00"
        originalPrice = "899.00"
        category = "books"
        stockQuantity = 35
        tags = "CBT,anxiety,workbook,therapy"
    },
    @{
        name = "Stress Relief Tea Collection"
        description = "Curated collection of herbal teas including chamomile, peppermint, and passionflower. 30 tea bags."
        price = "449.00"
        originalPrice = "599.00"
        category = "wellness"
        stockQuantity = 60
        tags = "tea,herbal,stress relief,relaxation"
    },
    @{
        name = "Meditation Timer & Bell"
        description = "Beautiful wooden meditation timer with gentle bell sounds. Perfect for timed meditation sessions."
        price = "799.00"
        originalPrice = "999.00"
        category = "meditation"
        stockQuantity = 20
        tags = "timer,meditation,bell,zen"
    },
    @{
        name = "Online Anxiety Management Course"
        description = "8-week comprehensive online course covering anxiety management techniques, CBT exercises, and mindfulness practices."
        price = "1999.00"
        originalPrice = "2499.00"
        category = "courses"
        stockQuantity = 999
        tags = "course,anxiety management,CBT,online"
    }
)

# SQL commands to insert products
$sqlCommands = @"

-- Clear existing products (optional - comment out if you want to keep existing)
-- DELETE FROM products;

-- Insert wellness products
"@

foreach ($product in $products) {
    $sqlCommands += @"
INSERT INTO products (name, description, price, original_price, category, stock_quantity, tags, is_active) 
VALUES (
    '$($product.name -replace "'", "''")',
    '$($product.description -replace "'", "''")',
    $($product.price),
    $($product.originalPrice),
    '$($product.category)',
    $($product.stockQuantity),
    '$($product.tags)',
    1
);

"@
}

try {
    # Execute the SQL commands
    Write-Host "Adding wellness products to database..." -ForegroundColor Yellow
    $sqlCommands | psql $DATABASE_URL
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Wellness products setup completed successfully!" -ForegroundColor Green
        Write-Host "Added $($products.Count) products to the store:" -ForegroundColor Cyan
        foreach ($product in $products) {
            Write-Host "  - $($product.name) (₹$($product.price))" -ForegroundColor White
        }
        Write-Host ""
        Write-Host "Categories available:" -ForegroundColor Cyan
        $categories = $products | ForEach-Object { $_.category } | Sort-Object -Unique
        foreach ($category in $categories) {
            Write-Host "  - $category" -ForegroundColor White
        }
    } else {
        Write-Host "Product setup failed with exit code: $LASTEXITCODE" -ForegroundColor Red
    }
} catch {
    Write-Host "Error during product setup: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "Wellness products setup script completed." -ForegroundColor Green







