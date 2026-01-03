// AI Fallback Messages for CalmConnect
// Provides supportive, empathetic messages when AI services are unavailable

import { MoodSupportResponse, SocialSupportPreExposureResponse, SocialSupportPostExposureResponse } from './gemini-ai';

export class AIFallbackMessages {
  // Counsellor Chat Fallback Messages
  static getCounsellorFallback(): string {
    const messages = [
      "I understand you're reaching out, and I want you to know that's a brave step. While I'm having technical difficulties right now, please remember that your feelings are valid and you're not alone in this journey.",
      "Thank you for sharing with me. I'm experiencing some technical issues at the moment, but I want you to know that reaching out for support is always a positive step. Your feelings matter.",
      "I appreciate you opening up to me. I'm currently having some connection issues, but please know that your courage in seeking support is truly admirable. You're doing the right thing.",
      "I'm sorry I can't respond properly right now due to technical difficulties. Please remember that your feelings are important and valid. You're showing great strength by reaching out.",
      "While I'm experiencing some technical issues, I want you to know that your willingness to share and seek support is a sign of emotional intelligence and self-care. You're on the right path."
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  // Thought Journal Analysis Fallback Messages
  static getThoughtJournalFallback(): string {
    const messages = [
      "Your thoughts and feelings are valid. Take a moment to acknowledge your experience with kindness. Remember, every step you take toward understanding yourself is progress.",
      "Thank you for sharing your thoughts with me. While I'm experiencing technical difficulties, I want you to know that your willingness to reflect and grow is truly admirable.",
      "Your feelings matter, and your courage in exploring them is commendable. Even when technology fails us, your journey toward mental wellness continues to be valuable.",
      "I appreciate you taking the time to reflect on your thoughts and feelings. Your self-awareness is a powerful tool for growth, regardless of any technical issues.",
      "Your thoughts and emotions are important, and your commitment to understanding them shows great emotional intelligence. Keep moving forward on your wellness journey."
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  // CBT Exercise Guidance Fallback Messages
  static getCBTExerciseFallback(): string {
    const messages = [
      "Your commitment to practicing CBT techniques is admirable. While I'm experiencing technical difficulties, remember that every moment you spend on your mental wellness is valuable progress.",
      "Thank you for engaging with these exercises. Your dedication to your mental health journey is inspiring, even when technology presents challenges.",
      "Your willingness to work on cognitive behavioral techniques shows great self-awareness. Keep practicing these skills - they're building your resilience every day.",
      "I appreciate your commitment to these exercises. Your mental wellness journey continues to be meaningful, regardless of any technical issues we might encounter.",
      "Your dedication to CBT practice is commendable. Remember, the skills you're developing are tools you'll carry with you throughout your wellness journey."
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  // Social Exposure Support Fallback Messages
  static getSocialExposureFallback(): string {
    const messages = [
      "Your courage in facing social situations is truly admirable. While I'm experiencing technical difficulties, remember that every step you take toward growth is meaningful progress.",
      "Thank you for working on your social exposure goals. Your determination to overcome anxiety is inspiring, even when technology presents challenges.",
      "Your willingness to step outside your comfort zone shows great strength. Keep moving forward on your journey - every small step counts toward your growth.",
      "I appreciate your commitment to social exposure work. Your courage in facing fears is building resilience that will serve you well in all areas of life.",
      "Your dedication to overcoming social anxiety is commendable. Remember, progress isn't always linear, but your commitment to growth is what matters most."
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  static getSocialExposurePreFallback(): SocialSupportPreExposureResponse {
    const messages: SocialSupportPreExposureResponse[] = [
      {
        encouragement: "You're showing incredible courage by facing this challenge. Every step forward, no matter how small, is a victory worth celebrating.",
        confidenceBooster: "You have the strength within you to handle this situation. Your past experiences have prepared you for this moment.",
        practicalTip: "Take three deep breaths before starting, and remember you can always take a break if needed.",
        affirmation: "I am capable, I am brave, and I can handle whatever comes my way."
      },
      {
        encouragement: "It takes immense bravery to step into discomfort, and you possess that strength.",
        confidenceBooster: "Remember your past successes; you've navigated challenges before and emerged stronger.",
        practicalTip: "Focus on your breath if you feel overwhelmed, and allow yourself to feel the emotions without judgment.",
        affirmation: "I am resilient, I am capable, and I choose courage over comfort."
      }
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  static getSocialExposurePostFallback(): SocialSupportPostExposureResponse {
    const messages: SocialSupportPostExposureResponse[] = [
      {
        celebration: "Congratulations on taking this important step! Your courage to face this challenge is truly inspiring.",
        reflection: [
          "You showed bravery by attempting this exposure",
          "Every attempt builds your confidence and resilience",
          "You're developing important coping skills"
        ],
        learnings: [
          "Anxiety doesn't define your capabilities",
          "Progress happens one step at a time",
          "You're stronger than you think"
        ],
        nextSteps: [
          "Celebrate this achievement, no matter how small",
          "Consider what worked well for you today",
          "Remember this success for future challenges"
        ]
      },
      {
        celebration: "You did it! Acknowledge your incredible effort and the progress you've made.",
        reflection: [
          "You faced your fears and came out stronger",
          "You learned more about your own coping mechanisms",
          "You proved to yourself that you can handle discomfort"
        ],
        learnings: [
          "Growth often happens outside your comfort zone",
          "Self-compassion is key during challenging moments",
          "Every experience, positive or negative, offers a lesson"
        ],
        nextSteps: [
          "Journal about your experience to solidify your learnings",
          "Plan your next small step to continue building momentum",
          "Share your success with a trusted friend or family member"
        ]
      }
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  // Mood Support Fallback Messages
  static getMoodSupportFallback(): MoodSupportResponse {
    const messages: MoodSupportResponse[] = [
      {
        validation: "Your feelings are valid, and it's okay to experience a range of emotions.",
        motivation: "Remember that acknowledging your mood is an important step in self-care.",
        quickTip: "Try a quick mindfulness exercise."
      },
      {
        validation: "It takes courage to acknowledge how you're feeling.",
        motivation: "Be gentle with yourself today. You're doing the best you can.",
        quickTip: "Practice a few deep breaths."
      },
      {
        validation: "Your emotional awareness is a valuable skill.",
        motivation: "Every moment of emotional reflection is progress toward better mental health.",
        quickTip: "Engage in a calming activity."
      }
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  // General Wellness Support Fallback Messages
  static getGeneralWellnessFallback(): string {
    const messages = [
      "Your commitment to mental wellness is inspiring. While I'm experiencing technical difficulties, remember that your journey toward better mental health continues to be valuable.",
      "Thank you for prioritizing your mental health. Your dedication to wellness is a testament to your strength and self-awareness.",
      "Your willingness to work on your mental wellness shows great courage. Every step you take toward better mental health is meaningful progress.",
      "I appreciate your commitment to your mental health journey. Your dedication to wellness is building a foundation for a healthier, happier life.",
      "Your focus on mental wellness is commendable. Remember, taking care of your mental health is one of the most important investments you can make in yourself."
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  // Crisis Support Fallback Messages (for serious situations)
  static getCrisisSupportFallback(): string {
    const messages = [
      "I understand you're going through a difficult time, and I want you to know that your feelings are valid. While I'm experiencing technical difficulties, please remember that you're not alone. Consider reaching out to a mental health professional or crisis helpline for immediate support.",
      "Thank you for reaching out during this challenging time. Your courage in seeking support is admirable. While I'm having technical issues, please know that professional help is available and you deserve support.",
      "I appreciate you sharing your struggles with me. Your feelings matter, and you deserve to be heard. While I'm experiencing difficulties, please consider contacting a mental health professional who can provide the support you need.",
      "I'm sorry you're going through such a difficult time. While I'm having technical issues, please remember that your life has value and there are people who want to help you. Professional support is available.",
      "Your pain is real, and you don't have to face it alone. While I'm experiencing technical difficulties, please reach out to a mental health professional or crisis helpline. You deserve support and care."
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  // Get appropriate fallback message based on context
  static getFallbackMessage(
  context: 'counsellor' | 'thought-journal' | 'cbt-exercise' | 'social-exposure' | 'mood' | 'general' | 'crisis' = 'general',
  stage?: 'pre' | 'post' // Add stage parameter
): unknown { // Changed return type to unknown
  switch (context) {
    case 'counsellor':
      return this.getCounsellorFallback();
    case 'thought-journal':
      return this.getThoughtJournalFallback();
    case 'cbt-exercise':
      return this.getCBTExerciseFallback();
    case 'social-exposure':
      if (stage === 'pre') {
        return this.getSocialExposurePreFallback();
      } else if (stage === 'post') {
        return this.getSocialExposurePostFallback();
      }
      return this.getSocialExposureFallback(); // Fallback to original if stage is not specified
    case 'mood':
      return this.getMoodSupportFallback();
    case 'crisis':
      return this.getCrisisSupportFallback();
    default:
      return this.getGeneralWellnessFallback();
  }
}
}