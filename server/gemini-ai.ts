import { GoogleGenerativeAI } from '@google/generative-ai';
import { AIFallbackMessages } from './ai-fallback-messages';
import { aiServiceManager } from './ai-service-manager';

export interface MoodSupportResponse {
  validation: string;
  motivation: string;
  quickTip?: string;
}

export interface SocialSupportPreExposureResponse {
  encouragement: string;
  confidenceBooster: string;
  practicalTip: string;
  affirmation: string;
}

export interface SocialSupportPostExposureResponse {
  celebration: string;
  reflection: string[];
  learnings: string[];
  nextSteps: string[];
}

// Hardcoded API key to avoid environment variable issues
const GEMINI_API_KEY = "AIzaSyBcnzmc7n1vtM9zOBlJgSfbcZPW5ukbFAA";

let genAI: GoogleGenerativeAI | null = null;
let model: any = null;

function initializeGemini() {
  console.log('Initializing Gemini...');
  console.log('Using hardcoded API key, length:', GEMINI_API_KEY.length);
  
  if (!GEMINI_API_KEY) {
    console.error('GEMINI_API_KEY is not available');
    throw new Error('GEMINI_API_KEY is required');
  }
  
  if (!genAI) {
    console.log('Creating new Gemini instance...');
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    console.log('Gemini instance created successfully');
  }
  
  return { genAI, model };
}

// Alternative function that accepts API key as parameter
export function initializeGeminiWithKey(apiKey?: string) {
  const keyToUse = apiKey || GEMINI_API_KEY;
  console.log('Initializing Gemini with key, length:', keyToUse.length);
  
  if (!keyToUse) {
    console.error('No API key provided');
    throw new Error('API key is required');
  }
  
  const tempGenAI = new GoogleGenerativeAI(keyToUse);
  const tempModel = tempGenAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  console.log('Temporary Gemini instance created successfully');
  
  return { genAI: tempGenAI, model: tempModel };
}

export class GeminiAIService {
  // AI Counsellor Chat
  async generateCounsellorResponse(
    userMessage: string,
    journalEntry: any = null,
    conversationHistory: Array<{ role: string; content: string }> = []
  ): Promise<string> {
    const cacheKey = `counsellor_${userMessage.substring(0, 50)}_${Date.now()}`;
    
    const result = await aiServiceManager.executeAIService(
      'counsellor-chat',
      async () => {
        let prompt = `You are a warm, empathetic AI wellness counsellor specializing in anxiety support and mental health. You provide:
- Compassionate, non-judgmental responses
- Evidence-based cognitive behavioral therapy techniques  
- Motivational support and encouragement
- Practical coping strategies
- Active listening and validation

Guidelines:
- Keep responses supportive and under 150 words
- Ask thoughtful follow-up questions
- Validate emotions while gently challenging negative thought patterns
- Suggest practical techniques when appropriate
- Maintain professional boundaries

Current conversation context:`;

        if (conversationHistory.length > 0) {
          prompt += `

Previous conversation:
`;
          conversationHistory.forEach(msg => {
            prompt += `${msg.role === 'user' ? 'User' : 'Counsellor'}: ${msg.content}\n`;
          });
        }

        if (journalEntry) {
          prompt += `

User's journal entry context:
- Situation: ${journalEntry.situation}
- Negative thought: ${journalEntry.negativeThought}
- Emotion: ${journalEntry.emotion} (intensity: ${journalEntry.emotionIntensity}/10)
- Reframing attempt: ${journalEntry.reframing || 'Not yet attempted'}`;
        }

        prompt += `

User's current message: "${userMessage}"        
Respond as a supportive counsellor:`;

        const { model: geminiModel } = initializeGemini();
        const result = await geminiModel.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        return text === '' ? undefined : text;
      },
      'getCounsellorFallback',
      cacheKey,
      300000 // 5 minutes cache
    );

    return result.data || '';
  }

