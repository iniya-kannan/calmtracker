import { getDb } from "./db";
import { counsellors, counsellorTimeSlots } from "../shared/schema";
import { eq } from "drizzle-orm";

async function seedCounsellorTimeSlots() {
  try {
    console.log("Seeding counsellor time slots...");
    const db = getDb();
    
    // Get all counsellors
    const allCounsellors = await db.select().from(counsellors);
    console.log(`Found ${allCounsellors.length} counsellors`);
    
    // Clear existing time slots
    await db.delete(counsellorTimeSlots);
    console.log("Cleared existing time slots");
    
    // Define time slots for each counsellor based on their availability
    for (const counsellor of allCounsellors) {
      console.log(`Creating time slots for ${counsellor.name}`);
      
      const timeSlots = [];
      
      // Parse available weekdays from JSON
      const availableWeekdays = counsellor.availableWeekdays as string[];
      
      // Map weekday names to numbers (0=Sunday, 1=Monday, etc.)
      const dayMap: { [key: string]: number } = {
        'Sunday': 0,
        'Monday': 1,
        'Tuesday': 2,
        'Wednesday': 3,
        'Thursday': 4,
        'Friday': 5,
        'Saturday': 6
      };
      
      // Add weekday slots
      for (const dayName of availableWeekdays) {
        const dayNumber = dayMap[dayName];
        if (dayNumber !== undefined) {
          // Add multiple time slots for each available day
          const slots = [
            { start: '09:00', end: '10:00' },
            { start: '10:00', end: '11:00' },
            { start: '11:00', end: '12:00' },
            { start: '14:00', end: '15:00' },
            { start: '15:00', end: '16:00' },
            { start: '16:00', end: '17:00' }
          ];
          
          for (const slot of slots) {
            timeSlots.push({
              counsellorId: counsellor.id,
              dayOfWeek: dayNumber,
              startTime: slot.start,
              endTime: slot.end,
              isAvailable: true
            });
          }
        }
      }
      
      // Add weekend slots if available
      if (counsellor.availableWeekends) {
        // Saturday slots
        const saturdaySlots = [
          { start: '10:00', end: '11:00' },
          { start: '11:00', end: '12:00' },
          { start: '14:00', end: '15:00' },
          { start: '15:00', end: '16:00' }
        ];
        
        for (const slot of saturdaySlots) {
          timeSlots.push({
            counsellorId: counsellor.id,
            dayOfWeek: 6, // Saturday
            startTime: slot.start,
            endTime: slot.end,
            isAvailable: true
          });
        }
        
        // Sunday slots
        const sundaySlots = [
          { start: '10:00', end: '11:00' },
          { start: '11:00', end: '12:00' },
          { start: '14:00', end: '15:00' }
        ];
        
        for (const slot of sundaySlots) {
          timeSlots.push({
            counsellorId: counsellor.id,
            dayOfWeek: 0, // Sunday
            startTime: slot.start,
            endTime: slot.end,
            isAvailable: true
          });
        }
      }
      
      // Insert time slots for this counsellor
      if (timeSlots.length > 0) {
        await db.insert(counsellorTimeSlots).values(timeSlots);
        console.log(`Added ${timeSlots.length} time slots for ${counsellor.name}`);
      }
    }
    
    console.log("Successfully seeded counsellor time slots");
  } catch (error) {
    console.error("Error seeding counsellor time slots:", error);
    throw error;
  }
}

// Run if called directly
if (require.main === module) {
  seedCounsellorTimeSlots().then(() => {
    console.log("Time slots seeding completed");
    process.exit(0);
  }).catch((error) => {
    console.error("Time slots seeding failed:", error);
    process.exit(1);
  });
}

export { seedCounsellorTimeSlots };




