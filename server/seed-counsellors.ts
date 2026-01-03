import { getDb } from "./db";
import { counsellors } from "../shared/schema";

const sampleCounsellors = [
  {
    name: "Dr. Sarah Johnson",
    experience: 8,
    degree: "PhD in Clinical Psychology",
    specializations: ["Anxiety", "Depression", "CBT"],
    availableWeekdays: ["Monday", "Tuesday", "Wednesday", "Thursday"],
    availableWeekends: true,
    sessionDuration: 60,
    hourlyRate: "120.00",
    bio: "Dr. Sarah Johnson is a licensed clinical psychologist specializing in anxiety and depression. She has over 8 years of experience helping individuals overcome mental health challenges using evidence-based therapies like Cognitive Behavioral Therapy (CBT).",
    profileImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
    isActive: true
  },
  {
    name: "Dr. Michael Chen",
    experience: 12,
    degree: "PhD in Psychology",
    specializations: ["CBT", "Trauma Therapy", "Stress Management"],
    availableWeekdays: ["Monday", "Tuesday", "Wednesday", "Friday"],
    availableWeekends: true,
    sessionDuration: 60,
    hourlyRate: "150.00",
    bio: "Dr. Michael Chen is a CBT specialist with 12 years of experience. He helps clients develop practical coping strategies and overcome negative thought patterns. He has extensive experience in trauma therapy and stress management.",
    profileImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face",
    isActive: true
  },
  {
    name: "Dr. Emily Rodriguez",
    experience: 6,
    degree: "MA in Clinical Psychology",
    specializations: ["Trauma", "PTSD", "EMDR"],
    availableWeekdays: ["Tuesday", "Wednesday", "Thursday"],
    availableWeekends: false,
    sessionDuration: 45,
    hourlyRate: "140.00",
    bio: "Dr. Emily Rodriguez specializes in trauma therapy and PTSD treatment. She uses EMDR and other proven techniques to help clients heal from traumatic experiences. She has a gentle, compassionate approach to therapy.",
    profileImage: "https://images.unsplash.com/photo-1594824627656-cd8b4e5c4b4b?w=300&h=300&fit=crop&crop=face",
    isActive: true
  },
  {
    name: "Dr. James Wilson",
    experience: 15,
    degree: "PhD in Counseling Psychology",
    specializations: ["Marriage Counseling", "Family Therapy", "Communication Skills"],
    availableWeekdays: ["Monday", "Wednesday", "Friday"],
    availableWeekends: true,
    sessionDuration: 90,
    hourlyRate: "180.00",
    bio: "Dr. James Wilson has 15 years of experience in marriage and family counseling. He helps couples and families improve communication, resolve conflicts, and build stronger relationships.",
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    isActive: true
  },
  {
    name: "Dr. Lisa Thompson",
    experience: 10,
    degree: "PhD in Clinical Psychology",
    specializations: ["ADHD", "Learning Disabilities", "Behavioral Therapy"],
    availableWeekdays: ["Monday", "Tuesday", "Thursday", "Friday"],
    availableWeekends: false,
    sessionDuration: 50,
    hourlyRate: "160.00",
    bio: "Dr. Lisa Thompson specializes in ADHD and learning disabilities. She uses behavioral therapy techniques to help children and adults develop better focus, organization, and coping strategies.",
    profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
    isActive: true
  }
];

async function seedCounsellors() {
  try {
    console.log("Seeding counsellors...");
    const db = getDb();
    
    // Clear existing counsellors
    await db.delete(counsellors);
    console.log("Cleared existing counsellors");
    
    // Insert sample counsellors
    for (const counsellor of sampleCounsellors) {
      await db.insert(counsellors).values({
        ...counsellor,
        createdAt: new Date()
      });
    }
    
    console.log(`Successfully seeded ${sampleCounsellors.length} counsellors`);
  } catch (error) {
    console.error("Error seeding counsellors:", error);
    throw error;
  }
}

// Run if called directly
if (require.main === module) {
  seedCounsellors().then(() => {
    console.log("Counsellor seeding completed");
    process.exit(0);
  }).catch((error) => {
    console.error("Counsellor seeding failed:", error);
    process.exit(1);
  });
}

export { seedCounsellors };




