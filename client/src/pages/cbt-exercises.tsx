import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Play, Pause, RotateCcw, Volume2, Clock, Brain, Sparkles, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import MobileLayout from "@/components/mobile-layout";
import BottomNavigation from "@/components/bottom-navigation";
import AIExerciseGuidance from "@/components/ai-exercise-guidance";
import GamifiedBreathing from "@/components/gamified-breathing";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

// --- Interfaces ---
interface CBTExercise {
  id: string;
  title: string;
  description: string;
  duration: number; // in minutes
  category: "breathing" | "mindfulness" | "grounding" | "cognitive";
  difficulty: "beginner" | "intermediate" | "advanced";
  steps: CBTStep[];
  isGamified?: boolean;
  gameType?: 'box-breathing' | 'deep-breathing' | 'calm-breathing';
}

interface CBTStep {
  id: string;
  instruction: string;
  duration: number; // in seconds
  audioText: string;
  type: "instruction" | "breathing" | "reflection" | "action";
}

// --- Hardcoded Data ---
const cbtExercises: CBTExercise[] = [
  // Gamified Breathing Exercises
  {
    id: "gamified-box-breathing",
    title: "🎯 Gamified Box Breathing",
    description: "Interactive ball animation guides your breathing rhythm",
    duration: 5,
    category: "breathing",
    difficulty: "beginner",
    isGamified: true,
    gameType: "box-breathing",
    steps: [
      {
        id: "intro",
        instruction: "Watch the ball and follow its movement with your breathing",
        duration: 10,
        audioText: "Welcome to gamified box breathing. Watch the ball rise and fall, and breathe with its rhythm.",
        type: "instruction"
      }
    ]
  },
  {
    id: "gamified-deep-breathing",
    title: "🌊 Gamified Deep Breathing",
    description: "Smooth ball animation for deep, calming breaths",
    duration: 4,
    category: "breathing",
    difficulty: "beginner",
    isGamified: true,
    gameType: "deep-breathing",
    steps: [
      {
        id: "intro",
        instruction: "Follow the ball for deep, relaxing breaths",
        duration: 10,
        audioText: "Welcome to gamified deep breathing. Let the ball guide you to deeper relaxation.",
        type: "instruction"
      }
    ]
  },
  {
    id: "gamified-calm-breathing",
    title: "🌸 Gamified Calm Breathing",
    description: "Gentle ball movement for quick calm and focus",
    duration: 3,
    category: "breathing",
    difficulty: "beginner",
    isGamified: true,
    gameType: "calm-breathing",
    steps: [
      {
        id: "intro",
        instruction: "Quick calming breaths with the animated ball",
        duration: 8,
        audioText: "Welcome to gamified calm breathing. Perfect for quick stress relief.",
        type: "instruction"
      }
    ]
  },
  // Original Exercises
  {
    id: "box-breathing",
    title: "Box Breathing",
    description: "A calming breathing technique to reduce anxiety and stress",
    duration: 5,
    category: "breathing",
    difficulty: "beginner",
    steps: [
      {
        id: "intro",
        instruction: "Find a comfortable position and close your eyes",
        duration: 10,
        audioText: "Welcome to box breathing. Find a comfortable position, either sitting or lying down. Close your eyes and let your body relax.",
        type: "instruction"
      },
      {
        id: "inhale",
        instruction: "Breathe in slowly for 4 counts",
        duration: 4,
        audioText: "Breathe in slowly through your nose. One... two... three... four.",
        type: "breathing"
      },
      {
        id: "hold1",
        instruction: "Hold your breath for 4 counts",
        duration: 4,
        audioText: "Hold your breath gently. One... two... three... four.",
        type: "breathing"
      },
      {
        id: "exhale",
        instruction: "Exhale slowly for 4 counts",
        duration: 4,
        audioText: "Exhale slowly through your mouth. One... two... three... four.",
        type: "breathing"
      },
      {
        id: "hold2",
        instruction: "Hold empty for 4 counts",
        duration: 4,
        audioText: "Hold with empty lungs. One... two... three... four.",
        type: "breathing"
      }
    ]
  },
  {
    id: "54321-grounding",
    title: "5-4-3-2-1 Grounding",
    description: "Use your senses to ground yourself in the present moment",
    duration: 8,
    category: "grounding",
    difficulty: "beginner",
    steps: [
      {
        id: "intro",
        instruction: "This technique uses your five senses to bring you back to the present",
        duration: 15,
        audioText: "This is the 5-4-3-2-1 grounding technique. We'll use your five senses to anchor you in the present moment and reduce anxiety.",
        type: "instruction"
      },
      {
        id: "sight",
        instruction: "Look around and identify 5 things you can see",
        duration: 60,
        audioText: "Look around you and identify 5 things you can see. Take your time. Notice their colors, shapes, and textures. Name them in your mind.",
        type: "action"
      },
      {
        id: "touch",
        instruction: "Identify 4 things you can touch or feel",
        duration: 45,
        audioText: "Now identify 4 things you can touch or feel. This might be your clothes, a chair, the temperature of the air, or the ground beneath your feet.",
        type: "action"
      },
      {
        id: "sound",
        instruction: "Listen for 3 sounds around you",
        duration: 45,
        audioText: "Listen carefully and identify 3 sounds around you. Maybe it's traffic, birds, air conditioning, or voices in the distance.",
        type: "action"
      },
      {
        id: "smell",
        instruction: "Notice 2 things you can smell",
        duration: 30,
        audioText: "Try to identify 2 things you can smell. This might be coffee, perfume, fresh air, or any scent in your environment.",
        type: "action"
      },
      {
        id: "taste",
        instruction: "Notice 1 thing you can taste",
        duration: 20,
        audioText: "Finally, notice 1 thing you can taste. This might be gum, coffee, or just the taste in your mouth right now.",
        type: "action"
      }
    ]
  },
  {
    id: "thought-challenging",
    title: "Thought Challenging Game",
    description: "Interactively question and reframe negative thought patterns",
    duration: 10,
    category: "cognitive",
    difficulty: "intermediate",
    steps: [] // Steps are now handled by the interactive component
  },
  {
    id: "body-scan",
    title: "Progressive Muscle Relaxation",
    description: "Release tension by systematically relaxing your body",
    duration: 12,
    category: "mindfulness",
    difficulty: "beginner",
    steps: [
      {
        id: "setup",
        instruction: "Lie down or sit comfortably and close your eyes",
        duration: 20,
        audioText: "Find a comfortable position, either lying down or sitting in a chair. Close your eyes and take three deep breaths.",
        type: "instruction"
      },
      {
        id: "feet",
        instruction: "Focus on your feet. Tense for 5 seconds, then relax",
        duration: 15,
        audioText: "Start with your feet. Curl your toes and tense your feet. Hold... and release. Feel the tension flowing away.",
        type: "action"
      },
      {
        id: "legs",
        instruction: "Tense your leg muscles, then relax",
        duration: 15,
        audioText: "Now your legs. Tighten your calf and thigh muscles. Hold the tension... and let it go. Feel your legs becoming heavy and relaxed.",
        type: "action"
      },
      {
        id: "abdomen",
        instruction: "Tense your stomach muscles, then relax",
        duration: 15,
        audioText: "Tense your stomach muscles. Pull them in tight. Hold... and release. Let your breathing become natural and easy.",
        type: "action"
      },
      {
        id: "hands",
        instruction: "Make fists with your hands, then relax",
        duration: 15,
        audioText: "Make tight fists with your hands. Feel the tension in your hands and forearms. Hold... and let go. Let your hands fall naturally.",
        type: "action"
      },
      {
        id: "shoulders",
        instruction: "Raise your shoulders to your ears, then drop them",
        duration: 15,
        audioText: "Raise your shoulders up to your ears. Hold the tension... and drop them down. Feel the weight falling away.",
        type: "action"
      },
      {
        id: "face",
        instruction: "Scrunch your face muscles, then relax",
        duration: 15,
        audioText: "Scrunch up your face. Squeeze your eyes, furrow your brow. Hold... and let everything soften. Feel your face becoming peaceful.",
        type: "action"
      },
      {
        id: "complete",
        instruction: "Notice your whole body relaxed and at peace",
        duration: 60,
        audioText: "Now notice your whole body. Feel how relaxed and heavy it is. Take a few moments to enjoy this feeling of complete relaxation.",
        type: "reflection"
      }
    ]
  }
];

