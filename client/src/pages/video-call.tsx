import React, { useState, useEffect, useRef } from 'react';
import { useRoute, Link } from 'wouter';
import { useMutation } from '@tanstack/react-query';
import Video from 'twilio-video';
import MobileLayout from '@/components/mobile-layout';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Video as VideoIcon, VideoOff, PhoneOff } from 'lucide-react';

// --- API Call ---
const fetchVideoToken = async (bookingId: string): Promise<{ token: string }> => {
  const response = await fetch('/api/video/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bookingId }),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to get video token');
  }
  return response.json();
};

// --- Component ---
export default function VideoCallPage() {
  const [_, params] = useRoute("/video-call/:bookingId");
  const bookingId = params?.bookingId || '';
  const [room, setRoom] = useState<Video.Room | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const localVideoRef = useRef<HTMLDivElement>(null);
  const remoteVideoRef = useRef<HTMLDivElement>(null);

  const { mutate: getToken, isPending: isLoading, error } = useMutation({
    mutationFn: fetchVideoToken,
    onSuccess: (data: { token: string }) => {
      Video.connect(data.token, { name: bookingId })
        .then(room => {
          setRoom(room);
          // Attach local participant's tracks
          if (localVideoRef.current) {
            const localVideoElement = localVideoRef.current;
            room.localParticipant.tracks.forEach(publication => {
              if (publication.track && (publication.track.kind === 'video' || publication.track.kind === 'audio')) {
                localVideoElement.appendChild(publication.track.attach());
              }
            });
          }
          // Attach remote participants' tracks
          room.participants.forEach(participant => {
            participant.on('trackSubscribed', track => {
              if (remoteVideoRef.current && (track.kind === 'video' || track.kind === 'audio')) {
                remoteVideoRef.current.appendChild(track.attach());
              }
            });
          });
          room.on('participantConnected', participant => {
            participant.on('trackSubscribed', track => {
              if (remoteVideoRef.current && (track.kind === 'video' || track.kind === 'audio')) {
                remoteVideoRef.current.appendChild(track.attach());
              }
            });
          });
        })
        .catch(err => {
          console.error('Could not connect to Twilio room', err);
        });
    },
  });

  useEffect(() => {
    if (bookingId) {
      getToken(bookingId);
    }

    return () => {
      // Disconnect from room on component unmount
      if (room) {
        room.disconnect();
      }
    };
  }, [bookingId, getToken, room]);

  const handleDisconnect = () => {
    if (room) room.disconnect();
    setRoom(null);
  };

  const toggleMute = () => {
    if (room) {
      room.localParticipant.audioTracks.forEach(pub => {
        isMuted ? pub.track.enable() : pub.track.disable();
      });
      setIsMuted(!isMuted);
    }
  };

  const toggleVideo = () => {
    if (room) {
      room.localParticipant.videoTracks.forEach(pub => {
        isVideoOff ? pub.track.enable() : pub.track.disable();
      });
      setIsVideoOff(!isVideoOff);
    }
  };

  if (isLoading) return <MobileLayout><div>Connecting to session...</div></MobileLayout>;
  if (error) return <MobileLayout><div>Error: {(error as Error).message}</div></MobileLayout>;

  return (
    <div className="w-full h-screen bg-gray-900 flex flex-col relative">
      {/* Remote Video */}
      <div ref={remoteVideoRef} className="flex-1 w-full h-full" />

      {/* Local Video */}
      <div className="absolute top-4 right-4 w-32 h-48 border-2 border-white rounded-lg overflow-hidden">
        <div ref={localVideoRef} className="w-full h-full" />
      </div>

      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-black bg-opacity-50 flex justify-center items-center space-x-4">
        <Button variant="secondary" onClick={toggleMute} className="rounded-full w-14 h-14">
          {isMuted ? <MicOff /> : <Mic />}
        </Button>
        <Button variant="secondary" onClick={toggleVideo} className="rounded-full w-14 h-14">
          {isVideoOff ? <VideoOff /> : <VideoIcon />}
        </Button>
        <Link href="/">
          <Button variant="destructive" onClick={handleDisconnect} className="rounded-full w-16 h-16">
            <PhoneOff />
          </Button>
        </Link>
      </div>
    </div>
  );
}
