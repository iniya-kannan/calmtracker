import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
import MobileLayout from '@/components/mobile-layout';
import BottomNavigation from '@/components/bottom-navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Star, Shield, Briefcase, Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import type { Counsellor } from '@shared/schema';

// Fetcher function
const fetchCounsellors = async (): Promise<Counsellor[]> => {
  const response = await fetch('/api/counsellors');
  if (!response.ok) {
    throw new Error('Failed to fetch counsellors');
  }
  return response.json();
};

export default function CounsellorsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const { data: counsellors = [], isLoading, error } = useQuery<Counsellor[]>({
    queryKey: ['counsellors'],
    queryFn: fetchCounsellors,
  });

  const filteredCounsellors = counsellors.filter(counsellor =>
    counsellor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (counsellor.specializations as string[]).some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return names[0].substring(0, 2);
  };

  if (isLoading) {
    return (
      <MobileLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600">Loading Counsellors...</p>
          </div>
        </div>
      </MobileLayout>
    );
  }

  if (error) {
    return (
      <MobileLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p className="text-red-600 mb-4">Error loading counsellors: {error.message}</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout>
      <header className="gradient-bg text-white p-6 pb-4 sticky top-0 z-10">
        <h1 className="text-xl font-semibold mb-4">Find a Counsellor</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search by name or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white bg-opacity-90 text-gray-800 pl-10 pr-10 rounded-full"
          />
          {searchTerm && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSearchTerm('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full"
            >
              <X className="w-5 h-5 text-gray-500" />
            </Button>
          )}
        </div>
      </header>

      <main className="p-4 pb-24">
        {filteredCounsellors.length > 0 ? (
          <div className="space-y-4">
            {filteredCounsellors.map((counsellor) => (
              <Link key={counsellor.id} href={`/counsellors/${counsellor.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4 flex items-start space-x-4">
                    <Avatar className="w-16 h-16 border-2 border-primary">
                      <AvatarImage src={counsellor.profileImage || ''} alt={counsellor.name} />
                      <AvatarFallback className="text-primary font-bold">{getInitials(counsellor.name)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h2 className="font-bold text-lg text-gray-800">{counsellor.name}</h2>
                      <p className="text-sm text-gray-600 mb-2">{counsellor.degree}</p>
                      <div className="flex items-center text-sm text-gray-500 mb-3">
                        <Briefcase className="w-4 h-4 mr-2" />
                        <span>{counsellor.experience} years of experience</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {(counsellor.specializations as string[]).slice(0, 3).map((spec) => (
                          <Badge key={spec} variant="secondary">{spec}</Badge>
                        ))}
                        {(counsellor.specializations as string[]).length > 3 && (
                          <Badge variant="outline">+{(counsellor.specializations as string[]).length - 3} more</Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">No Counsellors Found</h3>
            <p className="text-gray-500">Try adjusting your search term.</p>
          </div>
        )}
      </main>

      <BottomNavigation />
    </MobileLayout>
  );
}