// --- Main Component ---
export default function CBTExercises() {
  // General State
  const [selectedExercise, setSelectedExercise] = useState<CBTExercise | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [exerciseCompleted, setExerciseCompleted] = useState(false);

  // Timer/Audio Player State
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Interactive Game State
  const [interactiveStep, setInteractiveStep] = useState(0); // 0: identify, 1: challenge, 2: reframe, 3: victory
  const [negativeThought, setNegativeThought] = useState('');
  const [evidenceAgainst, setEvidenceAgainst] = useState('');
  const [reframedThought, setReframedThought] = useState('');

  // --- Handlers and Logic ---
  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      speechRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    }
  };

  const startExercise = (exercise: CBTExercise) => {
    setSelectedExercise(exercise);
    setIsPlaying(true);
    setIsPaused(false);
    setExerciseCompleted(false);

    if (exercise.id === 'thought-challenging') {
      // Start interactive game
      setInteractiveStep(0);
      setNegativeThought('');
      setEvidenceAgainst('');
      setReframedThought('');
    } else {
      // Start audio-based exercise
      setCurrentStepIndex(0);
      setProgress(0);
      const firstStep = exercise.steps[0];
      setTimeRemaining(firstStep.duration);
      speak(firstStep.audioText);
      startTimer(firstStep.duration);
    }
  };

  const startTimer = (duration: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    let timeLeft = duration;
    setTimeRemaining(timeLeft);
    intervalRef.current = setInterval(() => {
      timeLeft -= 1;
      setTimeRemaining(timeLeft);
      if (selectedExercise) {
        const totalDuration = selectedExercise.steps[currentStepIndex].duration;
        setProgress(((totalDuration - timeLeft) / totalDuration) * 100);
      }
      if (timeLeft <= 0) {
        clearInterval(intervalRef.current!);
        nextStep();
      }
    }, 1000);
  };

  const nextStep = () => {
    if (!selectedExercise || selectedExercise.id === 'thought-challenging') return;
    const nextIndex = currentStepIndex + 1;
    if (nextIndex >= selectedExercise.steps.length) {
      setIsPlaying(false);
      setExerciseCompleted(true);
      speak("Great job! You've completed this exercise.");
      return;
    }
    setCurrentStepIndex(nextIndex);
    const nextStepData = selectedExercise.steps[nextIndex];
    setTimeRemaining(nextStepData.duration);
    setProgress(0);
    setTimeout(() => {
      speak(nextStepData.audioText);
      startTimer(nextStepData.duration);
    }, 1000);
  };

  const resetExercise = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    window.speechSynthesis.cancel();
    setSelectedExercise(null);
    setIsPlaying(false);
    setExerciseCompleted(false);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      window.speechSynthesis.cancel();
    };
  }, []);

  // --- Render Logic ---

  // Render Main Exercise Player (Audio or Interactive)
  if (selectedExercise && isPlaying) {
    // --- GAMIFIED BREATHING EXERCISES ---
    if (selectedExercise.isGamified && selectedExercise.gameType) {
      return (
        <MobileLayout>
          <GamifiedBreathing 
            exerciseType={selectedExercise.gameType}
            onComplete={() => {
              setIsPlaying(false);
              setExerciseCompleted(true);
            }}
          />
        </MobileLayout>
      );
    }

    // --- INTERACTIVE THOUGHT CHALLENGE GAME ---
    if (selectedExercise.id === 'thought-challenging') {
      const gameSteps = [
        {
          title: "What's on your mind?",
          prompt: "Write down the negative thought that is bothering you. Be specific.",
          value: negativeThought,
          setter: setNegativeThought,
          placeholder: "e.g., I'm going to fail my presentation..."
        },
        {
          title: "Challenge the Thought",
          prompt: "What is the evidence AGAINST this thought? What would a friend say?",
          value: evidenceAgainst,
          setter: setEvidenceAgainst,
          placeholder: "e.g., I've prepared a lot, I know the material..."
        },
        {
          title: "Reframe and Replace",
          prompt: "Write a new, more balanced thought.",
          value: reframedThought,
          setter: setReframedThought,
          placeholder: "e.g., I am well-prepared and can handle it, even if I'm nervous."
        }
      ];

      // VICTORY SCREEN
      if (interactiveStep >= gameSteps.length) {
        return (
          <MobileLayout>
            <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-6 flex flex-col justify-center items-center text-center">
              <div className="animate-fade-in-up">
                <ShieldCheck className="w-20 h-20 text-green-500 mx-auto mb-6" />
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Thought Reframed!</h2>
                <Card className="mb-4 bg-red-50 border-red-200">
                  <CardContent className="p-3">
                    <p className="text-gray-500 line-through">{negativeThought}</p>
                  </CardContent>
                </Card>
                <Card className="mb-6 bg-green-50 border-green-200 shadow-lg">
                  <CardContent className="p-4">
                    <p className="text-lg font-semibold text-green-800">{reframedThought}</p>
                  </CardContent>
                </Card>
                <Button onClick={resetExercise} size="lg">Awesome! Back to Exercises</Button>
              </div>
            </div>
          </MobileLayout>
        );
      }

      // INTERACTIVE STEP SCREEN
      const currentInteractiveStep = gameSteps[interactiveStep];
      return (
        <MobileLayout>
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
            <div className="flex items-center justify-between mb-6">
              <Button variant="ghost" size="sm" onClick={resetExercise}><ArrowLeft className="w-4 h-4 mr-2" />Exit</Button>
              <h1 className="text-lg font-semibold text-gray-800">{selectedExercise.title}</h1>
              <div className="w-16" />
            </div>
            <Progress value={((interactiveStep + 1) / (gameSteps.length + 1)) * 100} className="mb-8" />
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">{currentInteractiveStep.title}</h2>
              <p className="text-center text-gray-600 mb-6">{currentInteractiveStep.prompt}</p>
              <Textarea
                value={currentInteractiveStep.value}
                onChange={(e) => currentInteractiveStep.setter(e.target.value)}
                placeholder={currentInteractiveStep.placeholder}
                className="w-full h-32 text-lg mb-6"
              />
              <Button 
                onClick={() => setInteractiveStep(interactiveStep + 1)}
                disabled={!currentInteractiveStep.value}
                size="lg"
                className="w-full"
              >
                Continue
              </Button>
            </div>
          </div>
        </MobileLayout>
      );
    }

    // --- DEFAULT AUDIO PLAYER ---
    const currentStep = selectedExercise.steps[currentStepIndex];
    const totalSteps = selectedExercise.steps.length;
    const overallProgress = ((currentStepIndex + 1) / totalSteps) * 100;
    return (
      <MobileLayout>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
          <div className="flex items-center justify-between mb-6">
            <Button variant="ghost" size="sm" onClick={resetExercise}><ArrowLeft className="w-4 h-4 mr-2" />Exit</Button>
            <h1 className="text-lg font-semibold text-gray-800">{selectedExercise.title}</h1>
            <div className="w-16" />
          </div>
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Step {currentStepIndex + 1} of {totalSteps}</span>
              <span>{Math.ceil(timeRemaining)}s remaining</span>
            </div>
            <Progress value={progress} className="mb-2" />
            <Progress value={overallProgress} className="h-2 opacity-50" />
          </div>
          <Card className="mb-8 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Volume2 className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">{currentStep.instruction}</h2>
              <div className="flex items-center justify-center text-2xl font-mono text-primary">
                <Clock className="w-6 h-6 mr-2" />
                {Math.ceil(timeRemaining)}s
              </div>
            </CardContent>
          </Card>
          <div className="flex justify-center space-x-4">
            <Button size="lg" variant="secondary" onClick={() => { /* Pause logic here */ }}>
              <Pause className="w-5 h-5" /> <span>Pause</span>
            </Button>
            <Button size="lg" variant="outline" onClick={resetExercise}><RotateCcw className="w-5 h-5" /><span>Reset</span></Button>
          </div>
        </div>
      </MobileLayout>
    );
  }

  // --- Render Exercise List ---
  const getCategoryColor = (category: string) => {
    const colors = { breathing: "bg-blue-100 text-blue-800", mindfulness: "bg-green-100 text-green-800", grounding: "bg-purple-100 text-purple-800", cognitive: "bg-orange-100 text-orange-800" };
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };
  const getDifficultyColor = (difficulty: string) => {
    const colors = { beginner: "bg-green-500", intermediate: "bg-yellow-500", advanced: "bg-red-500" };
    return colors[difficulty as keyof typeof colors] || "bg-gray-500";
  };

  return (
    <MobileLayout>
      <header className="gradient-bg text-white p-6">
        <div className="flex items-center justify-between mb-4">
          <Link href="/"><a className="flex items-center text-white"><ArrowLeft className="w-6 h-6 mr-2" /></a></Link>
          <h1 className="text-xl font-semibold">CBT Exercises</h1>
          <div className="w-8" />
        </div>
        <p className="text-blue-100 text-sm">Guided exercises to improve your mental well-being.</p>
      </header>
      <main className="px-6 pb-24 -mt-4">
        <div className="space-y-6">
          {cbtExercises.map((exercise) => (
            <Card key={exercise.id} className="card-shadow hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg mb-2">{exercise.title}</CardTitle>
                <p className="text-gray-600 text-sm mb-3">{exercise.description}</p>
                <div className="flex items-center space-x-2 mb-2">
                  <Badge className={getCategoryColor(exercise.category)}>{exercise.category}</Badge>
                  <div className="flex items-center space-x-1">
                    <div className={`w-2 h-2 rounded-full ${getDifficultyColor(exercise.difficulty)}`} />
                    <span className="text-xs text-gray-500 capitalize">{exercise.difficulty}</span>
                  </div>
                </div>
                <div className="flex items-center text-xs text-gray-500">
                  <Clock className="w-3 h-3 mr-1" />
                  {exercise.id === 'thought-challenging' ? 'Interactive' : `${exercise.duration} min • ${exercise.steps.length} steps`}
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <Button className="w-full gradient-bg hover:opacity-90" onClick={() => startExercise(exercise)}>
                  <Play className="w-4 h-4 mr-2" />
                  Start Exercise
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <BottomNavigation />
    </MobileLayout>
  );
}
