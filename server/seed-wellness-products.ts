import { getDb } from "./db";
import { wellnessProducts } from "../shared/schema";

const sampleProducts = [
  {
    name: "Headspace: Guide to Meditation and Mindfulness",
    description: "A comprehensive guide to meditation and mindfulness practices for beginners and experienced practitioners.",
    category: "books",
    imageUrl: "https://m.media-amazon.com/images/I/51Q8Q8Q8Q8L._SX342_.jpg",
    affiliateUrl: "https://amzn.to/3Q8Q8Q8Q8L",
    tags: "meditation,mindfulness,books,mental-health",
    isActive: true
  },
  {
    name: "Calm Premium Subscription",
    description: "Access to premium meditation, sleep stories, and mindfulness content.",
    category: "courses",
    imageUrl: "https://m.media-amazon.com/images/I/41Q8Q8Q8Q8L._SX342_.jpg",
    affiliateUrl: "https://amzn.to/3Q8Q8Q8Q8M",
    tags: "meditation,subscription,premium,calm",
    isActive: true
  },
  {
    name: "Ashwagandha Root Extract",
    description: "Natural stress relief and anxiety support supplement with organic ashwagandha.",
    category: "supplements",
    imageUrl: "https://m.media-amazon.com/images/I/51Q8Q8Q8Q8N._SX342_.jpg",
    affiliateUrl: "https://amzn.to/3Q8Q8Q8Q8N",
    tags: "supplements,stress,anxiety,ashwagandha",
    isActive: true
  },
  {
    name: "Weighted Blanket for Anxiety",
    description: "15lb weighted blanket for better sleep and anxiety relief.",
    category: "wellness",
    imageUrl: "https://m.media-amazon.com/images/I/51Q8Q8Q8Q8O._SX342_.jpg",
    affiliateUrl: "https://amzn.to/3Q8Q8Q8Q8O",
    tags: "weighted-blanket,anxiety,sleep,wellness",
    isActive: true
  },
  {
    name: "The Anxiety and Phobia Workbook",
    description: "Step-by-step guide to overcoming anxiety and phobias with proven techniques.",
    category: "books",
    imageUrl: "https://m.media-amazon.com/images/I/51Q8Q8Q8Q8P._SX342_.jpg",
    affiliateUrl: "https://amzn.to/3Q8Q8Q8Q8P",
    tags: "anxiety,phobia,workbook,self-help",
    isActive: true
  },
  {
    name: "Essential Oil Diffuser",
    description: "Ultrasonic aromatherapy diffuser with LED lights for relaxation and stress relief.",
    category: "wellness",
    imageUrl: "https://m.media-amazon.com/images/I/51Q8Q8Q8Q8Q._SX342_.jpg",
    affiliateUrl: "https://amzn.to/3Q8Q8Q8Q8Q",
    tags: "essential-oils,diffuser,aromatherapy,relaxation",
    isActive: true
  },
  {
    name: "CBD Oil for Anxiety",
    description: "Premium CBD oil tincture for natural anxiety and stress relief.",
    category: "supplements",
    imageUrl: "https://m.media-amazon.com/images/I/51Q8Q8Q8Q8R._SX342_.jpg",
    affiliateUrl: "https://amzn.to/3Q8Q8Q8Q8R",
    tags: "cbd,anxiety,stress,oil",
    isActive: true
  },
  {
    name: "Meditation Cushion Set",
    description: "Premium zafu and zabuton meditation cushion set for comfortable practice.",
    category: "meditation",
    imageUrl: "https://m.media-amazon.com/images/I/51Q8Q8Q8Q8S._SX342_.jpg",
    affiliateUrl: "https://amzn.to/3Q8Q8Q8Q8S",
    tags: "meditation,cushion,zafu,zabuton",
    isActive: true
  },
  {
    name: "The Body Keeps the Score",
    description: "Essential reading on trauma and healing by Bessel van der Kolk.",
    category: "books",
    imageUrl: "https://m.media-amazon.com/images/I/51Q8Q8Q8Q8T._SX342_.jpg",
    affiliateUrl: "https://amzn.to/3Q8Q8Q8Q8T",
    tags: "trauma,healing,psychology,books",
    isActive: true
  },
  {
    name: "Yoga Mat for Beginners",
    description: "Non-slip yoga mat perfect for meditation, yoga, and mindfulness practices.",
    category: "wellness",
    imageUrl: "https://m.media-amazon.com/images/I/51Q8Q8Q8Q8U._SX342_.jpg",
    affiliateUrl: "https://amzn.to/3Q8Q8Q8Q8U",
    tags: "yoga,mat,meditation,exercise",
    isActive: true
  }
];

async function seedWellnessProducts() {
  try {
    console.log("Seeding wellness products...");
    const db = getDb();
    
    // Clear existing products
    await db.delete(wellnessProducts);
    console.log("Cleared existing wellness products");
    
    // Insert sample products
    for (const product of sampleProducts) {
      await db.insert(wellnessProducts).values({
        ...product,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
    
    console.log(`Successfully seeded ${sampleProducts.length} wellness products`);
  } catch (error) {
    console.error("Error seeding wellness products:", error);
  }
}

// Run if called directly
if (require.main === module) {
  seedWellnessProducts().then(() => {
    console.log("Seeding completed");
    process.exit(0);
  }).catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  });
}

export { seedWellnessProducts };