  // Thought Journal AI Analysis
  async analyzeThoughtEntry(
    situation: string,
    thoughts: string,
    emotions: string,
    behaviors: string,
    reframe?: string
  ): Promise<string> {
    const cacheKey = `thought_analysis_${situation.substring(0, 30)}_${thoughts.substring(0, 30)}`;
    
    const result = await aiServiceManager.executeAIService(
      'thought-journal-analysis',
      async () => {
        const prompt = `
As a mental wellness AI assistant specializing in CBT (Cognitive Behavioral Therapy), analyze this thought journal entry and provide supportive insights:

Situation: ${situation}
Automatic Thoughts: ${thoughts}
Emotions: ${emotions}
Behaviors: ${behaviors}
${reframe ? `Reframed Thoughts: ${reframe}` : ''}

Please provide:
1. A brief validation of their feelings
2. One cognitive pattern observation (if any)
3. A gentle, encouraging insight
4. A practical suggestion for moving forward

Keep the response supportive, non-judgmental, and under 200 words. Focus on self-compassion and progress.
`;

        const { model: geminiModel } = initializeGemini();
        const result = await geminiModel.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        return text === '' ? undefined : text;
      },
      'getThoughtJournalFallback',
      cacheKey,
      600000 // 10 minutes cache for thought analysis
    );

    return result.data || '';
  }

  // Multi-day Journey Insights
  async generateJourneyInsights(entries: any[]): Promise<string> {
    if (!entries || entries.length === 0) {
      return "Start journaling to receive personalized insights about your thought patterns and emotional journey.";
    }

    const recentEntries = entries.slice(0, 5).map((entry, index) => 
      `Entry ${index + 1}: Situation: ${entry.situation}, Emotions: ${entry.emotions}, Thoughts: ${entry.automaticThoughts}`
    ).join('\n');

    const prompt = `
As a mental wellness AI, analyze these recent thought journal entries and provide encouraging insights about patterns and progress:

${recentEntries}

Please provide:
1. One positive pattern or growth you notice
2. A gentle observation about emotional awareness
3. An encouraging note about their self-reflection journey
4. One suggestion for continued growth

Keep the response hopeful, validating, and under 150 words. Focus on progress and self-compassion.
`;

    try {
      const { model: geminiModel } = initializeGemini();
        const result = await geminiModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
        return text === '' ? undefined : text;
    } catch (error) {
      console.error('Gemini journey insights error:', error);
      return "Your commitment to self-reflection shows strength. Each journal entry is a step toward greater self-awareness.";
    }
  }

  // CBT Exercise Guidance
  async generateCBTGuidance(
    exerciseType: string,
    stage: 'pre' | 'post',
    userContext?: string
  ): Promise<{ preExerciseGuidance?: string; postExerciseCompletion?: string }> {
    const exerciseDescriptions = {
      'deep-breathing': 'deep breathing and mindfulness',
      'progressive-muscle-relaxation': 'progressive muscle relaxation',
      'grounding-5-4-3-2-1': '5-4-3-2-1 grounding technique',
      'loving-kindness': 'loving-kindness meditation'
    };

    const exerciseName = exerciseDescriptions[exerciseType as keyof typeof exerciseDescriptions] || exerciseType;

    if (stage === 'pre') {
      const prompt = `
As a supportive mental wellness coach, provide encouraging pre-exercise guidance for someone about to do ${exerciseName}.

${userContext ? `Context: ${userContext}` : ''}

Please provide:
1. A warm, encouraging opening
2. Brief reminder of the exercise benefits
3. A gentle motivation to begin
4. Simple preparation tip

Keep the response supportive, concise (under 100 words), and motivating. Focus on self-compassion and the value of taking time for self-care.
`;

      try {
        const { model: geminiModel } = initializeGemini();
        const result = await geminiModel.generateContent(prompt);
        const response = await result.response;
        return { preExerciseGuidance: response.text() };
      } catch (error) {
        console.error('Gemini pre-exercise guidance error:', error);
        return { 
          preExerciseGuidance: "You're taking a wonderful step for your well-being. Find a comfortable space and give yourself this gift of mindfulness."
        };
      }
    } else {
      const prompt = `
As a supportive mental wellness coach, provide encouraging post-completion feedback for someone who just finished ${exerciseName}.

${userContext ? `Context: ${userContext}` : ''}

Please provide:
1. Celebration of their self-care effort
2. Brief acknowledgment of the exercise benefits
3. Encouraging note about building healthy habits
4. Gentle suggestion for future practice

Keep the response warm, validating (under 100 words), and encouraging. Focus on celebrating their commitment to self-care.
`;

      try {
        const { model: geminiModel } = initializeGemini();
        const result = await geminiModel.generateContent(prompt);
        const response = await result.response;
        return { postExerciseCompletion: response.text() };
      } catch (error) {
        console.error('Gemini post-exercise feedback error:', error);
        return { 
          postExerciseCompletion: "Well done! You've just invested in your mental wellness. Every moment of mindfulness builds resilience."
        };
      }
    }
  }

