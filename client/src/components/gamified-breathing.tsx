import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GamifiedBreathingProps {
  exerciseType: 'box-breathing' | 'deep-breathing' | 'calm-breathing';
  onComplete?: () => void;
}

interface BreathingPhase {
  name: string;
  duration: number;
  instruction: string;
  ballDirection: 'up' | 'down' | 'hold';
  ballSpeed: number;
}

export default function GamifiedBreathing({ exerciseType, onComplete }: GamifiedBreathingProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [progress, setProgress] = useState(0);
  const [ballPosition, setBallPosition] = useState(50); // 0-100 percentage
  const [isCompleted, setIsCompleted] = useState(false);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const animationRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  // Define breathing patterns for different exercises
  const breathingPatterns = {
    'box-breathing': [
      { name: 'Breathe In', duration: 4, instruction: 'Breathe in slowly through your nose', ballDirection: 'up' as const, ballSpeed: 0.8 },
      { name: 'Hold', duration: 4, instruction: 'Hold your breath gently', ballDirection: 'hold' as const, ballSpeed: 0 },
      { name: 'Breathe Out', duration: 4, instruction: 'Exhale slowly through your mouth', ballDirection: 'down' as const, ballSpeed: 0.8 },
      { name: 'Pause', duration: 4, instruction: 'Hold with empty lungs', ballDirection: 'hold' as const, ballSpeed: 0 }
    ],
    'deep-breathing': [
      { name: 'Breathe In', duration: 6, instruction: 'Take a deep breath in', ballDirection: 'up' as const, ballSpeed: 0.6 },
      { name: 'Breathe Out', duration: 8, instruction: 'Release slowly and completely', ballDirection: 'down' as const, ballSpeed: 0.4 }
    ],
    'calm-breathing': [
      { name: 'Breathe In', duration: 3, instruction: 'Breathe in gently', ballDirection: 'up' as const, ballSpeed: 1.0 },
      { name: 'Breathe Out', duration: 5, instruction: 'Breathe out slowly', ballDirection: 'down' as const, ballSpeed: 0.6 }
    ]
  };

  const currentPattern = breathingPatterns[exerciseType];

  const animateBall = (phase: BreathingPhase, progress: number) => {
    if (phase.ballDirection === 'up') {
      // Ball rises from 30% to 70% during inhale
      setBallPosition(30 + (progress * 40));
    } else if (phase.ballDirection === 'down') {
      // Ball falls from 70% to 30% during exhale
      setBallPosition(70 - (progress * 40));
    } else {
      // Ball holds position during hold phases
      setBallPosition(ballPosition);
    }
  };

  const startExercise = () => {
    setIsPlaying(true);
    setIsCompleted(false);
    setCurrentPhase(0);
    setProgress(0);
    setBallPosition(50);
    
    const firstPhase = currentPattern[0];
    setTimeRemaining(firstPhase.duration);
    startTimeRef.current = Date.now();
    
    // Start the timer
    intervalRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          nextPhase();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Start ball animation
    animateBallLoop();
  };

  const animateBallLoop = () => {
    const animate = () => {
      if (!isPlaying) return;
      
      const currentTime = Date.now();
      const elapsed = (currentTime - startTimeRef.current) / 1000;
      const phase = currentPattern[currentPhase];
      const phaseProgress = Math.min(elapsed % phase.duration / phase.duration, 1);
      
      animateBall(phase, phaseProgress);
      
      // Update progress
      const totalDuration = currentPattern.reduce((sum, p) => sum + p.duration, 0);
      const totalElapsed = Math.min(elapsed, totalDuration);
      setProgress((totalElapsed / totalDuration) * 100);
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animationRef.current = requestAnimationFrame(animate);
  };

  const nextPhase = () => {
    if (currentPhase < currentPattern.length - 1) {
      setCurrentPhase(prev => prev + 1);
      const nextPhaseData = currentPattern[currentPhase + 1];
      setTimeRemaining(nextPhaseData.duration);
      setBallPosition(50); // Reset ball position for new phase
    } else {
      // Exercise completed
      setIsPlaying(false);
      setIsCompleted(true);
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      onComplete?.();
    }
  };

  const stopExercise = () => {
    setIsPlaying(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
  };

  const resetExercise = () => {
    stopExercise();
    setCurrentPhase(0);
    setTimeRemaining(0);
    setProgress(0);
    setBallPosition(50);
    setIsCompleted(false);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  const getExerciseTitle = () => {
    switch (exerciseType) {
      case 'box-breathing': return 'Box Breathing Ball';
      case 'deep-breathing': return 'Deep Breathing Ball';
      case 'calm-breathing': return 'Calm Breathing Ball';
      default: return 'Breathing Exercise';
    }
  };

  const getPhaseColor = () => {
    const phase = currentPattern[currentPhase];
    if (phase.ballDirection === 'up') return 'from-blue-400 to-cyan-300';
    if (phase.ballDirection === 'down') return 'from-green-400 to-emerald-300';
    return 'from-purple-400 to-violet-300';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex flex-col items-center justify-center p-6">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full text-center">
        {/* Header */}
        <h1 className="text-3xl font-bold text-white mb-2">{getExerciseTitle()}</h1>
        <p className="text-blue-200 mb-8">Follow the ball's movement with your breathing</p>

        {/* Breathing Ball Container */}
        <div className="relative h-96 mb-8 bg-gradient-to-b from-sky-900 to-blue-900 rounded-2xl overflow-hidden border-2 border-white/20">
          {/* Background Elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <div className="absolute top-8 right-8 w-1 h-1 bg-white rounded-full animate-pulse delay-1000"></div>
            <div className="absolute bottom-8 left-8 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-2000"></div>
            <div className="absolute bottom-4 right-4 w-1 h-1 bg-white rounded-full animate-pulse delay-500"></div>
          </div>

          {/* Breathing Ball */}
          <div 
            className={`absolute left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br ${getPhaseColor()} shadow-2xl transition-all duration-1000 ease-in-out border-4 border-white/30`}
            style={{
              bottom: `${ballPosition}%`,
              transform: `translateX(-50%) translateY(50%)`,
              boxShadow: `0 0 30px rgba(255, 255, 255, 0.3), 0 0 60px rgba(59, 130, 246, 0.2)`
            }}
          >
            {/* Ball shine effect */}
            <div className="absolute top-2 left-2 w-4 h-4 bg-white/40 rounded-full blur-sm"></div>
          </div>

          {/* Phase Indicator */}
          <div className="absolute top-4 left-4 right-4">
            <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3">
              <p className="text-white font-medium text-lg">
                {isPlaying ? currentPattern[currentPhase]?.name : 'Ready to Start'}
              </p>
              <p className="text-blue-200 text-sm mt-1">
                {isPlaying ? currentPattern[currentPhase]?.instruction : 'Press play to begin'}
              </p>
            </div>
          </div>

          {/* Timer */}
          {isPlaying && (
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3">
                <div className="text-white text-2xl font-bold mb-2">{timeRemaining}</div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${(timeRemaining / currentPattern[currentPhase]?.duration) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-blue-200 mb-2">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-purple-400 to-pink-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center space-x-4">
          {!isPlaying && !isCompleted && (
            <Button
              onClick={startExercise}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Breathing
            </Button>
          )}

          {isPlaying && (
            <Button
              onClick={stopExercise}
              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              <Pause className="w-5 h-5 mr-2" />
              Pause
            </Button>
          )}

          {(isCompleted || (!isPlaying && currentPhase > 0)) && (
            <Button
              onClick={resetExercise}
              className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Restart
            </Button>
          )}
        </div>

        {/* Completion Message */}
        {isCompleted && (
          <div className="mt-6 p-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl border border-green-400/30">
            <p className="text-green-200 font-semibold">🎉 Great job! You've completed the breathing exercise.</p>
            <p className="text-green-300 text-sm mt-1">Take a moment to notice how you feel.</p>
          </div>
        )}

        {/* Instructions */}
        <div className="mt-6 text-left">
          <h3 className="text-white font-semibold mb-2">How to use:</h3>
          <ul className="text-blue-200 text-sm space-y-1">
            <li>• Watch the ball rise and fall</li>
            <li>• Breathe in when the ball goes up</li>
            <li>• Breathe out when the ball goes down</li>
            <li>• Hold your breath when the ball pauses</li>
            <li>• Follow the rhythm naturally</li>
          </ul>
        </div>
      </div>
    </div>
  );
}




