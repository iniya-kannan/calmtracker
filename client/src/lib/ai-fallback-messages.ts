// AI Fallback Messages for CalmConnect Client
// Provides supportive, empathetic messages when AI services are unavailable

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

  // Mood Support Fallback Messages
  static getMoodSupportFallback(): string {
    const messages = [
      "Your feelings are valid, and it's okay to experience a range of emotions. While I'm experiencing technical difficulties, remember that acknowledging your mood is an important step in self-care.",
      "Thank you for checking in with your mood. Your emotional awareness is a valuable skill that contributes to your overall mental wellness journey.",
      "Your willingness to reflect on your emotional state shows great self-awareness. Every moment of emotional reflection is progress toward better mental health.",
      "I appreciate you taking the time to assess your mood. Your emotional intelligence is growing with each moment of self-reflection.",
      "Your commitment to understanding your emotions is admirable. Remember, all feelings are temporary, and your awareness of them is a sign of emotional growth."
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

  // Get appropriate fallback message based on context
  static getFallbackMessage(context: 'counsellor' | 'thought-journal' | 'cbt-exercise' | 'social-exposure' | 'mood' | 'general' = 'general'): string {
    switch (context) {
      case 'counsellor':
        return this.getCounsellorFallback();
      case 'thought-journal':
        return this.getThoughtJournalFallback();
      case 'cbt-exercise':
        return this.getCBTExerciseFallback();
      case 'social-exposure':
        return this.getSocialExposureFallback();
      case 'mood':
        return this.getMoodSupportFallback();
      default:
        return this.getGeneralWellnessFallback();
    }
  }
}
