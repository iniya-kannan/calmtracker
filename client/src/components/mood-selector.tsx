import { useState, useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { Heart, Sparkles, Loader2, Volume2, VolumeX, Play, Pause } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface MoodSelectorProps {
  onSelect: (mood: string) => void;
  selectedMood?: string;
}

interface MoodSupport {
  validation: string;
  motivation: string;
  quickTip?: string;
}

export default function MoodSelector({ onSelect, selectedMood }: MoodSelectorProps) {
  const [aiSupport, setAiSupport] = useState<MoodSupport | null>(null);
  const [showSupport, setShowSupport] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  const moods = [
    { emoji: "😊", value: "happy", label: "Happy" },
    { emoji: "😌", value: "calm", label: "Calm" },
    { emoji: "😐", value: "neutral", label: "Neutral" },
    { emoji: "😰", value: "anxious", label: "Anxious" },
    { emoji: "😢", value: "sad", label: "Sad" },
    { emoji: "😓", value: "overwhelmed", label: "Overwhelmed" },
  ];

  // Text-to-Speech functionality
  const speak = (text: string) => {
    if (!isAudioEnabled || !('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.8;
    utterance.pitch = 1.0;
    utterance.volume = 0.8;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const toggleAudio = () => {
    if (isSpeaking) {
      stopSpeaking();
    }
    setIsAudioEnabled(!isAudioEnabled);
  };

  const readAiSupport = () => {
    if (!aiSupport || !isAudioEnabled) return;
    
    const combinedText = `${aiSupport.validation}. ${aiSupport.motivation}${
      aiSupport.quickTip ? `. ${aiSupport.quickTip}` : ''
    }`;
    speak(combinedText);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const moodSupportMutation = useMutation({
    mutationFn: async (moodEmoji: string) => {
      const response = await apiRequest("POST", "/api/mood-support", {
        moodEmoji
      });
      return response.json();
    },
    onSuccess: (data) => {
      setAiSupport(data.support);
      setShowSupport(true);
      
      // Automatically read the AI support aloud
      setTimeout(() => {
        readAiSupport();
      }, 500); // Small delay to ensure UI is rendered
      
      setTimeout(() => setShowSupport(false), 5000); // Hide after 5 seconds
    }
  });

  const handleMoodSelect = (mood: { emoji: string; value: string; label: string }) => {
    onSelect(mood.value);
    // Get AI support for the selected mood
    moodSupportMutation.mutate(mood.emoji);
  };

  return (
    <div className="bg-white bg-opacity-10 rounded-2xl p-4">
      <p className="text-sm text-blue-100 mb-3">Quick mood check-in</p>
      <div className="grid grid-cols-3 gap-2 mb-4">
        {moods.map((mood) => (
          <button
            key={mood.value}
            onClick={() => handleMoodSelect(mood)}
            disabled={moodSupportMutation.isPending}
            className={`p-3 rounded-xl flex flex-col items-center justify-center transition-all relative ${
              selectedMood === mood.value
                ? "bg-white bg-opacity-40"
                : "bg-white bg-opacity-20 hover:bg-opacity-30"
            } ${moodSupportMutation.isPending ? 'opacity-50' : ''}`}
          >
            <span className="text-lg mb-1">{mood.emoji}</span>
            <span className="text-xs text-blue-100">{mood.label}</span>
            {moodSupportMutation.isPending && selectedMood === mood.value && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="w-4 h-4 animate-spin text-white" />
              </div>
            )}
          </button>
        ))}
      </div>

      {/* AI Support Message */}
      {showSupport && aiSupport && (
        <div className="bg-gradient-to-r from-blue-900/80 to-purple-900/80 backdrop-blur-sm rounded-xl p-4 animate-fade-in border border-white/30 shadow-lg">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center mt-0.5 shadow-md">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1 space-y-3">
              {/* Audio Controls Header */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-blue-200 font-medium">AI Support</span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={toggleAudio}
                    className={`p-1.5 rounded-full transition-all ${
                      isAudioEnabled 
                        ? 'bg-white/20 hover:bg-white/30' 
                        : 'bg-red-500/20 hover:bg-red-500/30'
                    }`}
                    title={isAudioEnabled ? 'Disable audio' : 'Enable audio'}
                  >
                    {isAudioEnabled ? (
                      <Volume2 className="w-3 h-3 text-white" />
                    ) : (
                      <VolumeX className="w-3 h-3 text-red-300" />
                    )}
                  </button>
                  {isAudioEnabled && (
                    <button
                      onClick={isSpeaking ? stopSpeaking : readAiSupport}
                      className={`p-1.5 rounded-full transition-all ${
                        isSpeaking 
                          ? 'bg-orange-500/20 hover:bg-orange-500/30' 
                          : 'bg-green-500/20 hover:bg-green-500/30'
                      }`}
                      title={isSpeaking ? 'Stop reading' : 'Read aloud'}
                    >
                      {isSpeaking ? (
                        <Pause className="w-3 h-3 text-orange-300" />
                      ) : (
                        <Play className="w-3 h-3 text-green-300" />
                      )}
                    </button>
                  )}
                </div>
              </div>

              <div className="bg-white/10 rounded-lg p-3 border border-white/20">
                <p className="text-sm text-white font-medium leading-relaxed">
                  {aiSupport.validation}
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <Sparkles className="w-4 h-4 text-yellow-300 mt-0.5 flex-shrink-0" />
                <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                  <p className="text-sm text-blue-100 leading-relaxed">
                    {aiSupport.motivation}
                  </p>
                </div>
              </div>
              {aiSupport.quickTip && (
                <div className="bg-gradient-to-r from-green-900/40 to-blue-900/40 rounded-lg p-3 border-l-4 border-green-400/50">
                  <p className="text-sm text-green-100 font-medium leading-relaxed">
                    💡 {aiSupport.quickTip}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