  // Mood Check-in Support
  async generateMoodSupport(
    mood: string,
    intensity: number,
    userContext?: string
  ): Promise<MoodSupportResponse | undefined> {
    // Add randomness to cache key to prevent repetition
    const randomSuffix = Math.floor(Math.random() * 1000);
    const cacheKey = `mood_support_${mood}_${intensity}_${userContext?.substring(0, 20) || 'default'}_${randomSuffix}`;
    
    const result = await aiServiceManager.executeAIService(
      'mood-support',
      async () => {
        const prompt = `
As an empathetic mental wellness AI, provide supportive validation and motivation for someone experiencing:
Mood: ${mood}
Intensity: ${intensity}/10
${userContext ? `Context: ${userContext}` : ''}

Please provide a JSON response with exactly these 3 fields:
1. "validation": A brief, empathetic acknowledgment of their current emotional state (1-2 sentences)
2. "motivation": A gentle, hopeful message that promotes self-compassion and resilience (1-2 sentences)
3. "quickTip": An optional practical tip for managing this mood (1 sentence, can be null if not needed)

IMPORTANT: Return ONLY valid JSON without any markdown formatting, code blocks, or extra text. Do not wrap the response in 
\`\`\`json or any other formatting.

Keep the tone warm, non-judgmental, and supportive. Focus on normalizing their experience and promoting self-care.

Example format (return exactly this structure):
{
  "validation": "Your validation message here",
  "motivation": "Your motivation message here", 
  "quickTip": "Your quick tip here or null"
}
`;

        const { model: geminiModel } = initializeGemini();
        const result = await geminiModel.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        try {
          // Clean the text to remove any markdown formatting
          let cleanText = text.trim();
          
          // Remove markdown code blocks
          cleanText = cleanText.replace(/\`\`\`json\s*/gi, '').replace(/\`\`\`\s*$/gi, '');
          
          // Try to parse as JSON
          const parsed = JSON.parse(cleanText);
          
          // Clean up the parsed values to remove any remaining artifacts
          const cleanValidation = (parsed.validation || "Your feelings are completely valid and it's okay to experience them.")
            .replace(/^\`\`\`json\s*/gi, '')
            .replace(/\`\`\`\s*$/gi, '')
            .trim();
            
          const cleanMotivation = (parsed.motivation || "Be gentle with yourself today. You're doing the best you can.")
            .replace(/^\`\`\`json\s*/gi, '')
            .replace(/\`\`\`\s*$/gi, '')
            .trim();
            
          const cleanQuickTip = parsed.quickTip ? 
            parsed.quickTip.replace(/^\`\`\`json\s*/gi, '').replace(/\`\`\`\s*$/gi, '').trim() :
            null;
          
          return {
            validation: cleanValidation,
            motivation: cleanMotivation,
            quickTip: cleanQuickTip
          };
        } catch (e) {
          console.error('JSON parsing failed, using fallback:', e);
          
          // Fallback to structured response if JSON parsing fails
          const lines = text.split('\n').filter((line: string) => line.trim());
          if (lines.length >= 2) {
            return {
              validation: lines[0].replace(/^(Validation:\s*|1.\s*|\`\`\`json\s*)/i, '').trim(),
              motivation: lines[1].replace(/^(Motivation:\s*|2.\s*)/i, '').trim(),
              quickTip: lines[2] ? lines[2].replace(/^(Quick Tip:\s*|3.\s*)/i, '').trim() : undefined
            };
          } else {
            // If we can't parse the response properly, use fallback messages
            const fallbackMessages: MoodSupportResponse = {
              validation: "Your feelings are completely valid and it's okay to experience them.",
              motivation: "Be gentle with yourself today. You're doing the best you can.",
              quickTip: undefined
            };

            
            // Try to extract any meaningful content from the response
            const cleanText = text.replace(/[{} \ "]/g, '').replace(/\`\`\`json\s*/gi, '').replace(/\`\`\`\s*$/gi, '').trim();
            if (cleanText && cleanText.length > 10) {
              fallbackMessages.motivation = cleanText;
            }
            
            return fallbackMessages;
          }
        }
      },
      'getMoodSupportFallback',
      cacheKey,
      60000 // 1 minute cache for mood support to allow more variety
    );

    return result.data as MoodSupportResponse | undefined;
  }

  // Social Exposure AI Support
  async generateSocialSupport(
    exposureType: string,
    stage: 'pre' | 'post',
    anxietyLevel?: number,
    completed?: boolean
  ): Promise<SocialSupportPreExposureResponse | SocialSupportPostExposureResponse | undefined> {
    const cacheKey = `social_support_${exposureType}_${stage}_${anxietyLevel || 'default'}_${completed || false}`;
    
    const result = await aiServiceManager.executeAIService(
      'social-exposure-support',
      async () => {
        if (stage === 'pre') {
          const prompt = `
As a supportive anxiety coach, provide encouraging pre-exposure motivation for someone about to attempt: ${exposureType}
${anxietyLevel ? `Current anxiety level: ${anxietyLevel}/10` : ''}

Please provide a JSON response with exactly these 4 fields:
1. "encouragement": A warm, validating message acknowledging their courage (2-3 sentences)
2. "confidenceBooster": A specific reminder of their capabilities and strengths (1-2 sentences)
3. "practicalTip": A simple, actionable tip for managing anxiety during the exposure (1 sentence)
4. "affirmation": A positive, empowering statement they can repeat to themselves (1 sentence)

IMPORTANT: Return ONLY valid JSON without any markdown formatting, code blocks, or extra text. Do not wrap the response in 
\`\`\`json or any other formatting.

Keep each field concise and supportive. Focus on their bravery and capability.

Example format (return exactly this structure):
{
  "encouragement": "Your message here",
  "confidenceBooster": "Your message here", 
  "practicalTip": "Your message here",
  "affirmation": "Your message here"
}
`;

          const { model: geminiModel } = initializeGemini();
          const result = await geminiModel.generateContent(prompt);
          const response = await result.response;
          const text = response.text();
          
          try {
            // Clean the text to remove any markdown formatting
            let cleanText = text.trim();
            
            // Remove markdown code blocks
            cleanText = cleanText.replace(/\`\`\`json\s*/gi, '').replace(/\`\`\`\s*$/gi, '');
            
            // Try to parse as JSON
            const parsed = JSON.parse(cleanText);
            
            // Clean up the parsed values to remove any remaining artifacts
            const cleanEncouragement = (parsed.encouragement || "You're showing incredible courage by facing this challenge. Every step forward, no matter how small, is a victory worth celebrating.")
              .replace(/^\`\`\`json\s*/gi, '')
              .replace(/\`\`\`\s*$/gi, '')
              .trim();
              
            const cleanConfidenceBooster = (parsed.confidenceBooster || "You have the strength within you to handle this situation. Your past experiences have prepared you for this moment.")
              .replace(/^\`\`\`json\s*/gi, '')
              .replace(/\`\`\`\s*$/gi, '')
              .trim();
              
            const cleanPracticalTip = (parsed.practicalTip || "Take three deep breaths before starting, and remember you can always take a break if needed.")
              .replace(/^\`\`\`json\s*/gi, '')
              .replace(/\`\`\`\s*$/gi, '')
              .trim();
              
            const cleanAffirmation = (parsed.affirmation || "I am capable, I am brave, and I can handle whatever comes my way.")
              .replace(/^\`\`\`json\s*/gi, '')
              .replace(/\`\`\`\s*$/gi, '')
              .trim();
            
            return {
              encouragement: cleanEncouragement,
              confidenceBooster: cleanConfidenceBooster,
              practicalTip: cleanPracticalTip,
              affirmation: cleanAffirmation
            };
          } catch (e) {
            console.error('JSON parsing failed for social support, using fallback:', e);
            
            // Fallback to structured response if JSON parsing fails
            return {
              encouragement: "You're showing incredible courage by facing this challenge. Every step forward, no matter how small, is a victory worth celebrating.",
              confidenceBooster: "You have the strength within you to handle this situation. Your past experiences have prepared you for this moment.",
              practicalTip: "Take three deep breaths before starting, and remember you can always take a break if needed.",
              affirmation: "I am capable, I am brave, and I can handle whatever comes my way."
            } as SocialSupportPreExposureResponse;
          }
        } else {
          const prompt = `
As a supportive anxiety coach, provide encouraging post-exposure feedback for someone who attempted: ${exposureType}
${completed ? 'They completed the exposure!' : 'They attempted the exposure.'}
${anxietyLevel ? `Final anxiety level: ${anxietyLevel}/10` : ''}

Please provide a JSON response with exactly these 4 fields:
1. "celebration": A warm celebration of their effort and courage (2-3 sentences)
2. "reflection": An array of 2-3 positive observations about their experience
3. "learnings": An array of 2-3 insights they can take away from this experience
4. "nextSteps": An array of 2-3 encouraging suggestions for their continued growth

IMPORTANT: Return ONLY valid JSON without any markdown formatting, code blocks, or extra text. Do not wrap the response in 
\`\`\`json or any other formatting.

Keep each field supportive and growth-focused. Focus on their bravery and progress.

Example format (return exactly this structure):
{
  "celebration": "Your celebration message here",
  "reflection": ["observation 1", "observation 2", "observation 3"],
  "learnings": ["learning 1", "learning 2", "learning 3"],
  "nextSteps": ["suggestion 1", "suggestion 2", "suggestion 3"]
}
`;

          const { model: geminiModel } = initializeGemini();
          const result = await geminiModel.generateContent(prompt);
          const response = await result.response;
          const text = response.text();
          
          try {
            // Clean the text to remove any markdown formatting
            let cleanText = text.trim();
            
            // Remove markdown code blocks
            cleanText = cleanText.replace(/\`\`\`json\s*/gi, '').replace(/\`\`\`\s*$/gi, '');
            
            // Try to parse as JSON
            const parsed = JSON.parse(cleanText);
            
            // Clean up the parsed values to remove any remaining artifacts
            const cleanCelebration = (parsed.celebration || "Congratulations on taking this important step! Your courage to face this challenge is truly inspiring.")
              .replace(/^\`\`\`json\s*/gi, '')
              .replace(/\`\`\`\s*$/gi, '')
              .trim();
              
            const cleanReflection = Array.isArray(parsed.reflection) ? 
              (parsed.reflection as string[]).map((item: string) => item.replace(/^\`\`\`json\s*/gi, '').replace(/\`\`\`\s*$/gi, '').trim()) :
              [
                "You showed bravery by attempting this exposure",
                "Every attempt builds your confidence and resilience",
                "You're developing important coping skills"
              ];
              
            const cleanLearnings = Array.isArray(parsed.learnings) ? 
              (parsed.learnings as string[]).map((item: string) => item.replace(/^\`\`\`json\s*/gi, '').replace(/\`\`\`\s*$/gi, '').trim()) :
              [
                "Anxiety doesn't define your capabilities",
                "Progress happens one step at a time",
                "You're stronger than you think"
              ];
              
            const cleanNextSteps = Array.isArray(parsed.nextSteps) ? 
              (parsed.nextSteps as string[]).map((item: string) => item.replace(/^\`\`\`json\s*/gi, '').replace(/\`\`\`\s*$/gi, '').trim()) :
              [
                "Celebrate this achievement, no matter how small",
                "Consider what worked well for you today",
                "Remember this success for future challenges"
              ];
            
            return {
              celebration: cleanCelebration,
              reflection: cleanReflection,
              learnings: cleanLearnings,
              nextSteps: cleanNextSteps
            };
          } catch (e) {
            console.error('JSON parsing failed for post-exposure feedback, using fallback:', e);
            
            // Fallback to structured response if JSON parsing fails
            return {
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
            } as SocialSupportPostExposureResponse;
          }
        }
      },
      'getSocialExposureFallback',
      cacheKey,
      300000 // 5 minutes cache for social exposure support
    );

    return result.data as SocialSupportPreExposureResponse | SocialSupportPostExposureResponse | undefined;
  }

  // Daily Encouragement
  async generateDailyEncouragement(userProgress?: any): Promise<string | undefined> {
    const cacheKey = `daily_encouragement_${new Date().toDateString()}`;
    
    const result = await aiServiceManager.executeAIService(
      'daily-encouragement',
      async () => {
        const prompt = `
As a supportive mental wellness AI, provide a brief daily encouragement message for someone working on their anxiety and mental wellness.

${userProgress ? `Their recent progress: ${JSON.stringify(userProgress)}` : ''}

Please provide a warm, motivating message (under 60 words) that:
1. Encourages continued self-care
2. Acknowledges their efforts
3. Promotes self-compassion
4. Inspires hope

Keep the tone uplifting and supportive.
`;

        const { model: geminiModel } = initializeGemini();
        const result = await geminiModel.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        return text === '' ? undefined : text;
      },
      'getGeneralWellnessFallback',
      cacheKey,
      86400000 // 24 hours cache for daily encouragement
    );

    return result.data as string | undefined;
  }
}

export const geminiAI = new GeminiAIService();
