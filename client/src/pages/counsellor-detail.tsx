import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link, useRoute } from 'wouter';
import MobileLayout from '@/components/mobile-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Briefcase, GraduationCap, Clock, ArrowLeft, Calendar } from 'lucide-react';
import BottomNavigation from '@/components/bottom-navigation';
import type { Counsellor, CounsellorTimeSlot, CounsellingBooking } from '@shared/schema';
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

// --- Helper to load Razorpay script ---
declare global {
  interface Window { Razorpay: any; }
}

const loadRazorpayScript = () => {
  return new Promise(resolve => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

// --- API Fetcher functions ---
const fetchCounsellorById = async (id: string): Promise<Counsellor> => {
  const response = await fetch(`/api/counsellors/${id}`);
  if (!response.ok) throw new Error('Failed to fetch counsellor details');
  return response.json();
};

const fetchAvailability = async (id: string): Promise<CounsellorTimeSlot[]> => {
  const response = await fetch(`/api/counsellors/${id}/availability`);
  if (!response.ok) throw new Error('Failed to fetch availability');
  return response.json();
};

const groupAvailabilityByDay = (availability: CounsellorTimeSlot[]) => {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const grouped: { [key: string]: CounsellorTimeSlot[] } = {};

  availability.forEach((slot) => {
    const day = days[slot.dayOfWeek];
    if (!grouped[day]) {
      grouped[day] = [];
    }
    grouped[day].push(slot);
  });

  return Object.entries(grouped);
};

// --- Component ---
export default function CounsellorDetailPage() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [_, params] = useRoute("/counsellors/:id");
  const counsellorId = params?.id || '';
  const [selectedSlot, setSelectedSlot] = useState<CounsellorTimeSlot | null>(null);
  const queryClient = useQueryClient();

  // --- Data Queries ---
  const { data: counsellor, isLoading: isLoadingCounsellor, error: counsellorError } = useQuery<Counsellor>({
    queryKey: ['counsellor', counsellorId],
    queryFn: () => fetchCounsellorById(counsellorId),
    enabled: !!counsellorId,
  });

  const { data: availability = [], isLoading: isLoadingAvailability, error: availabilityError } = useQuery<CounsellorTimeSlot[]>({
    queryKey: ['availability', counsellorId],
    queryFn: () => fetchAvailability(counsellorId),
    enabled: !!counsellorId,
  });

  // --- Mutations for Booking and Payment ---
  const verifyPaymentMutation = useMutation({
    mutationFn: async (variables: { razorpay_order_id: string, razorpay_payment_id: string, razorpay_signature: string, bookingId: string }) => {
      const response = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(variables),
      });
      if (!response.ok) throw new Error('Payment verification failed');
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Booking Confirmed!", description: "Your session has been successfully booked and paid for." });
      queryClient.invalidateQueries({ queryKey: ['availability', counsellorId] }); // Refresh availability
    },
    onError: (error) => {
      toast({ title: "Payment Error", description: error.message, variant: 'destructive' });
    }
  });

  const createPaymentMutation = useMutation({
    mutationFn: async (booking: CounsellingBooking) => {
      const response = await apiRequest('POST', `/api/bookings/${booking.id}/create-payment`);
      if (!response.ok) throw new Error('Could not create payment order.');
      return response.json();
    },
    onSuccess: async (data, booking) => {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        toast({ title: "Payment Error", description: "Could not load payment gateway. Please try again.", variant: 'destructive' });
        return;
      }

      const options = {
        key: data.key,
        amount: data.amount,
        currency: data.currency,
        name: 'CalmConnect',
        description: `Booking for ${counsellor?.name}`,
        order_id: data.id,
        handler: (response: any) => {
          verifyPaymentMutation.mutate({ ...response, bookingId: booking.id });
        },
        prefill: {
          name: user?.name,
          email: user?.email,
        },
        theme: {
          color: '#3B82F6'
        }
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    },
    onError: (error) => {
      toast({ title: "Payment Error", description: error.message, variant: 'destructive' });
    }
  });

  const createBookingMutation = useMutation({
    mutationFn: async (slot: CounsellorTimeSlot) => {
      const response = await apiRequest('POST', '/api/counselling-bookings', {
        counsellorId: counsellorId,
        appointmentDate: new Date(), // Date object, not ISO string
        notes: `Booking for ${slot.dayOfWeek} at ${slot.startTime}`,
        duration: counsellor?.sessionDuration || 60,
        totalCost: counsellor?.hourlyRate || '0', // Keep as string
        status: 'pending' // Required field
      });
      if (!response.ok) throw new Error((await response.json()).message || 'Failed to create booking');
      return response.json();
    },
    onSuccess: (data) => {
      toast({ title: "Booking Created", description: "Proceeding to payment..." });
      createPaymentMutation.mutate(data);
    },
    onError: (error) => {
      toast({ title: "Booking Failed", description: error.message, variant: 'destructive' });
    }
  });

  // --- Memoized calculations and handlers ---
  const groupedAvailability = useMemo(() => groupAvailabilityByDay(availability), [availability]);

  const handleBooking = () => {
    if (selectedSlot) {
      createBookingMutation.mutate(selectedSlot);
    }
  };

  const getInitials = (name: string = '') => {
    const names = name.split(' ');
    if (names.length > 1) return `${names[0][0]}${names[names.length - 1][0]}`;
    return name.substring(0, 2);
  };

  const isLoading = isLoadingCounsellor || isLoadingAvailability;
  const error = counsellorError || availabilityError;

  // --- Render Logic ---
  if (isLoading) {
    return (
      <MobileLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </MobileLayout>
    );
  }

  if (error) {
    return (
      <MobileLayout>
        <div className="text-center py-12">
          <p className="text-red-600 mb-4">Error: {error.message}</p>
          <Link href="/counsellors">
            <Button>Back to Directory</Button>
          </Link>
        </div>
      </MobileLayout>
    );
  }

  if (!counsellor) return null;

  return (
    <MobileLayout>
      <header className="relative p-4">
        <Link href="/counsellors">
          <Button variant="ghost" size="sm" className="absolute top-1/2 left-2 -translate-y-1/2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="text-lg font-semibold text-center">Counsellor Profile</h1>
      </header>

      <main className="pb-24">
        <div className="p-6 flex flex-col items-center text-center gradient-bg-light">
          <Avatar className="w-24 h-24 border-4 border-white mb-4">
            <AvatarImage src={counsellor.profileImage || ''} alt={counsellor.name} />
            <AvatarFallback className="text-primary font-bold text-3xl">{getInitials(counsellor.name)}</AvatarFallback>
          </Avatar>
          <h2 className="font-bold text-2xl text-gray-800">{counsellor.name}</h2>
          <p className="text-md text-gray-600">{counsellor.degree}</p>
        </div>

        <div className="p-4 space-y-4">
          <Card>
            <CardHeader><CardTitle>About</CardTitle></CardHeader>
            <CardContent><p className="text-gray-700">{counsellor.bio}</p></CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Specializations</CardTitle></CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {(counsellor.specializations as string[]).map((spec) => (
                <Badge key={spec} variant="default">{spec}</Badge>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Qualifications</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center text-gray-700">
                <GraduationCap className="w-5 h-5 mr-3 text-primary" />
                <span>{counsellor.degree}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Briefcase className="w-5 h-5 mr-3 text-primary" />
                <span>{counsellor.experience} years of professional experience</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary border-2">
            <CardHeader><CardTitle>Book a Session</CardTitle></CardHeader>
            <CardContent>
              {groupedAvailability.length > 0 ? (
                <div className="space-y-4">
                  {groupedAvailability.map(([day, slots]: [string, CounsellorTimeSlot[]]) => (
                    <div key={day}>
                      <h4 className="font-semibold text-md mb-2 flex items-center">
                        <Calendar className="w-4 h-4 mr-2" /> {day}
                      </h4>
                      <div className="grid grid-cols-3 gap-2">
                        {slots.map((slot: CounsellorTimeSlot) => (
                          <Button
                            key={slot.id}
                            variant={selectedSlot?.id === slot.id ? 'default' : 'outline'}
                            onClick={() => setSelectedSlot(slot)}
                            disabled={!slot.isAvailable}
                          >
                            {slot.startTime.substring(0, 5)}
                          </Button>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div className="mt-6 pt-4 border-t">
                     <div className="flex items-center justify-center text-lg font-semibold text-primary mb-4">
                        <Clock className="w-5 h-5 mr-2" />
                        <span>{counsellor.sessionDuration} min session / &#8377;{counsellor.hourlyRate}</span>
                    </div>
                    <Button 
                      size="lg" 
                      className="w-full" 
                      disabled={!selectedSlot || createBookingMutation.isPending || createPaymentMutation.isPending}
                      onClick={handleBooking}
                    >
                      {createBookingMutation.isPending || createPaymentMutation.isPending ? 'Processing...' : 'Pay & Book Session'}
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="text-center text-gray-500 py-4">This counsellor has not set their availability yet.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      <BottomNavigation />
    </MobileLayout>
  );
}
